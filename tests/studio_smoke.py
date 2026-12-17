"""Smoke test the static site with Python Playwright and Chromium.

Install Playwright and its Chromium build, then run python tests/studio_smoke.py.
Set CHROMIUM to use an already installed browser. The site is served on loopback.
"""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


@contextmanager
def local_site():
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(ROOT))) as server:
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            yield f'http://127.0.0.1:{server.server_port}/'
        finally:
            server.shutdown()
            worker.join()


def check(browser, base, width, height):
    errors = []
    phone = width < 500
    page = browser.new_page(viewport=dict(width=width, height=height),
                            is_mobile=phone, has_touch=phone,
                            reduced_motion='reduce' if width == 320 else 'no-preference')
    page.set_default_timeout(5500)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('response', lambda r: errors.append((r.url, r.status)) if r.status >= 400 else None)
    page.add_init_script("sessionStorage.setItem('mart-welcome','1')")
    q = page.locator

    def press(selector):
        el = q(selector)
        el.tap() if phone else el.click()

    def fits():
        assert page.evaluate("""() => [document.documentElement,...document.querySelectorAll(
        '#studio, #nav, .dock, .choices, dialog[open], dialog[open] #lab-stage'
        )].every(node => node.scrollWidth <= node.clientWidth+2)"""), (width, page.url)

    def close():
        page.keyboard.press('Escape')
        expect(q('dialog[open]')).to_have_count(0)
        page.wait_for_function('!history.state?.sheet && !history.state?.project')

    page.goto(base)
    fits()
    assert not page.evaluate(r"""() => performance.getEntriesByType('resource').some(r =>
        /\/(robot|signals|control|intelligence|academic|cutaway|guide)\.js/.test(r.name))""")
    expect(q('#archive .entry:not([hidden])')).to_have_count(18)
    q('#studio').evaluate("el=>el.scrollIntoView({behavior:'instant'})")
    page.wait_for_function("document.querySelector('#work-art').width!==300")
    for i in range(7):
        press(f'[data-layer="{i}"]')
        expect(q(f'[data-layer="{i}"]')).to_have_attribute("aria-pressed", "true")
        assert q('#work-notes a').evaluate('a => document.querySelector(a.hash)?.matches(".entry")')
        fits()
    expect(page).to_have_url(base+'#studio-infra')
    press('#unstack')
    expect(q('#unstack')).to_have_attribute('aria-pressed', 'true')
    press('#turn')
    press('#mode-engineer')
    expect(q('html.drafting')).to_have_count(1)
    press('#mode-engineer')
    press('#mode-paths')
    for route in ('ai','fde','data','plant','lead'):
        press(f'[data-route="{route}"]')
        expect(q('#work-steps li')).to_have_count(3)
        fits()
    expect(page).to_have_url(base+'#paths-lead')
    if width == 390:
        page.reload()
        expect(q('[data-route="lead"]')).to_have_attribute('aria-pressed', 'true')
        expect(q('#work-steps li')).to_have_count(3)
        print(width, 'studio state survives reload', flush=True)
    press('#work-steps li:nth-child(2) a')
    expect(q('#project')).to_be_visible()
    close()
    print(width, 'layers, routes, gallery and mode passed', flush=True)
    press('#mode-labs')
    cases = dict(robot='#rig-run', reconciliation='#project.demo-view', agents='.il-board',
                 rag='.il-search', control='.pid-bench', iot='.sg-shell[data-signal=iot]',
                 vision='.sg-shell[data-signal=vision]', pipeline='.sg-shell[data-signal=pipeline]')
    for name, marker in cases.items():
        button = f'#labs-list [data-lab="{name}"]'
        press(button)
        expect(q(marker)).to_be_visible()
        if name == 'reconciliation':
            demo = '#project-info .a17 '
            press(demo+'.a17-day')
            expect(q(demo+'.a17-end')).to_have_text('+4 min')
            press(demo+'.a17-proof')
            for cents, amount, result in [(-1,'4,819.99','Needs review'),(1,'4,820.01','Needs review'),(0,'4,820.00','One candidate')]:
                press(demo+f'[data-delta="{cents}"]')
                expect(q(demo+'output')).to_have_text('THB '+amount)
                expect(q(demo+'.a17-verdict strong')).to_have_text(result)
                fits()
            for scenario,total in [('duplicate',2),('missing',1),('same',1)]:
                press(demo+f'[data-case="{scenario}"]')
                expect(q(demo+'.a17-bank .a17-row')).to_have_count(total)
                press(demo+'.a17-proof')
                assert q(demo+'.a17-compare').is_visible() == (scenario=='same')
            press(demo+'.a17-reset')
            expect(q(demo+'.a17-bank')).to_be_empty()
            expect(q(demo+'.a17-detail')).to_be_hidden()
        if name == 'robot':
            press('.rig-guide [aria-controls="rig-axes"]')
            press('#rig-record')
            q('#rig-base').fill('36')
            press('#rig-record')
            expect(q('#rig-play-path')).to_be_enabled()
            assert page.url.endswith('#robot-lab?path=3,55,54~36,55,54')
            press('#rig-play-path')
            if width == 320:
                expect(q('#rig-play-path')).to_have_text('Step')
                expect(q('#rig-base')).to_have_value('3')
            else:
                press('#rig-play-path')
                expect(q('#rig-play-path')).to_have_text('Resume')
        if name in ('rag','robot'):
            press('dialog[open] .lab-share')
            expect(q('dialog[open] .copy-panel input, dialog[open] .notice:not(:empty)')).to_be_visible()
            if q('#copy-value').count():
                assert q('#copy-value').input_value().endswith(page.url.split('/')[-1])
                page.keyboard.press('Escape')
                expect(q('#rig-play-path' if name=='robot' else marker)).to_be_visible()
        fits()
        close()
        expect(q(button)).to_be_focused()
        expect(q('#lab-stage')).to_be_empty()
    page.go_forward()
    expect(q(cases['pipeline'])).to_be_visible()
    page.go_back()
    expect(q('#experiment')).not_to_be_visible()
    print(width, 'eight labs, keyboard close and history passed', flush=True)

    if width != 320:
        for name in ('ledger','workspace','agents','brew','vision','iot','stack','core','arm'):
            press('#enlarge')
            press('#scene-picker')
            press(f'.choices [data-scene="{name}"]')
            expect(q('#viewer')).to_be_visible()
            link = q('#viewer .rig-entry')
            assert link.get_attribute('href').startswith(('#lab-', '#demo-', '#robot-lab'))
            link.evaluate('a=>a.click()')
            key = dict(ledger='#project.demo-view',workspace='#project.demo-view',arm='#rig-run',
                       core='.il-search',brew='.pid-bench',agents='.il-board').get(name,'.sg-shell')
            expect(q(key)).to_be_visible()
            close()
        print(width, 'nine scene links passed', flush=True)
    for query, target in [('show AI projects','[data-route=ai][aria-pressed=true]'),
                          ('open the robot lab','#rig-run'), ('try RAG lab','.il-search'),
                          ('explore research','#research h2:focus')]:
        page.keyboard.press('Control+k')
        q('#find-input').fill(query)
        page.keyboard.press('Enter')
        expect(q(target)).to_have_count(1)
        if q('dialog[open]').count():
            close()
    for key in ('rag','iot','control'):
        page.goto(base+'#lab-'+key)
        expect(q(cases[key])).to_be_visible()
        page.reload()
        expect(q(cases[key])).to_be_visible()
        close()
        expect(page).to_have_url(base+'#labs')
        expect(q('#mode-labs')).to_have_attribute('aria-pressed','true')
    page.goto(base+'#robot-lab?path=-4,48,67~48,65,52~6,48,54')
    expect(q('#rig-base')).to_have_value('-4')
    expect(q('#robot-lab')).to_be_visible()
    page.reload()
    expect(q('#rig-base')).to_have_value('-4')
    expect(q('.rig-teach-meter span')).to_contain_text('3 / 5')
    expect(q('#rig-play-path')).to_have_text('Step' if width == 320 else 'Play path')
    press('#rig-undo')
    assert page.url.endswith('#robot-lab?path=-4,48,67~48,65,52')
    draft = page.url
    for track in (1, 2):
        press(f'.rig-library [data-track="{track}"]')
        expect(q('.rig-teach-meter span')).to_contain_text('4 / 5')
        expect(q('#rig-play-path')).to_be_enabled()
    press('.rig-library [data-track="0"]')
    expect(page).to_have_url(draft)
    press('#rig-clear')
    expect(q('#rig-play-path')).to_be_disabled()
    press('#rig-clear')
    expect(page).to_have_url(draft)
    close()
    # Browse lightweight stills before asking for any motion files.
    page.goto(base)
    page.reload()
    press('#scene-prev')
    expect(q('.studio')).to_have_attribute('data-scene','workspace')
    press('#scene-next')
    expect(q('.studio')).to_have_attribute('data-scene','arm')
    press('#scene-picker')
    expect(q('#scene-gallery')).to_be_visible()
    expect(q('.choices .loaded')).to_have_count(9)
    expect(q('.choices [data-scene=arm]')).to_be_focused()
    page.keyboard.press('ArrowDown')
    expect(q('.choices [data-scene=stack]')).to_be_focused()
    page.keyboard.press('Escape')
    expect(q('#scene-picker')).to_be_focused()
    press('#inspect-point')
    expect(q('#viewer.optic-ready')).to_be_visible()
    expect(q('#lens-panel button').first).to_have_text('Gripper')
    press('#scene-picker')
    press('.choices [data-scene=core]')
    expect(q('#viewer.optic-ready')).to_be_visible()
    expect(q('#lens-panel button').first).to_have_text('Silicon')
    expect(q('#scene-gallery')).not_to_be_visible()
    assert not page.evaluate("performance.getEntriesByType('resource').some(r=>r.name.includes('/motion/')&&r.name.endsWith('.js'))")
    fits()
    close()
    expect(q('#inspect-point')).to_be_focused()
    print(width, 'scene gallery, nested inspection and on-demand loading passed', flush=True)
    page.goto(base+'#inspect-arm-2')
    expect(q('#viewer.optic-ready')).to_be_visible()
    stop = q('#lens-panel button[aria-pressed=true]')
    expect(stop).to_have_text('Conveyor')
    press('#lens-panel button:last-child')
    expect(page).to_have_url(base+'#inspect-arm-3')
    press('#scene-share')
    expect(q('#viewer .copy-panel input, #viewer .notice:not(:empty)')).to_be_visible()
    if q('#copy-value').count():
        assert q('#copy-value').input_value().endswith('#inspect-arm-3')
        page.keyboard.press('Escape')
        expect(q('#scene-share')).to_be_focused()
    page.reload()
    expect(stop).to_have_text('Joint')
    press('#scene-next')
    expect(stop).to_have_text('Silicon')
    expect(page).to_have_url(base+'#inspect-core-1')
    close()
    expect(page).to_have_url(base)
    page.go_forward()
    expect(q('#viewer.optic-ready')).to_be_visible()
    expect(stop).to_have_text('Silicon')
    close()
    print(width, 'shared 3D detail, reload and history passed', flush=True)
    # The hero and the links it shares must browse the same five demos.
    page.goto(base)
    press('.hero .actions [data-open-demo]')
    expect(q('#project-position')).to_have_text('01 / 05')
    page.keyboard.press('ArrowRight')
    expect(page).to_have_url(base+'#demo-request-tracking')
    close()
    if phone:
        press('#menu')
        press('#demo-shortcut')
        expect(q('#demo-filter')).to_be_focused()
        expect(q('#archive .entry:not([hidden])')).to_have_count(5)
    # A native fragment can steal focus after the project dialog opens.
    page.goto(base+'#p-flare')
    page.reload()
    expect(q('#close')).to_be_focused()
    press('#project [data-picture]')
    expect(q('#evidence')).to_be_visible()
    page.keyboard.press('Escape')
    expect(q('#evidence')).not_to_be_visible()
    expect(q('#project [data-picture]')).to_be_focused()
    page.keyboard.press('ArrowRight')
    expect(page).to_have_url(base+'#p-rfid')
    print(width, 'demo collection and nested project focus passed', flush=True)
    assert not errors, errors
    page.close()
    print(width, 'commands and direct URLs passed', flush=True)


if __name__ == '__main__':
    with local_site() as base, sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        try:
            for viewport in [(390,844),(320,568),(1280,810)]:
                check(browser, base, *viewport)
        finally:
            browser.close()
