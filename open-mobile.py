#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""打开一个网站的手机视口截图+体检。用法: python open-mobile.py <url> [--full] [--desktop]
--full: 滚动整页多张截图; --desktop: 同时输出桌面视口截图(验证不影响电脑端)
"""
import asyncio, json, os, sys, base64
import requests
import websockets

CDP_HTTP = "http://127.0.0.1:9222"
UA_IPHONE = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
             "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
OUT_DIR = r"E:/项目/toolprivacy/mobile-audit"
os.makedirs(OUT_DIR, exist_ok=True)

INFO_JS = """(() => {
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
        if (offenders.length >= 5) break;
      }
    }
  }
  const small = [...document.querySelectorAll('a, button, [role=button], input[type=submit], select')]
    .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.width < 40 || r.height < 36); })
    .slice(0, 8)
    .map(el => { const r = el.getBoundingClientRect(); return {tag: el.tagName.toLowerCase(), cls: String(el.className||'').slice(0,45), w: Math.round(r.width), h: Math.round(r.height)}; });
  return JSON.stringify({title: document.title, innerWidth: window.innerWidth, scrollWidth: sw, clientWidth: cw, overflowX: sw > cw + 1, offenders, smallClickables: small, bodyH: document.body.scrollHeight});
})()"""


async def snap(url, label, width, height, dpr, mobile, ua, fname):
    r = requests.put(f"{CDP_HTTP}/json/new?url=about:blank", timeout=10)
    tab = r.json()
    try:
        async with websockets.connect(tab["webSocketDebuggerUrl"], max_size=64*1024*1024, open_timeout=15) as ws:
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
            await call("Emulation.setDeviceMetricsOverride", {"width": width, "height": height, "deviceScaleFactor": dpr, "mobile": mobile})
            if ua:
                await call("Network.setUserAgentOverride", {"userAgent": ua, "platform": "iPhone" if mobile else "Windows"})
            await call("Page.navigate", {"url": url})
            for _ in range(40):
                await asyncio.sleep(0.5)
                res = await call("Runtime.evaluate", {"expression": "document.readyState", "returnByValue": True})
                if res.get("result", {}).get("value") == "complete":
                    break
            await asyncio.sleep(2.5)
            res = await call("Runtime.evaluate", {"expression": INFO_JS, "returnByValue": True})
            info = json.loads(res["result"]["value"])
            shot = await call("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": False})
            path = os.path.join(OUT_DIR, fname)
            with open(path, "wb") as f:
                f.write(base64.b64decode(shot["data"]))
            return info, path
    finally:
        try:
            requests.get(f"{CDP_HTTP}/json/close/{tab['id']}", timeout=10)
        except Exception:
            pass


async def main():
    url = sys.argv[1]
    label = sys.argv[2] if len(sys.argv) > 2 else url.split("//")[1].split("/")[0].replace(".", "-")
    do_desktop = "--desktop" in sys.argv

    info, path = await snap(url, label, 390, 844, 3, True, UA_IPHONE, f"{label}-mobile.png")
    print(f"手机视口: {info['title'][:50]}")
    print(f"  内宽{info['innerWidth']} scrollWidth{info['scrollWidth']} 溢出={'⚠️YES' if info['overflowX'] else '无'}")
    if info["offenders"]:
        print(f"  溢出元素: {info['offenders'][:3]}")
    if info["smallClickables"]:
        print(f"  小点击目标({len(info['smallClickables'])}): {info['smallClickables'][:4]}")
    print(f"  截图: {path}")

    if do_desktop:
        dinfo, dpath = await snap(url, label, 1440, 900, 1, False, None, f"{label}-desktop.png")
        print(f"桌面视口: 内宽{dinfo['innerWidth']} scrollWidth{dinfo['scrollWidth']} 溢出={'⚠️YES' if dinfo['overflowX'] else '无'}")
        print(f"  截图: {dpath}")

asyncio.run(main())
