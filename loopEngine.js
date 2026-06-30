const vision=require("./vision");
const decision=require("./decisionEngine");

class LoopEngine{

async run(page,mission,handlers={}){

let cycles=0;
const maxCycles=300;

while(cycles<maxCycles){

cycles++;

const state=await vision.analyze(page);

const next=decision.decide({screen:state.screen,needLogin:state.screen==="login",finished:false});

if(next.action==="waitAuth"){

console.log("[LOOP] Aguardando autenticação...");

const timeout=300000;
const started=Date.now();

while(Date.now()-started<timeout){

await page.waitForTimeout(3000);

const current=await vision.analyze(page);

if(
current.screen==="editor"||
current.screen==="home"
){

console.log("[LOOP] Autenticação concluída.");

break;

}

}

continue;

}

if(!handlers[next.action]){

return{
success:false,
cycles,
error:"Ação não implementada: "+next.action
};

}

const result=await handlers[next.action](state,next);

if(result&&result.done){

return{
success:true,
cycles,
result
};

}

}

return{
success:false,
cycles:maxCycles,
error:"Limite de ciclos atingido."
};

}

}

module.exports=new LoopEngine();
