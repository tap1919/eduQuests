"""HYDRA Head 11. Run from repo root with a clean reports directory."""
from pathlib import Path
import argparse, ast, hashlib, os, traceback, sys
from playwright.sync_api import sync_playwright, expect

parser=argparse.ArgumentParser()
parser.add_argument('--preview',type=Path,help='Standalone Chapter Two v1.3 HTML')
parser.add_argument('--static',action='store_true')
args=parser.parse_args()
preview=args.preview is not None
target=(args.preview or Path('power-of-ten/falling-seals.html')).resolve()
source=target if preview else target.with_suffix('.js')
out=Path('reports')
out.mkdir(exist_ok=True)
matrix=[(1024,768),(1024,600),(1366,768),(768,1024),(390,844),(844,390)]
names='Thousands Hundreds Tens Ones Tenths Hundredths Thousandths'.split()
def verify(ok,msg):
    if not ok: raise AssertionError(msg)

def solve(before,highlight,after):
    verify(highlight.isdigit() and len(highlight)==1,'One highlighted digit required')
    exponent=-(len(before.split('.')[1])+1) if '.' in before else sum(c.isdigit() for c in after.split('.')[0])
    return names[3-exponent]

def curriculum(rows):
    verify(len(rows)==12,'Expected 2 warm-ups plus 10 challenge items')
    for n,index,others in rows:
        verify(len(others)==2 and len(set([index,*others]))==3 and all(0<=v<7 for v in [index,*others]),'Invalid answer choices')
        decimals=n.index('.')
        offset=index-3
        pos=decimals+offset if offset>0 else decimals-1
        while offset<0:
            pos-=1
            if n[pos].isdigit(): offset+=1
        verify(0<=pos<len(n) and solve(n[:pos],n[pos],n[pos+1:])==names[index], 'Invalid digit place '+n)

def run(browser,w,h):
    prefix=f'{w}x{h}'
    context=browser.new_context(viewport={'width':w,'height':h},record_video_dir=str(out),offline=True,has_touch=w<1000)
    page=context.new_page()
    page.set_default_timeout(4500)
    errors=[]
    page.on('pageerror',lambda error: errors.append(str(error)))
    page.on('request',lambda r: errors.append('External request '+r.url.split(':')[0]) if r.url.startswith(('http:','https:')) else None)
    page.on('requestfailed',lambda r: errors.append('Missing '+r.url[:140]) if r.url.startswith('file:') else None)
    L=page.locator
    shot=lambda tag:page.screenshot(path=str(out/f'{prefix}-{tag}.png'),full_page=True)
    passed=False
    try:
        page.goto(target.as_uri())
        start=L('#begin-fall' if preview else '#begin')
        expect(start).to_be_visible()
        shot('title')
        expect(start).to_be_in_viewport(ratio=1)
        start.click()
        stones=L('.boulder')
        expect(stones).to_have_count(3)
        shot('play')
        for i in range(3):
            expect(stones.nth(i)).to_be_in_viewport(ratio=1)
        verify(page.evaluate('document.documentElement.scrollWidth<=innerWidth'),'Horizontal overflow')
        if preview:
            verify(stones.first.evaluate("e=>getComputedStyle(e).backgroundImage.includes('data:image/webp')"),'Seal artwork covered')
            verify(stones.first.evaluate("e=>parseFloat(getComputedStyle(e).fontSize)")>=12 or w<1000,'Small desktop labels')
        if (w,h)==matrix[0]:
            if preview:
                y=stones.first.bounding_box()['y']
                page.wait_for_function("y=>document.querySelector('.boulder').getBoundingClientRect().y>y+5",arg=y)
                L('#pause-fall').click()
                shot('paused')
                L('#pause-fall').click()
                expect(L('#health')).to_have_attribute('aria-label','2 of 3 health remaining',timeout=26000)
                expect(L('.shattered')).to_have_count(3)
                expect(L('.shattered .seal-shard')).to_have_count(12)
                shot('impact')
                L('#fall-next').click()
            for i in range(12):
                mark=L('.fall-number mark' if preview else '#number mark')
                parts=mark.evaluate('e=>[e.previousSibling?.textContent||"", e.textContent, e.nextSibling?.textContent||""]')
                answer=solve(*parts)
                options=stones.evaluate_all('els=>els.map(e=>(e.querySelector("span")||e).textContent.trim())')
                verify(options.count(answer)==1,'Missing or duplicate correct choice')
                if i==2 and not preview:
                    L('#pause').click()
                    expect(L('#pause')).to_contain_text('Resume')
                    L('#pause').click()
                page.keyboard.press(str(options.index(answer)+1))
                expect(L('.boulder.broken')).to_have_count(1)
                L('#fall-next' if preview else '#advance').click()
            expect(L('#enter-hall' if preview else '#earned')).to_be_visible() if preview else expect(L('#result-title')).to_contain_text('Stonebreaker badge earned')
            shot('result')
            if preview:
                L('#enter-hall').click()
                L('#scribe-scroll').click()
                expect(L('#unlock')).to_be_visible()
            else:
                L('#replay').click()
                L('#untimed').check()
                start.click()
                expect(L('#time-track')).to_be_hidden()
        verify(not errors,str(errors))
        passed=True
    finally:
        if not passed:
            try: shot('failure')
            except Exception: pass
        context.close()
        if passed: page.video.delete()
        else: page.video.save_as(str(out/f'{prefix}-failure.webm'))

summary=['# HYDRA · Falling Seals',os.getenv('GITHUB_SHA','Local')+' · '+target.name+' · '+hashlib.sha256(target.read_bytes()).hexdigest()]
failed=False
try:
    text=source.read_text()
    rows=ast.literal_eval(text.split('const FALL_DATA=' if preview else 'const examples =',1)[1].split(';',1)[0].strip())
    curriculum(rows)
    try: curriculum([('1.0',0,[1,2])]+rows[1:])
    except (AssertionError,IndexError): pass
    else: raise AssertionError('Seeded invalid place escaped detection')
    summary.append('PASS — 12 place and choice checks, seeded defect rejected')
    if args.static: summary.append('NOT RUN — browser tests, static mode selected')
    else:
        with sync_playwright() as pw:
            browser=pw.chromium.launch()
            summary.append('Chromium '+browser.version+' · emulated viewports')
            for w,h in matrix:
                try:
                    run(browser,w,h)
                    summary.append(f'- PASS {w}×{h} '+('core flow' if (w,h)==matrix[0] else 'opening layout'))
                except Exception as exc:
                    failed=True
                    summary.append(f'- FAIL {w}×{h} · {type(exc).__name__}')
                    (out/f'{w}x{h}.log').write_text(traceback.format_exc())
            browser.close()
except Exception as exc:
    failed=True
    summary.append('BLOCKED or failed · '+type(exc).__name__+' · see runner.log')
    (out/'runner.log').write_text(traceback.format_exc())
finally:
    summary.append('Real devices and human review pending. No automatic release.')
    (out/'summary.md').write_text('\n\n'.join(summary)+'\n')
    print(*summary,sep='\n')
sys.exit(int(failed))
