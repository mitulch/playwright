import { Browser, BrowserContext, chromium, Page } from "playwright";

describe("How to select dropdown values", () =>{

    let browser: Browser;
    let context: BrowserContext;
    let page: Page;
    beforeAll(async () =>{
        browser = await chromium.launch({
            headless: false
        });
        context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://letcode.in/dropdowns");
    
    })
    test("Select a dropdown based on value", async () =>{
        const fruits = await page.$("#fruits");
        await fruits?.selectOption("2");
        //await fruits?.selectOption({label:"Orange"});
        const msg = await page.$("notification is-success");
        if(msg){
            expect(await msg.textContent()).toContain("Orange");
        }
    })    
    test("Select multiple", async () =>{
        const heros = await page.$("#superheros");
        heros?.selectOption([
                {label: "Aquaman"}, {value:"bt"},{index:8}
        ])
    })
    test("count of dropdown values", async () =>{
        const lang = await page.$$("#lang option")
        console.log(lang.length);
    })
    test("get selected text", async () =>{
        await page.selectOption("#country","India");
        const text = await page.$eval<string, HTMLSelectElement>("#country", ele => ele.value)
        console.log(text);
        expect(text).toBe("India");
    })

    afterAll(async () =>{
        await page.close();
        await context.close();
        await browser.close();
    })
})