const profiles=require("./designProfiles");
const vision=require("./vision");
const smart=require("./smartSkills");

class GenericDesignSkill{

async createProject(page,tool){

const profile=profiles[tool.id];

if(!profile){

return{
success:false,
message:"Perfil da ferramenta não encontrado."
};

}

await page.waitForLoadState("domcontentloaded");
await page.waitForTimeout(3000);

let state;

try{
state=await vision.analyze(page);
}catch(e){
return{
success:false,
message:e.message
};
}

if(state.screen==="login"){

return{
success:false,
needLogin:true,
message:"Login necessário."
};

}

if(state.screen==="editor"){

return{
success:true,
screen:"editor",
message:"Editor aberto."
};

}

for(const selector of profile.create){

try{

if(await smart.safeClick(page,selector)){

await page.waitForLoadState("domcontentloaded");
await page.waitForTimeout(3000);

const newState=await vision.analyze(page);

if(newState.screen==="editor"){

return{
success:true,
screen:"editor",
message:"Editor aberto."
};

}

}

}catch(e){}

}

return{

success:false,
screen:state.screen,
message:"Não foi possível abrir o editor."

};

}

}

module.exports=new GenericDesignSkill();
