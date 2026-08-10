#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""全站手机端批量体检 — 通过 CDP 连 Edge 9222
对每个网站: 开标签页 -> 注入 iPhone 视口 -> 检查溢出/点击目标 -> 截图首屏 -> 关标签页
"""
import asyncio, json, os, base64, sys, time
import requests
import websockets

CDP_HTTP = "http://127.0.0.1:9222"
UA_IPHONE = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
             "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")

AUDIT_DIR = r"E:/项目/toolprivacy/mobile-audit"
os.makedirs(AUDIT_DIR, exist_ok=True)

SITES = [
    {"name": "paltool",       "url": "https://paltool.cc/"},
    {"name": "compressio",    "url": "https://compressio.cc/"},
    {"name": "bakingtab",     "url": "https://bakingtab.com/"},
    {"name": "xingqingjixie", "url": "https://xingqingjixie.com/"},
    {"name": "taijibalance",  "url": "https://taijibalance.com/"},
    {"name": "dtsgen",        "url": "https://dtsgen.com/"},
    {"name": "hidechar",      "url": "https://hidechar.com/"},
    {"name": "headlinecap",   "url": "https://headlinecap.com/"},
    {"name": "arcanaflux",    "url": "https://arcanaflux.app/"},
    {"name": "pdfslim",       "url": "https://pdfslim.app/"},
]

# 体检 JS: 返回溢出元素 + 点击目标尺寸 + viewport 信息
AUDIT_JS = """(() => {
  const de = document.documentElement;
  const body = document.body;
  const cw = de.clientWidth;
  const sw = Math.max(de.scrollWidth, body ? body.scrollWidth : 0);
  const offenders = [];
  if (sw > cw + 1) {
    const all = document.querySelectorAll('*');
    for (let i = 0; i < all.length && offenders.length < 8; i++) {
      const el = all[i];
      const r = el.getBoundingClientRect();
      if (r.right > cw + 1 || r.left < -1) {
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed' || cs.overflow === 'hidden') continue;
        offenders.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className || '').slice(0, 70),
          right: Math.round(r.right),
          w: Math.round(r.width)
        });
      }
    }
  }
  const clickables = [...document.querySelectorAll('a, button, [role=button], input[type=submit], select')]
    .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.width < 40 || r.height < 36); })
    .slice(0, 8)
    .map(el => { const r = el.getBoundingClientRect(); return {tag: el.tagName.toLowerCase(), cls: String(el.className||'').slice(0,50), w: Math.round(r.width), h: Math.round(r.height)}; });
  return JSON.stringify({
    title: document.title,
    ready: document.readyState,
    innerWidth: window.innerWidth,
    scrollWidth: sw,
    overflowX: sw > cw + 1,
    hasViewport: !!document.querySelector('meta[name=viewport]'),
    offenders: offenders,
    smallClickables: clickables
  });
})()"""


async def cdp_call(ws, msg_id, method, params=None):
    await ws.send(json.dumps({"id": msg_id, "method": method, "params": params or {}}))
    while True:
        resp = json.loads(await ws.recv())
        if resp.get("id") == msg_id:
            if "error" in resp:
                raise RuntimeError(f"{method}: {resp['error']}")
            return resp.get("result", {})


async def audit_site(site):
    name, url = site["name"], site["url"]
    result = {"name": name, "url": url, "ok": False, "error": None}

    # 1. 创建标签页
    r = requests.put(f"{CDP_HTTP}/json/new?url=about:blank", timeout=10)
    r.raise_for_status()
    tab = r.json()
    target_id = tab["id"]

    try:
        # 2. 连该 tab 的 websocket
        async with websockets.connect(tab["webSocketDebuggerUrl"], max_size=64 * 1024 * 1024, open_timeout=15) as ws:
            mid = 0
            def call(method, params=None):
                nonlocal mid
                mid += 1
                return cdp_call(ws, mid, method, params)

            await call("Page.enable")
            await call("Runtime.enable")
            await call("Emulation.setDeviceMetricsOverride",
                       {"width": 390, "height": 844, "deviceScaleFactor": 3, "mobile": True})
            await call("Network.setUserAgentOverride", {"userAgent": UA_IPHONE, "platform": "iPhone"})

            # 3. 导航
            await call("Page.navigate", {"url": url})

            # 4. 等页面加载完成
            for _ in range(40):
                await asyncio.sleep(0.5)
                try:
                    res = await call("Runtime.evaluate",
                                     {"expression": "document.readyState", "returnByValue": True})
                    if res.get("result", {}).get("value") == "complete":
                        break
                except Exception:
                    pass
            await asyncio.sleep(2.0)  # 等渲染/字体/图片

            # 5. 体检
            res = await call("Runtime.evaluate", {"expression": AUDIT_JS, "returnByValue": True})
            audit = json.loads(res["result"]["value"])
            result.update(audit)
            result["ok"] = True

            # 6. 截图首屏
            shot = await call("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": False})
            img = base64.b64decode(shot["data"])
            path = os.path.join(AUDIT_DIR, f"{name}.png")
            with open(path, "wb") as f:
                f.write(img)
            result["screenshot"] = path

    except Exception as e:
        result["error"] = str(e)[:200]
    finally:
        try:
            requests.get(f"{CDP_HTTP}/json/close/{target_id}", timeout=10)
        except Exception:
            pass
    return result


async def main():
    print(f"开始体检 {len(SITES)} 站, 截图目录: {AUDIT_DIR}", flush=True)
    results = []
    for site in SITES:
        t0 = time.time()
        res = await audit_site(site)
        res["secs"] = round(time.time() - t0, 1)
        results.append(res)
        status = "✅" if res["ok"] else "❌"
        flag = "⚠️溢出" if res.get("overflowX") else "  ok "
        print(f"{status} {res['name']:14s} {flag} 用时{res['secs']}s  "
              + (res.get("error") or f"内宽{res.get('innerWidth')} scrollWidth{res.get('scrollWidth')}"), flush=True)

    # 汇总报告
    summary = os.path.join(AUDIT_DIR, "report.json")
    with open(summary, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print(f"\n报告: {summary}")
    bad = [r for r in results if not r["ok"] or r.get("overflowX")]
    print(f"体检完成: {len(results)} 站, 有问题 {len(bad)} 站")
    for r in bad:
        err = r.get("error")
        if err:
            detail = err
        else:
            detail = "overflowX=%s offenders=%d" % (r.get("overflowX"), len(r.get("offenders") or []))
        print("  ⚠️ %s: %s" % (r["name"], detail))


if __name__ == "__main__":
    asyncio.run(main())
