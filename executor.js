const browser=require("./browser");
const BrowserManager=require("./browserManager");
const browserManager=BrowserManager(browser);

const memory=require("./memory");
const tools=require("./toolManager");
const login=require("./loginManager");
const session=require("./sessionManager");
const loop=require("./loopEngine");
const registry=require("./skillRegistry");
const openTool=require("./openTool");
const referenceSearcher=require("./referenceSearcher");
const mission=require("./missionEngine");
const decision=require("./decisionEngine");
const vision=require("./vision");
const recovery=require("./recoveryEngine");
const navigation=require("./navigationEngine");
const BrowserOrchestrator=require("./browserOrchestrator");
const browserOrchestrator=BrowserOrchestrator(browserManager);

class Executor{

async execute(plan){
const missionPlan=mission.build(plan);
memory.start(missionPlan);
const toolGroup=tools.find(missionPlan.goal);
const page=await browserOrchestrator.getPage({browser:"chrome",tool:toolGroup});


if(toolGroup.category==="design"){
const refs=await referenceSearcher.search(plan.goal);
memory.add("Referências",refs);
}

let lastError=null;

for(const tool of toolGroup.tools){

try{

memory.add("Ferramenta",tool);

console.log("[EXECUTOR] Tentando:",tool.name);await openTool.open(page,tool);

const userSession=await login.ensure(page,tool);

memory.add("Sessão",userSession);

const screen=await vision.analyze(page);
memory.add("Vision",screen);

const next=decision.decide({
needLogin:screen.screen==="login",
finished:false
});

memory.add("Decision",next);

await navigation.current(page);

const result=await loop.run(page,plan,{

login:async()=>({
done:true,
success:false,
message:"Necessário login."
}),

createProject:async()=>{

const fn=registry.get(tool.id,"createProject");

if(!fn){

return{
done:false,
result:{
success:false,
message:"Skill inexistente."
}
};

}

const r=await fn(page);

memory.add("Skill",r);

return{
done:r.success||false,
result:r
};

},

editProject:async()=>({
done:true,
result:{
message:"Editor aberto."
}
}),

analyze:async()=>({
done:true,
result:{
message:"Tela analisada."
}
})

});

if(result){

console.log("[EXECUTOR] Sucesso usando",tool.name);

return memory.finish(result);

}

}catch(e){

const recover=await recovery.recover({error:true,browserFailed:true});
memory.add("Recovery",recover);
lastError=e;

console.log("[EXECUTOR] Falhou",tool.name,e.message);

}

}

throw lastError||new Error("Nenhuma ferramenta conseguiu concluir a tarefa.");

}

}

module.exports=new Executor();
