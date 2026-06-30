const chrome=require("./chrome");
const chromium=require("./chromium");
const firefox=require("./firefox");

class BrowserFactory{

get(name="chromium"){

switch((name||"").toLowerCase()){

case "chrome":
return chrome;

case "firefox":
return firefox;

default:
return chromium;

}

}

}

module.exports=new BrowserFactory();
