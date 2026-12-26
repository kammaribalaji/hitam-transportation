const { chromium } = require("playwright")

;(async () => {
  const browser = await chromium.launch()
  const page = await browser.newPage()

  try {
    const size = await page.viewportSize()
    console.log("viewportSize():", JSON.stringify(size))
  } catch (e) {
    console.log("viewportSize() error:", e.message)
  }

  await browser.close()
})().catch(err => {
  console.error(err)
  process.exit(1)
})
