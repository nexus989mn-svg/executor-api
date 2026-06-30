module.exports = async function(page){

console.log("===== DEBUG PÁGINA =====");

try{

console.log("URL:", page.url());

console.log("TITLE:", await page.title());

const body = await page.locator("body").innerText();

console.log("BODY:");
console.log(body.substring(0,500));

}catch(e){

console.log("ERRO DEBUG:");
console.log(e);

}

console.log("===== FIM DEBUG =====");

}
