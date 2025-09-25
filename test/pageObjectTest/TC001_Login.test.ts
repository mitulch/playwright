import { Browser, BrowserContext, chromium, Page } from "playwright"
import { test } from "@playwright/test";

import Env from '../../utils/environment';
import HeaderPage from '../../page/Header.page';
import LoginPage from '../../page/Login.page';
import CommonFunctions from '../../page/Common.page';
import * as data from '../../data/login.cred.json';

declare const page: Page;


describe ("TC001", () => {

    // let browser: Browser;
    // let context: BrowserContext;
    // let page: Page;

    //my pages

    let header: HeaderPage;
    let login: LoginPage;
    let common: CommonFunctions;

    beforeAll(async () => {
        // browser = await chromium.launch({
        //     headless: false
        // });
        // context = await browser.newContext();
        // page = await context.newPage();
        await page.goto(Env.testenv);
        header = new HeaderPage(page);
        login = new LoginPage(page);
        //common = new CommonFunctions(page);

    })

    test("Login postive_Azure01",  async () => {
       
        expect(page.url()).toBe("https://practicesoftwaretesting.com/");
        await header.clickLoginLink();
        await login.enterUserName(data.email);
        await login.enterPassword(data.pass);
        await login.clickLoginBtn();
        await header.clickMenuLink();
        await header.clickSignoutLink();
        
    });
})