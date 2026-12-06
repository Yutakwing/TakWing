#!/usr/bin/env python3
"""Private local preview. No installation or external services required."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import argparse, io, webbrowser
ROOT = Path(__file__).resolve().parent
class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def translate_path(self, value):
        route = urlsplit(value).path
        if route == '/TakWing': route = '/'
        elif route.startswith('/TakWing/'): route = route[len('/TakWing'):]
        return super().translate_path(route)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Robots-Tag', 'noindex, nofollow')
        self.send_header('Content-Security-Policy', "connect-src 'self'; form-action 'none'")
        super().end_headers()
    def send_head(self):
        path = Path(self.translate_path(self.path))
        if '.git' in path.parts:
            self.send_error(404); return None
        if path.is_dir(): path = path / 'index.html'
        if path.is_file() and path.suffix == '.html':
            source = path.read_text(encoding='utf-8')
            style = '<style>.staging-banner{position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#fff1d5;color:#493419;border-top:1px solid #ba965d;padding:7px 12px;font:12px/1.4 system-ui;text-align:center}body{padding-bottom:36px}@media print{.staging-banner{display:none}body{padding-bottom:0}}</style>'
            banner = '<div class="staging-banner" role="note">LOCAL REVIEW · Not published · External submissions are disabled in this preview</div>'
            data = source.replace('</head>',style+'</head>').replace('</body>',banner+'</body>').encode('utf-8')
            self.send_response(200); self.send_header('Content-Type','text/html; charset=utf-8'); self.send_header('Content-Length',str(len(data))); self.end_headers()
            return io.BytesIO(data)
        return super().send_head()
if __name__ == '__main__':
    parser = argparse.ArgumentParser(); parser.add_argument('--port',type=int,default=8765); parser.add_argument('--open',action='store_true'); args = parser.parse_args()
    try: server = ThreadingHTTPServer(('127.0.0.1',args.port),PreviewHandler)
    except OSError: server = ThreadingHTTPServer(('127.0.0.1',0),PreviewHandler)
    url = f'http://127.0.0.1:{server.server_address[1]}/TakWing/'
    print('Private staging preview: '+url,flush=True)
    print('Press Control-C to stop. This server is available only on this Mac.',flush=True)
    if args.open: webbrowser.open(url)
    try: server.serve_forever()
    except KeyboardInterrupt: pass
    finally: server.server_close()
