import test from "@playwright/test";
test("Login to leaftaps",async({page})=>{
    await page.goto("http://leaftaps.com/opentaps/control/login")
    await page.locator("#username").fill("DemoSalesManager")
    await page.locator(".inputLogin").last().fill("crmsfa")
    await page.locator(".decorativeSubmit").click()
     await page.locator(`text='CRM/SFA'`).click()

})
