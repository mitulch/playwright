import{chromium} from "playwright";
describe('Launch Browser',() =>{
    test('open Letcode', async() => {
        const browser = await chromium.launch({
            headless: false
        })
        const context = await browser.newContext({
            recordVideo:{
                dir: "./video/",
                size:{
                    width: 800,
                    height: 600
                }
            }
        });
        const page = await context.newPage();
        await page.goto("https://practicetestautomation.com/practice/");
        await page.click("text = Test Login Page");
        await page.fill("input[name='username']", 'student');
        await page.fill("input[name='password']",'Password123');
        await page.click('button:text("Submit")')
        await context.close()
        await browser.close()

        })

})