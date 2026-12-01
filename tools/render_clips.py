#!/usr/bin/env python3
"""Records the short clips that phones play instead of the scroll film.

Run again after changing a scene:
    python3 tools/render_clips.py              (all clips)
    python3 tools/render_clips.py coke loom    (only these)

Needs: pip install playwright pillow, Google Chrome, and ffmpeg.
Each clip is written to clips/<id>.mp4 with its first frame in clips/<id>.jpg.
"""
import asyncio, functools, http.server, io, os, socketserver, subprocess, sys, threading
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
FPS, HOLD, BLEND = 30, 1.2, 0.4      # frames per second; pause on the last picture; fade back to the first (seconds)
# id: (scene, from, to, seconds of movement, height of the 390px wide picture)
# from/to cut off the hand-over moments that only make sense inside the continuous film.
CLIPS = {
    'echelle':   ('01', .15, .89,  9, 720),
    'sublevo':   ('02', .17, .89,  9, 720),
    'snitch':    ('03', .11, .89,  9, 720),
    'porter':    ('04', .10, .89,  8, 780),   # needs the extra height to keep its labels off the text
    'coquest':   ('05', .12, .89,  9, 720),
    'bluepatch': ('06', .11, .89, 16, 720),
    'coke':      ('07', .13, .85,  9, 720),
    'fyndr':     ('08', .10, .88,  9, 720),
    'loom':      ('09', .11, .89,  9, 720),
    'alumni':    ('10', .11, .85,  8, 780),   # the filter count under the chips needs the height
}

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

async def record(browser, port, pid):
    scene, a, b, seconds, height = CLIPS[pid]
    page = await browser.new_page(viewport={'width': 390, 'height': height}, device_scale_factor=2)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    await page.add_init_script('window.CLIP = true')
    await page.goto(f'http://127.0.0.1:{port}/scenes/scene-{scene}.html')
    await page.wait_for_function('window.scene')
    await page.evaluate('window.scene.ready')
    out = ROOT / 'clips'
    out.mkdir(exist_ok=True)
    tmp = out / f'{pid}.part.mp4'
    ff = subprocess.Popen(
        ['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-i', '-',
         '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
         '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-profile:v', 'high', '-level', '4.0', '-g', '30',
         '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
         '-movflags', '+faststart', '-an', str(tmp)], stdin=subprocess.PIPE)

    async def shot(v):
        await page.evaluate('v => new Promise(done => { window.scene.seek(v);'
                            ' requestAnimationFrame(() => requestAnimationFrame(done)) })', v)
        return await page.screenshot(type='jpeg', quality=95)

    await shot(a)
    await page.wait_for_timeout(500)
    frames = seconds * FPS
    first = last = None
    for i in range(frames):
        data = await shot(a + (b - a) * i / (frames - 1))
        if first is None:
            first = data
            Image.open(io.BytesIO(data)).convert('RGB').save(out / f'{pid}.jpg', quality=78, optimize=True, progressive=True)
        last = data
        ff.stdin.write(data)
    for _ in range(round(HOLD * FPS)):
        ff.stdin.write(last)
    x, y = (Image.open(io.BytesIO(d)).convert('RGB') for d in (last, first))
    n = round(BLEND * FPS)
    for i in range(1, n):
        buf = io.BytesIO()
        Image.blend(x, y, i / n).save(buf, 'JPEG', quality=95)
        ff.stdin.write(buf.getvalue())
    ff.stdin.close()
    if ff.wait() or errors:
        raise SystemExit(f'{pid}: failed {errors}')
    os.replace(tmp, out / f'{pid}.mp4')
    await page.close()
    print(f'{pid}: {(out / (pid + ".mp4")).stat().st_size // 1024} KB', flush=True)

async def main():
    wanted = sys.argv[1:] or list(CLIPS)
    server = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel='chrome')
        for pid in wanted:
            await record(browser, server.server_address[1], pid)
        await browser.close()
    server.shutdown()

asyncio.run(main())
