#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""验证 pdfslim 修复: 本地 dist + 线上对比"""
import asyncio, json, os
import requests
import websockets

CDP_HTTP = "http://127.0.0.1:9222"
UA_IPHONE = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
             "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
AUDIT_JS = """(() => {
  const de = document.documentElement;
  const cw = de.clientWidth;
  const sw = de.scrollWidth;
  const offenders = [];
  if (sw > cw + 1) {
    for (const el of document.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.right > cw + 1 || r.left < -1) {
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed') continue;
        offenders.push({tag: el.tagName.toLowerCase(), cls: String(el.className||'').slice(0,60), right: Math.round(r.right)});
        if (offenders.length >= 6) break;
      }
    }
  }
  return JSON.stringify({innerWidth: window.innerWidth, clientWidth: cw, scrollWidth: sw, overflowX: sw > cw + 1, offenders});
})()"""


async def check(url, label):
    r = requests.put(f"{CDP_HTTP}/json/new?url=about:blank", timeout=10)
    tab = r.json()
    try:
        async with websockets.connect(tab["webSocketDebuggerUrl"], max_size=16*1024*1024, open_timeout=15) as ws:
            mid = 0
            async def call(method, params=None):
                nonlocal mid
                mid += 1
                await ws.send(json.dumps({"id": mid, "method": method, "params": params or {}}))
                while True:
                    resp = json.loads(await ws.recv())
                    if resp.get("id") == mid:
                        return resp.get("result", {})
            await call("Page.enable")
            await call("Emulation.setDeviceMetricsOverride", {"width": 390, "height": 844, "deviceScaleFactor": 3, "mobile": True})
            await call("Network.setUserAgentOverride", {"userAgent": UA_IPHONE, "platform": "iPhone"})
            await call("Page.navigate", {"url": url})
            for _ in range(40):
                await asyncio.sleep(0.5)
                res = await call("Runtime.evaluate", {"expression": "document.readyState", "returnByValue": True})
                if res.get("result", {}).get("value") == "complete":
                    break
            await asyncio.sleep(2)
            res = await call("Runtime.evaluate", {"expression": AUDIT_JS, "returnByValue": True})
            audit = json.loads(res["result"]["value"])
            # 截图
            shot = await call("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": False})
            path = os.path.join(r"E:/项目/toolprivacy/mobile-audit", f"verify-{label}.png")
            with open(path, "wb") as f:
                f.write(__import__("base64").b64decode(shot["data"]))
            audit["screenshot"] = path
            print(f"{label}: {json.dumps({k: audit[k] for k in ('innerWidth','clientWidth','scrollWidth','overflowX')}, ensure_ascii=False)}"
                  + (f"  offenders={audit['offenders'][:2]}" if audit["offenders"] else "  ✅无溢出"))
    finally:
        try:
            requests.get(f"{CDP_HTTP}/json/close/{tab['id']}", timeout=10)
        except Exception:
            pass


async def main():
    await check("http://127.0.0.1:8898/", "本地修复版")

asyncio.run(main())
