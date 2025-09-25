import { Browser, BrowserContext, chromium, Page } from "playwright";

describe("window handing", () =>{

    let browser: Browser;
    let context: BrowserContext;
    let page: Page;
    beforeAll(async () =>{

        browser = await chromium.launch({
            headless: false
        });
        context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://letcode.in/window");
    })
    test("Home page", async () =>{
            console.log(await page.title());
            expect(await page.title()).toBe("Windows | LetCode with Koushik")
    })
    xtest("single page handilng",async () =>{
        const [newWindow] = await Promise.all([
            context.waitForEvent("page"),
            await page.click("#home")
        ])
        await newWindow.waitForLoadState();
        expect(newWindow.url()).toContain("test");
        await newWindow.click('"Page Object Model"');
        expect(newWindow.url()).toContain("home");
        await page.bringToFront();
    })
    test("Multiple handilng", async () =>{
        const [multipage] = await Promise.all([
            context.waitForEvent("page"),
            await page.click("#multi")
        ])
        await multipage.waitForLoadState();
        const allwindow = multipage.context().pages();
        console.log(allwindow.length);
        allwindow.forEach(allwindow =>{
            console.log(page.url());
        })
        await allwindow[1].bringToFront();
        allwindow[1].on("dialog", (dialog) =>{
            console.log('Message: ' + dialog.message());
            dialog.accept();
        })
        await allwindow[1].click("id=accept")

    })

    afterAll(async () =>{
        page.close();
        context.close();
        browser.close();
    })
})