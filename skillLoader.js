const fs=require("fs");
const path=require("path");

class SkillLoader{

load(){

const skills={};

const dir=path.join(__dirname,"skills");

if(!fs.existsSync(dir))
return skills;

for(const folder of fs.readdirSync(dir)){

const index=path.join(dir,folder,"index.js");

if(fs.existsSync(index)){

skills[folder]=require(index);

}

}

return skills;

}

}

module.exports=new SkillLoader();
