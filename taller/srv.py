import http.server,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(s,p):
        f=super().translate_path(p); return f+'.html' if not os.path.exists(f) and os.path.exists(f+'.html') else f
    def log_message(s,*a): pass
http.server.ThreadingHTTPServer(('',8124),H).serve_forever()
