class NavigationEngine{

async open(page,url){

await page.goto(url,{
waitUntil:"domcontentloaded"
});

return{
success:true,
action:"open",
url
};

}

async click(page,selector){

await page.click(selector);

return{
success:true,
action:"click",
selector
};

}

async type(page,selector,text){

await page.fill(selector,"");

await page.type(selector,text);

return{
success:true,
action:"type",
selector
};

}

async wait(page,selector,timeout=30000){

await page.waitForSelector(selector,{
timeout
});

return{
success:true,
action:"wait",
selector
};

}

async scroll(page){

await page.evaluate(()=>{

window.scrollTo({

top:document.body.scrollHeight,

behavior:"smooth"

});

});

return{
success:true,
action:"scroll"
};

}

async back(page){

await page.goBack();

return{
success:true,
action:"back"
};

}

async refresh(page){

await page.reload();

return{
success:true,
action:"refresh"
};

}

async current(page){

return{

url:page.url(),

title:await page.title()

};

}

}

module.exports=new NavigationEngine();
