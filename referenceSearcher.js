const browser=require("./browser");

class ReferenceSearcher{

async search(keyword){

const page=browser.getPage();

const sources=[

{
name:"Pinterest",
url:`https://br.pinterest.com/search/pins/?q=${encodeURIComponent(keyword)}`
},

{
name:"Behance",
url:`https://www.behance.net/search/projects?search=${encodeURIComponent(keyword)}`
},

{
name:"Dribbble",
url:`https://dribbble.com/search/${encodeURIComponent(keyword)}`
},

{
name:"Google",
url:`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(keyword+" design")}`
}

];

const results=[];

for(const source of sources){

try{

await page.goto(source.url,{
waitUntil:"domcontentloaded",
timeout:30000
});

await page.waitForTimeout(5000);

results.push({
success:true,
name:source.name,
url:source.url
});

}catch(e){

results.push({
success:false,
name:source.name,
error:e.message
});

}

}

return results;

}

}

module.exports=new ReferenceSearcher();
