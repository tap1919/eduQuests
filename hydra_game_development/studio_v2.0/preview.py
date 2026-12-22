"""Serve an extracted offline playtest only on this computer."""
import argparse, http.server, pathlib, webbrowser, urllib.parse, threading, urllib.request
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('game',type=pathlib.Path)
parser.add_argument('--check',action='store_true')
args=parser.parse_args()
root=args.game.resolve()
if not (root/'index.html').is_file():parser.error('Select the folder containing index.html')
class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):super().__init__(*a,directory=str(root),**kw)
    def list_directory(self,path):self.send_error(403)
    def send_head(self):
        p=pathlib.Path(self.translate_path(self.path)).resolve()
        if self.headers.get('Host')!=address or not p.is_relative_to(root) or any(x.startswith('.') for x in p.relative_to(root).parts):
            self.send_error(403);return
        return super().send_head()
with http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler) as server:
    address='127.0.0.1:'+str(server.server_port)
    url='http://'+address+'/index.html'
    print(url,flush=True)
    if args.check:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(url,timeout=4) as response:
            if response.read()!=(root/'index.html').read_bytes():raise RuntimeError('Entry mismatch')
        server.shutdown()
        print('PASS local HTTP entry, browser not exercised')
    else:
        webbrowser.open(url)
        try:server.serve_forever()
        except KeyboardInterrupt:pass
