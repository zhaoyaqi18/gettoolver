#!/usr/bin/env python3
"""Local preview server for gettoolver static export (out/).
Mimics clean-URL behavior: /category/pdf-tools -> category/pdf-tools.html
Usage: python preview.py [port]
"""
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8772
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")


class CleanUrlHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        # clean URL: /category/pdf-tools -> /category/pdf-tools.html
        if not os.path.splitext(self.path)[1] and not self.path.endswith("/"):
            candidate = os.path.join(ROOT, self.path.lstrip("/") + ".html")
            if os.path.isfile(candidate):
                self.path = self.path.rstrip("/") + ".html"
        super().do_GET()


if __name__ == "__main__":
    server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), CleanUrlHandler)
    print(f"Serving {ROOT} at http://localhost:{PORT}/  (clean URLs enabled)")
    server.serve_forever()
