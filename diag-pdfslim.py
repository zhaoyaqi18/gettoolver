#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""pdfslim 深度诊断: hero-copy 为什么 476px 宽 + 视口为什么 501"""
import asyncio, json
import requests
import websockets

CDP_HTTP = "http://127.0.0.1:9222"
UA_IPHONE = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
             "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")

DIAG_JS = """(() => {
  const out = {};
  out.innerWidth = window.innerWidth;
  out.visualViewport = window.visualViewport ? window.visualViewport.width : null;
  out.metaViewport = (document.querySelector('meta[name=viewport]')||{}).content || null;
  out.docClientWidth = document.documentElement.clientWidth;
  out.docScrollWidth = document.documentElement.scrollWidth;
  const hc = document.querySelector('.hero-copy');
  if (hc) {
    const cs = getComputedStyle(hc);
    out.heroCopy = {w: Math.round(hc.getBoundingClientRect().width), display: cs.display, width: cs.width, minWidth: cs.minWidth, maxWidth: cs.maxWidth, position: cs.position, gridColumn: cs.gridColumn};
    // 找宽内容来源: 遍历 hero-copy 内所有元素找超宽者
    out.wideChildren = [];
    const all = hc.querySelectorAll('*');
    for (const el of all) {
      const r = el.getBoundingClientRect();
      if (r.right > 390) {
        const c = getComputedStyle(el);
        out.wideChildren.push({tag: el.tagName.toLowerCase(), cls: String(el.className||'').slice(0,60), w: Math.round(r.width), right: Math.round(r.right), whiteSpace: c.whiteSpace, wordBreak: c.wordBreak, minWidth: c.minWidth});
        if (out.wideChildren.length >= 6) break;
      }
    }
    // 祖先链宽度
    out.ancestors = [];
    let p = hc.parentElement;
    while (p && out.ancestors.length < 5) {
      const r = p.getBoundingClientRect();
      const c = getComputedStyle(p);
      out.ancestors.push({tag: p.tagName.toLowerCase(), cls: String(p.className||'').slice(0,50), w: Math.round(r.width), maxWidth: c.maxWidth, padding: c.padding.slice(0,20)});
      p = p.parentElement;
    }
  }
  return JSON.stringify(out);
})()"""


async def main():
    r = requests.put(f"{CDP_HTTP}/json/new?url=about:blank", timeout=10)
    tab = r.json()
    try:
        async with websockets.connect(tab["webSocketDebuggerUrl"], max_size=16*1024*1024, open_timeout=15) as ws:
            mid = 0
            async def cdp(mid, method, params):
                await ws.send(json.dumps({"id": mid, "method": method, "params": params or {}}))
                while True:
                    resp = json.loads(await ws.recv())
                    if resp.get("id") == mid:
                        return resp.get("result", {})
            async def call(method, params=None):
                nonlocal mid
                mid += 1
                return await cdp(mid, method, params)
            await call("Page.enable")
            await call("Emulation.setDeviceMetricsOverride", {"width": 390, "height": 844, "deviceScaleFactor": 3, "mobile": True})
            await call("Network.setUserAgentOverride", {"userAgent": UA_IPHONE, "platform": "iPhone"})
            await call("Page.navigate", {"url": "https://pdfslim.app/"})
            for _ in range(40):
                await asyncio.sleep(0.5)
                res = await call("Runtime.evaluate", {"expression": "document.readyState", "returnByValue": True})
                if res.get("result", {}).get("value") == "complete":
                    break
            await asyncio.sleep(2)
            res = await call("Runtime.evaluate", {"expression": DIAG_JS, "returnByValue": True})
            print(json.dumps(json.loads(res["result"]["value"]), ensure_ascii=False, indent=2))
    finally:
        try:
            requests.get(f"{CDP_HTTP}/json/close/{tab['id']}", timeout=10)
        except Exception:
            pass

asyncio.run(main())
