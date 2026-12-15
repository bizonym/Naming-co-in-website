import csv, pathlib, sys
from html.parser import HTMLParser
from urllib.parse import urlsplit
class Page(HTMLParser):
 def __init__(self): super().__init__(convert_charrefs=True);self.val={};self.key=None
 def handle_starttag(self,t,a):
  a=dict(a)
  if t in ('title','h1'): self.key=t;self.val[t]=''
  if t=='br' and self.key: self.val[self.key]+=' '
  if t=='meta' and a.get('name')=='description':self.val['desc']=a.get('content')
  if t=='meta' and a.get('property')=='og:image':self.val['image']=a.get('content')
  if t=='link' and a.get('rel')=='canonical':self.val['url']=a.get('href')
 def handle_data(self,s):
  if self.key:self.val[self.key]+=s
 def handle_endtag(self,t):
  if t==self.key:self.key=None
rows=list(csv.DictReader(open('docs/seo-baseline.csv',encoding='utf-8-sig'))); failures=[]
for r in rows:
 path=pathlib.Path('out')/urlsplit(r['Canonical URL']).path.strip('/')/'index.html'; p=Page();p.feed(path.read_text());
 for k,c in [('url','Canonical URL'),('title','Page title'),('desc','Meta description'),('h1','H1'),('image','Open Graph image')]:
  norm=lambda s:' '.join((s or '').split());
  if norm(p.val.get(k))!=norm(r[c]):failures.append((str(path),c,p.val.get(k),r[c]))
print(f'{len(rows)} pages, {len(rows)*5} SEO comparisons, {len(failures)} differences');
for f in failures:print(f)
sys.exit(bool(failures))
