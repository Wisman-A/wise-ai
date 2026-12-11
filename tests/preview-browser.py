"""Optional offline Chromium tests. Run: python tests/preview-browser.py
Requires Python Playwright and Chromium installed locally. No real account or API access.
"""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect

app=(Path(__file__).resolve().parents[1]/'web/app.js').read_text(encoding='utf-8')
source=app[app.index('function liveArtifactDocument('):app.index('function extractFollowupChoices(')]
fixture='''<meta http-equiv="refresh" content="0;url=https://example.invalid/"><base href="https://example.invalid/"><img src="https://example.invalid/x.png"><button id="add" onclick="document.body.dataset.inline='bad'">Add</button><output id="count">0</output><output id="isolation">not running</output><output id="network">not running</output><script>let count=0;document.querySelector('#add').addEventListener('click',()=>document.querySelector('#count').textContent=String(++count));try{parent.document.body.dataset.bad='yes';document.querySelector('#isolation').textContent='failed'}catch{document.querySelector('#isolation').textContent='blocked'}fetch('https://example.invalid/data').then(()=>document.querySelector('#network').textContent='failed').catch(()=>document.querySelector('#network').textContent='blocked');</script>'''
with sync_playwright() as p:
    executable=os.environ.get('WISE_TEST_CHROMIUM')
    b=p.chromium.launch(headless=True,**({'executable_path':executable} if executable else {}))
    page=b.new_page(viewport={'width':360,'height':800},is_mobile=True,has_touch=True)
    requests=[]
    page.route('**/*',lambda r:(requests.append(r.request.url),r.abort()))
    page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><style>dialog{width:95%;height:90%;box-sizing:border-box}iframe{width:100%;height:60%;border:0}</style><button id="main">App</button>')
    page.add_script_tag(content='const session=true,busy=false;'+source)
    page.evaluate('(html)=>openWebsitePreview("Fixture",liveArtifactDocument({html},false),liveArtifactDocument({html},true))',fixture)
    frame=page.frame_locator('iframe')
    expect(page.locator('dialog')).to_be_visible()
    expect(frame.locator('#count')).to_have_text('0')
    expect(frame.locator('img,meta[http-equiv=refresh],base,script')).to_have_count(0)
    frame.locator('#add').click();expect(frame.locator('#count')).to_have_text('0')
    print('PASS static preview and dangerous markup removed')
    page.get_by_role('button',name='Start demo').click()
    expect(frame.locator('#isolation')).to_have_text('blocked');expect(frame.locator('#network')).to_have_text('blocked')
    frame.locator('#add').click();expect(frame.locator('#count')).to_have_text('1')
    expect(frame.locator('body')).not_to_have_attribute('data-inline','bad')
    expect(page.locator('body')).not_to_have_attribute('data-bad','yes')
    assert not requests, requests
    print('PASS interaction, parent origin isolation and network blocked before transport')
    page.get_by_role('button',name='Restart').click();expect(frame.locator('#count')).to_have_text('0')
    print('PASS restart')
    page.get_by_role('button',name='Phone view').click();expect(page.locator('dialog')).to_have_class('wise-website-preview phone-preview')
    page.get_by_role('button',name='Full width').click();expect(page.locator('dialog')).to_have_class('wise-website-preview')
    print('PASS phone/full-width control state')
    page.get_by_role('button',name='Stop demo').click();expect(frame.locator('script')).to_have_count(0)
    frame.locator('#add').click();expect(frame.locator('#count')).to_have_text('0')
    print('PASS stop removes script execution')
    page.get_by_role('button',name='Close',exact=True).click();expect(page.locator('dialog,iframe')).to_have_count(0)
    print('PASS close removes preview')
    page.evaluate("(html)=>{window.messages=[{id:'a',role:'assistant',content:'x'},{id:'b',role:'assistant',content:'x'}];window.readLiveArtifact=()=>true;for(const m of messages)renderLiveArtifact(document.body,m,{html,title:m.id});}",fixture)
    cards=page.locator('.live-artifact')
    cards.nth(0).get_by_role('button',name='Run preview').click()
    expect(cards.nth(0).locator('iframe')).to_have_attribute('sandbox','allow-scripts')
    cards.nth(1).get_by_role('button',name='Run preview').click()
    expect(cards.nth(0).locator('iframe')).to_have_attribute('sandbox','')
    expect(cards.nth(1).locator('iframe')).to_have_attribute('sandbox','allow-scripts')
    print('PASS single active inline demo')
    cards.nth(1).get_by_role('button',name='Open website').click()
    expect(cards.nth(1).locator('iframe')).to_have_attribute('sandbox','')
    expect(page.locator('dialog iframe')).to_have_attribute('sandbox','')
    print('PASS fullscreen stops inline demo')
    page.get_by_role('button',name='Close',exact=True).click()
    cards.nth(1).get_by_role('button',name='Run preview').click()
    page.evaluate('stopInlineWebsitePreview()')
    expect(cards.nth(1).locator('iframe')).to_have_attribute('sandbox','')
    print('PASS stop helper clears script permission')
    b.close()
# Fixture checks are not a complete browser/security audit. No full app, AI generation, media or live deployment tested.
