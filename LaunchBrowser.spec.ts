import test,{chromium, firefox} from "@playwright/test";

//title
test('Launch Browser',async()=>{
    //launch the browser
    //default is headless mode->no ui will be shown
    // const browser=await chromium.launch({channel:'msedge',headless:false});
    const browser=await firefox.launch({headless:false});
    //open the window ->context
    const context=await browser.newContext()
    //create new page
    const page=await context.newPage()
    //load the url
    await page.goto("https://www.flipkart.in")
    await page.waitForTimeout(5000)

}
)
