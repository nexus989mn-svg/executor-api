const { chromium } = require("playwright");

class ChromeBrowser{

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
"/home/opc/.nexus/chrome",
{
channel:"chrome",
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

console.log("[Chrome] iniciado");

return this.page;

}

}

module.exports=new ChromeBrowser();
