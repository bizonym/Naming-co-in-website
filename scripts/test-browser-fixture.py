from playwright.sync_api import sync_playwright
from pathlib import Path
import json
js=Path('public/site.js').read_text(); checks=[]; errors=[]
html='''<header class="header"><button id="menu-button" aria-expanded="false">Menu</button><nav id="menu"><a href="#contact">Contact</a></nav></header><div data-carousel><div data-slide>A</div><div data-slide hidden>B</div><button data-dir="1">Next</button></div><div class="filters"><input><select><option value="">All</option><option>X</option></select><output></output><div class="empty" hidden><button>Clear</button></div></div><div data-group="X" class="work-title">Alpha</div><div data-group="Y" class="work-title">Beta</div><form id="brief" method="post" data-address="qa@example.invalid" data-chat="https://example.invalid"><input name="person" required><input name="email" type="email" required><input name="phone"><select name="service"><option>Naming</option></select><textarea name="message" required></textarea><button type="submit" value="chat" disabled>Chat</button><output></output></form>'''
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(reduced_motion='reduce');page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/*',lambda r:r.abort());page.set_content(html);page.evaluate('window.open=u=>{window.__qaDraft=u}');page.add_script_tag(content=js)
 def ck(n,f):
  try:f();checks.append([n,'PASS'])
  except Exception as e:import traceback;traceback.print_exc();checks.append([n,'FAIL',str(e)])
 def nav():
  page.locator('#menu-button').click();assert page.locator('#menu-button').get_attribute('aria-expanded')=='true';page.keyboard.press('Escape');assert page.locator('#menu-button').get_attribute('aria-expanded')=='false'
 def carousel():
  page.locator('[data-dir]').click();assert page.locator('[data-slide]').nth(1).is_visible()
 def search():
  page.locator('.filters input').fill('missing');assert page.locator('.empty').is_visible();page.locator('.empty button').click();assert page.locator('[data-group]:visible').count()==2
 def form():
  page.locator('[name=person]').fill(' ');page.locator('[name=email]').fill('qa@example.invalid');page.locator('[name=message]').fill(' ');page.locator('[value=chat]').click();assert 'Please enter' in page.locator('form output').inner_text();assert page.evaluate('!window.__qaDraft');page.locator('[name=person]').fill('QA');page.locator('[name=message]').fill('Synthetic only');page.locator('[value=chat]').click();assert 'Synthetic%20only' in page.evaluate('window.__qaDraft')
 for n,f in [('Menu / Escape',nav),('Carousel',carousel),('Filter / reset',search),('Form validation / mocked draft',form)]:ck(n,f)
 b.close()
r={'method':'Actual public/site.js executed in Chromium against representative HTML fixture; not full Next export, visual layout, production CSP or real message delivery.','checks':checks,'errors':errors};Path('docs/evidence/browser-fixture.json').write_text(json.dumps(r,indent=2));print(r)

if errors or any(c[1]!="PASS" for c in checks): raise SystemExit(1)
