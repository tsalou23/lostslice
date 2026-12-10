#!/usr/bin/env python3
"""Create (or update) the 8 Lost Slice products, publish them, and create the "night" page.

  python3 build/products.py <image-base-url>

<image-base-url>: public URL of a theme's assets folder, e.g. https://lostslice.myshopify.com/cdn/shop/t/4/assets/
Product photos are taken from there (true-colour copies uploaded with the Lookbook theme).
Uses `shopify store execute` (run `shopify store auth` first). Safe to run again: productSet matches by handle.
"""
import json, subprocess, sys, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src-overhaul' / '3-overhaul-latest-vercel' / 'shared' / 'data'
STORE = 'lostslice.myshopify.com'
TYPES = {'tees': 'Tee', 'hoodies': 'Hoodie', 'cups': 'Cups', 'pizza-boxes': 'Pizza box', 'accessories': 'Accessory'}


def gql(query, variables=None, mutate=False, tries=4):
    for t in range(tries):
        r = _gql(query, variables, mutate)
        if r is not None:
            return r
        print('  retry', t + 1)
    sys.exit('store execute kept failing')


def _gql(query, variables=None, mutate=False):
    import tempfile, os
    fd, out = tempfile.mkstemp(suffix='.json'); os.close(fd)
    cmd = ['shopify', 'store', 'execute', '-s', STORE, '-q', query, '--no-input', '--output-file', out]
    if variables is not None:
        cmd += ['-v', json.dumps(variables)]
    if mutate:
        cmd.append('--allow-mutations')
    r = subprocess.run(cmd, capture_output=True, text=True)
    try:
        return json.loads(Path(out).read_text())
    except ValueError:
        return None
    finally:
        os.unlink(out)


def flat(p):
    p = re.sub(r'^(\.\./)?assets/', '', p)
    return re.sub(r'\.(jpe?g|png)$', '.webp', p.replace('/', '__'), flags=re.I)


def main(base):
    cat = json.loads((DATA / 'products.json').read_text())
    pub = gql('{ publications(first: 20) { nodes { id name } } }')
    pubs = [n['id'] for n in pub.get('data', pub)['publications']['nodes'] if n['name'] == 'Online Store']
    print('online store publication:', pubs)

    for p in cat['products']:
        sizes = p['sizes']
        single = len(sizes) == 1
        name = 'Title' if single else 'Size'
        values = ['Default Title'] if single else [s['size'] for s in sizes]
        desc = f"<p>{p['desc']['en']}</p><ul>" + ''.join(f"<li>{s['en']}</li>" for s in p['specs']) + '</ul><p><em>Sample price and specs.</em></p>'
        inp = {
            'handle': p['id'], 'title': p['title']['en'], 'descriptionHtml': desc, 'vendor': 'Lost Slice',
            'productType': TYPES[p['category']], 'status': 'ACTIVE',
            'tags': [p['category']] + p['artwork'] + (['new'] if p.get('isNew') else []),
            'productOptions': [{'name': name, 'values': [{'name': v} for v in values]}],
            'variants': [{'optionValues': [{'optionName': name, 'name': v}], 'price': str(s['price']),
                          'inventoryPolicy': 'CONTINUE'} for v, s in zip(values, sizes)],
            'files': [{'originalSource': base + flat(im['src']), 'contentType': 'IMAGE', 'alt': p['title']['en']}
                      for im in p['images']],
        }
        r = gql('mutation($input: ProductSetInput!, $id: ProductSetIdentifiers) { productSet(input: $input, identifier: $id, synchronous: true) { product { id handle } userErrors { field message } } }',
                {'input': inp, 'id': {'handle': p['id']}}, mutate=True)
        res = r.get('data', r)['productSet']
        if res['userErrors']:
            sys.exit(f"{p['id']}: {res['userErrors']}")
        pid = res['product']['id']
        if pubs:
            gql('mutation($id: ID!, $input: [PublicationInput!]!) { publishablePublish(id: $id, input: $input) { userErrors { message } } }',
                {'id': pid, 'input': [{'publicationId': x} for x in pubs]}, mutate=True)
        print('product', p['id'], 'ok')

    page = gql('{ pages(first: 5, query: "handle:night") { nodes { id handle } } }')
    nodes = page.get('data', page)['pages']['nodes']
    if not [n for n in nodes if n['handle'] == 'night']:
        r = gql('mutation($page: PageCreateInput!) { pageCreate(page: $page) { page { id handle } userErrors { message } } }',
                {'page': {'title': 'The Night', 'handle': 'night', 'templateSuffix': 'night', 'isPublished': True,
                          'body': '<p>The shop shifts with the hour in Athens. The machine never closes.</p>'}}, mutate=True)
        print('page night', r.get('data', r)['pageCreate'])
    else:
        print('page night exists')


if __name__ == '__main__':
    main(sys.argv[1])
