const factory=require("./browsers/browserFactory");

class BrowserManager{

constructor(browser){

this.legacyBrowser=browser;

this.currentBrowser="chromium";
this.currentTool=null;
this.currentPage=null;

}

async getPage(browserName=null){

if(browserName){

this.currentBrowser=browserName;

const driver=factory.get(browserName);

this.currentPage=await driver.getPage();

return this.currentPage;

}

if(this.currentPage){

return this.currentPage;

}

await this.legacyBrowser.start();

this.currentPage=this.legacyBrowser.getPage();

return this.currentPage;

}

async useTool(tool){

this.currentTool=tool;

const browserName=tool.browser||"chromium";

return await this.getPage(browserName);

}

async getBestPage(tool){

return await this.useTool(tool);

}

getCurrentTool(){

return this.currentTool;

}

getCurrentBrowser(){

return this.currentBrowser;

}

}

module.exports=(browser)=>new BrowserManager(browser);
