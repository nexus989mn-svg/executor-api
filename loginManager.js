const vision=require("./vision");

class LoginManager{

constructor(){

this.sessions=new Map();

}

isLogged(tool){

return this.sessions.get(tool.id)===true;

}

setLogged(tool){

this.sessions.set(tool.id,true);

}

setLoggedOut(tool){

this.sessions.delete(tool.id);

}

async ensure(page,tool){

if(this.isLogged(tool)){

return{
logged:true,
action:"reuse-session"
};

}

const screen=await vision.analyze(page);

if(screen.screen==="editor"){

this.setLogged(tool);

return{
logged:true,
action:"editor-detected",
screen
};

}

if(screen.screen==="login"){

return{
logged:false,
action:"login-required",
screen
};

}

if(screen.screen==="captcha"){

return{
logged:false,
action:"captcha",
screen
};

}

return{
logged:false,
action:"unknown",
screen
};

}

}

module.exports=new LoginManager();
