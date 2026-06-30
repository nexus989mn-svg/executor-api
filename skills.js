class Skills{

async click(page,selector){
await page.click(selector);
}

async type(page,selector,text){
await page.fill(selector,text);
}

async press(page,key){
await page.keyboard.press(key);
}

async wait(page,selector){
await page.waitForSelector(selector,{
timeout:60000
});
}

async screenshot(page,path="/tmp/executor.png"){
await page.screenshot({
path,
fullPage:true
});
}

async extractText(page,selector){
return await page.locator(selector).innerText();
}

async exists(page,selector){
return (await page.locator(selector).count())>0;
}

async goto(page,url){
await page.goto(url,{
waitUntil:"domcontentloaded",
timeout:60000
});
}

async scroll(page,value=1000){
await page.mouse.wheel(0,value);
}

async drag(page,from,to){

await page.locator(from).dragTo(
page.locator(to)
);

}

}

module.exports=new Skills();
