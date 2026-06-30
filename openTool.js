console.log("OPENTOOL CARREGADO");
const debugButtons=require("./debugButtons");

class OpenTool{

async open(page,tool){

switch(tool.id){

case "canva":

await page.goto("https://www.canva.com/",{
waitUntil:"domcontentloaded",
timeout:60000
});

await page.waitForTimeout(5000);

await debugButtons(page);

break;

case "adobe":

await page.goto("https://new.express.adobe.com/",{
waitUntil:"domcontentloaded",
timeout:60000
});

break;

case "figma":

await page.goto("https://www.figma.com/",{
waitUntil:"domcontentloaded",
timeout:60000
});

break;

case "capcut":

await page.goto("https://www.capcut.com/",{
waitUntil:"domcontentloaded",
timeout:60000
});

break;

case "runway":

await page.goto("https://app.runwayml.com/",{
waitUntil:"domcontentloaded",
timeout:60000
});

break;

case "kling":

await page.goto("https://app.klingai.com/",{
waitUntil:"domcontentloaded",
timeout:60000
});

break;

case "hailuo":

await page.goto("https://hailuoai.video/",{
waitUntil:"domcontentloaded",
timeout:60000
});

break;

default:

throw new Error("Ferramenta não cadastrada: "+tool.id);

}

return true;

}

}

module.exports=new OpenTool();
