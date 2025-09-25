import { Page } from "playwright";

export default class LoginPage {

    private page: Page;
    static cred: number;

    constructor(page: Page){
        this.page = page;   
    }

    
    // public get eleEmailTextField(){
    //     return this.page.$("//*[@id='email']");
        
    // }
    // public get elePasswordTextField(){
    //     return this.page.$("//*[@id='password']");
    // }
    // public get eleLginBtn(){
    //     return this.page.$("input[type='submit']");
    // }

    eleEmailTextField = async () => await this.page.locator("//input[@type='email']");
    elePasswordTextField = async () => await this.page.locator("//input[@type='password']");
    eleLginBtn = async () => this.page.locator("input[type='submit']");

    
    public async enterUserName(name: string) {
        const ele = await this.eleEmailTextField();
        await ele?.fill(name);
    }

    public async enterPassword(pass: string) {
        const ele = await this.elePasswordTextField();
        await ele?.fill(pass);
    }

    public async clickLoginBtn() {
        const ele = await this.eleLginBtn();
        await ele?.click();
    }
}