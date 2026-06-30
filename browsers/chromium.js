const { chromium } = require("playwright");

class ChromiumBrowser{

constructor(){
this.context=null;
this.page=null;
}

async getPage(){

try{

if(
this.context &&
this.page &&
!this.page.isClosed()
){
return this.page;
}

}catch(e){
this.context=null;
this.page=null;
}

this.context=await chromium.launchPersistentContext(
"/home/opc/.nexus/chromium",
{
executablePath:"/usr/bin/chromium-browser",
headless:false,
viewport:null,
args:[
"--start-maximized",
"--no-sandbox",
"--disable-dev-shm-usage"
]
}
);

this.page=
this.context.pages()[0]||
await this.context.newPage();

console.log("[Chromium] iniciado");

return this.page;

}

}

module.exports=new ChromiumBrowser();
