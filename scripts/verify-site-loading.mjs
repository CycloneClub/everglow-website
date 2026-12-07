import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

export async function verifySiteLoading (baseUrl) {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    for (const [path, failScene] of [['/', false], ['/news/2026-06-30', false], ['/', true]]) {
      const page = await browser.newPage({ locale: 'zh-CN', reducedMotion: failScene ? 'reduce' : 'no-preference' })
      try {
        // A CDN can prepend unrelated nodes to body before Vue hydrates.
        await page.addInitScript(() => {
          let dialog
          new MutationObserver((_, observer) => {
            if (!dialog) {
              dialog = document.getElementById('site-loading')
              if (!dialog) { return }
              const anchor = document.createElement('a')
              anchor.hidden = true
              document.body.prepend(anchor)
            }
            if (!dialog.isConnected) {
              window.progressAtRemoval = dialog.querySelector('[role="progressbar"]').getAttribute('aria-valuenow')
              observer.disconnect()
            }
          }).observe(document, { childList: true, subtree: true })
        })
        if (failScene) {
          await page.route('**/images/hero/menu/star.png', route => route.abort())
        }
        await page.goto(new URL(path, baseUrl).href, { waitUntil: 'domcontentloaded' })
        await page.waitForFunction(() => window.progressAtRemoval !== undefined)
        assert.equal(await page.evaluate(() => window.progressAtRemoval), '100', `Premature dialog removal on ${path}`)
        if (failScene) {
          await page.locator('.hero-scene--static').waitFor()
        } else if (path === '/') {
          const canvas = page.locator('.hero-scene__canvas')
          assert.ok(await canvas.isVisible(), 'Expected the animated home scene')
          const alpha = await canvas.evaluate(el =>
            el.getContext('2d').getImageData(Math.floor(el.width / 2), Math.floor(el.height / 2), 1, 1).data[3],
          )
          assert.ok(alpha > 0, 'Expected a painted home scene')
        }
        await page.mouse.wheel(0, 600)
        await page.waitForFunction(() => window.scrollY > 0)
        console.debug(`PASS ${path} completed loading and scrolled${failScene ? ' with a failed scene image' : ''}`)
      } finally {
        await page.close()
      }
    }
  } finally {
    await browser.close()
  }
}
