import { Browser, BrowserContext, chromium, Page } from "playwright";

describe("search Git Repo", () =>{

    let browser: Browser;
    let context: BrowserContext;
    let page: Page;
    beforeAll(async () =>{
        browser = await chromium.launch({
            headless: false,
            
        });
        context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://letcode.in/elements");

    })
    test("enter git user name", async () =>{
        const header = await page.$("img[alt='letcode']")
        header?.screenshot({path: "logo.png"})
        const ele = await page.$("input[name='username']")
        await ele?.fill("ortonikc");
        await ele?.press("Enter");
    })
    test("Print all the repo", async () =>{

        await page.waitForSelector("app-repos p", {timeout: 50000})
        const repos = await page.$$("app-repos p");
        console.log(repos.length);

        //for await
        // for(const repo of repos){
        //     console.log(await repo.innerText());
        // }

        //map
        const allurls = await Promise.all(repos.map(async(repo, i) =>{
            return await repo.innerText()
        }))
        console.log(allurls);
        await page.screenshot({path: "fs.png", fullPage: true})

    })
    afterEach(async () =>{

            await page.screenshot({ path: Date.now() + 'screenshot1.png'})
        })
    afterAll(async () =>{
        await page.close();
        await context.close();
        await browser.close();
    })

})

