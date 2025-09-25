import { Browser, BrowserContext, chromium, Page } from "playwright";

describe("how to handle input fields", () => {

    let browser: Browser;
    let context: BrowserContext;
    let page: Page;
    beforeAll(async () =>{

        browser = await chromium.launch({
            headless: false
        });
        context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://letcode.in/edit");
    })
    test("Enter your full Name", async () =>{
        //await page.type("id=fullName","Jhon Peter")
        const name = await page.$("#fullName")
        await name?.type("Jhon Peter") // ? called as optional chaining it means if filed is not null than it will set the given input value
    })
   test("Append a text and press keyboard tab", async () =>{

        const join = await page.$("#join")
        await join?.focus();
        await page.keyboard.press("End")
        await join?.type(" Human");
       //await join?.fill(" Human")
    })
    test("What is inside the text box", async () => {
        const text = await page.getAttribute("#getMe", "value");
        console.log(text);
    })
    test("Clear the text", async () =>{
        await page.fill("#clearMe","")
    })
    afterAll(async() =>{
        await page.close();
        await context.close();
        await browser.close();
    })
})