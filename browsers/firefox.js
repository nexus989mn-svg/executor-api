const { firefox } = require("playwright");

class FirefoxBrowser{

constructor(){
this.browser=null;
this.page=null;
}

async getPage(){

try{

if(
this.browser &&
this.page &&
!this.page.isClosed()
){
return this.page;
}

}catch(e){
this.browser=null;
this.page=null;
}

this.browser=await firefox.launch({
headless:false
});

this.page=await this.browser.newPage();

console.log("[Firefox] iniciado");

return this.page;

}

}

module.exports=new FirefoxBrowser();
