class DecisionEngine{

decide(context={}){

if(context.error){

return{
action:"recover",
reason:"error"
};

}

if(context.needLogin){

return{
action:"waitAuth",
reason:"authentication-required"
};

}

if(context.waitingUser){

return{
action:"waitAuth",
reason:"waiting-user"
};

}

if(context.changeBrowser){

return{
action:"changeBrowser",
reason:"browser-failed"
};

}

if(context.changeTool){

return{
action:"changeTool",
reason:"tool-failed"
};

}

if(context.retry){

return{
action:"retry",
reason:"retry"
};

}

if(context.finished){

return{
action:"finish",
reason:"mission-complete"
};

}

if(context.screen==="editor"){

return{
action:"editProject",
reason:"editor-ready"
};

}

if(context.screen==="home"){

return{
action:"createProject",
reason:"home-ready"
};

}

return{
action:"analyze",
reason:"continue-analysis"
};

}

}

module.exports=new DecisionEngine();
