const fs=require("fs");

const PROFILE="/home/opc/.executor-profile";

class SessionManager{

profileExists(){

return fs.existsSync(PROFILE);

}

async hasGoogleSession(page){

try{

const url=page.url().toLowerCase();

const body=(await page.textContent("body").catch(()=>""))?.toLowerCase()||"";

if(
url.includes("myaccount.google.com")||
body.includes("gerenciar sua conta do google")||
body.includes("manage your google account")
){

return true;

}

return false;

}catch(e){

console.log("[SESSION]",e.message);

return false;

}

}

async ensure(page){

return{
authenticated:await this.hasGoogleSession(page)
};

}

}

module.exports=new SessionManager();
