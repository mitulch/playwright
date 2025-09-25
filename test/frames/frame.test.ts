import { Browser, BrowserContext, chromium, Page } from "playwright";

describe("Handling frames", () =>{

    let browser: Browser;
    let context: BrowserContext;
    let page: Page;
    beforeAll(async () =>{
        browser = await chromium.launch({
            headless: false
        });
        context = await browser.newContext();
        page= await context.newPage();
        await page.goto("https://letcode.in/frame");
    })
    test("Interact with frames", async () =>{
    const frame = page.frame({name: "firstFr"});
    //frame?.fill("")
    if (frame != null)
    {
        await frame.fill("input[name='fname']","Jhon")
        await frame.fill("input[name='lname']","Peter")

        //inner frame
        const frames = frame.childFrames();
        console.log("No. of fames: " +frames.length);
        if(frames !=null){
            frames[0].fill("input[name='email']","jhon@gmail.com")
        }else{
            console.log("Wrong frame");
        }
        frames[0].parentFrame()
        const parent = frames[0].parentFrame()
        await parent?.fill("input[name='lname']","Luais");

    }else throw new Error("No such Frame")

    })
    afterAll(async () =>{
        await page.close();
        await context.close();
        await browser.close();
    })
})