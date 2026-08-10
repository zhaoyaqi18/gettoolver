#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""pdfslim 深挖: 为什么 grid 单列后 hero-copy 仍 476px, innerWidth 501?"""
import asyncio, json
import requests
import websockets

CDP_HTTP = "http://127.0.0.1:9222"
UA_IPHONE = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
             "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")

DIAG = """(() => {
  const out = {};
  out.metaViewportRuntime = (document.querySelector('meta[name=viewport]')||{}).content;
  out.htmlMinWidth = getComputedStyle(document.documentElement).minWidth;
  out.htmlWidth = getComputedStyle(document.documentElement).width;
  out.bodyMinWidth = getComputedStyle(document.body).minWidth;
  out.bodyOverflowX = getComputedStyle(document.body).overflowX;
  out.htmlOverflowX = getComputedStyle(document.documentElement).overflowX;
  const grid = document.querySelector('.hero-grid');
  if (grid) {
    const cs = getComputedStyle(grid);
    out.gridColumns = cs.gridTemplateColumns;
    out.gridWidth = Math.round(grid.getBoundingClientRect().width);
  }
  const hc = document.querySelector('.hero-copy');
  if (hc) {
    const cs = getComputedStyle(hc);
    out.heroCopy = {w: Math.round(hc.getBoundingClientRect().width), minWidth: cs.minWidth, maxWidth: cs.maxWidth};
    // 找 min-content 撑大的元凶: hero-copy 里所有宽 > 350 的元素
    out.wide = [];
    for (const el of hc.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.width > 350) {
        out.wide.push({tag: el.tagName.toLowerCase(), cls: String(el.className||'').slice(0,50), w: Math.round(r.width), text: (el.textContent||'').slice(0,50), maxWidth: getComputedStyle(el).maxWidth});
        if (out.wide.length >= 8) break;
      }
    }
  }
  // 检查所有样式表里是否有 min-width 相关
  out.sheets = [];
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) {
        const t = rule.cssText || '';
        if (/min-width/.test(t) && /px/.test(t) && rule.selectorText) {
          out.sheets.push(rule.selectorText + ' { ' + t.split('{')[1] + ' }');
        }
      }
    } catch (e) {}
  }
  return JSON.stringify(out);
})()"""


async def main():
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
            await call("Page.navigate", {"url": "http://127.0.0.1:8899/"})
            for _ in range(40):
                await asyncio.sleep(0.5)
                res = await call("Runtime.evaluate", {"expression": "document.readyState", "returnByValue": True})
                if res.get("result", {}).get("value") == "complete":
                    break
            await asyncio.sleep(2)
            res = await call("Runtime.evaluate", {"expression": DIAG, "returnByValue": True})
            print(json.dumps(json.loads(res["result"]["value"]), ensure_ascii=False, indent=2))
    finally:
        try:
            requests.get(f"{CDP_HTTP}/json/close/{tab['id']}", timeout=10)
        except Exception:
            pass

asyncio.run(main())
