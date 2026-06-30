const skills=require("./skills");

class SmartSkills{

async safeClick(page,selector){

if(await skills.exists(page,selector)){
await skills.click(page,selector);
return true;
}

return false;

}

async safeType(page,selector,text){

if(await skills.exists(page,selector)){
await skills.type(page,selector,text);
return true;
}

return false;

}

async waitAndClick(page,selector){

await skills.wait(page,selector);
await skills.click(page,selector);

}

async waitAndType(page,selector,text){

await skills.wait(page,selector);
await skills.type(page,selector,text);

}

}

module.exports=new SmartSkills();
