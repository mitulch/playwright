import {Page} from "playwright"
export default class HeaderPage {

    private page:Page;
    constructor(page: Page) { 
        this.page = page;
    }

    //Locators

    public get eleLoginBtn(){
        const loginbtn = this.page.locator("a[data-test='nav-sign-in']");
        if(loginbtn != null){
            return loginbtn;
     }else throw new Error("No Element")
    }  

    public get eleMenu(){
        const profile = this.page.locator("#menu");
        if(profile != null){
         return profile;
        }else throw new Error("Menu has not expanded");
    }

     public get eleLogotBtn(){
        
        const logotbtn = this.page.locator("text =Sign out");
        if(logotbtn != null){
            return logotbtn;
     }else throw new Error("No Element")
    }  

    public async clickLoginLink(){
        console.log("Clicking login link...");
        const ele = await this.eleLoginBtn;
        await ele?.click();
    }

    public async clickMenuLink(){
        console.log("Clicking menu link...");
        const ele = await this.eleMenu;
        await ele.click();
    }
    public async clickSignoutLink(){
        console.log("Clicking logout link...");
        const ele = await this.eleLogotBtn;
        await ele?.click();
    }
}