const generic=require("./genericDesignSkill");

const registry={

skills:{

},

get(toolId,action){

const skill=this.skills[toolId];

if(skill && typeof skill[action]==="function"){

return async(page)=>skill[action](page);

}

if(action==="createProject"){

return async(page)=>generic.createProject(page,{id:toolId});

}

return null;

},

register(toolId,skill){

this.skills[toolId]=skill;

}

};

module.exports=registry;
