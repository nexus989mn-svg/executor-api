class MissionEngine{

build(plan={}){

const mission={
agent:plan.agent||"unknown",
goal:plan.goal||"",
createdAt:new Date().toISOString(),
status:"planned",
steps:[]
};

const goal=(plan.goal||"").toLowerCase();

if(
goal.includes("arte")||
goal.includes("design")||
goal.includes("banner")||
goal.includes("logo")||
goal.includes("catálogo")||
goal.includes("catalogo")||
goal.includes("post")
){

mission.steps=[
{id:1,action:"research",title:"Pesquisar referências"},
{id:2,action:"chooseTool",title:"Escolher ferramenta"},
{id:3,action:"login",title:"Autenticar"},
{id:4,action:"create",title:"Criar projeto"},
{id:5,action:"review",title:"Revisar"},
{id:6,action:"export",title:"Exportar"}
];

}

else if(

goal.includes("lead")||
goal.includes("empresa")||
goal.includes("cliente")||
goal.includes("divulgação")||
goal.includes("divulgacao")||
goal.includes("campanha")||
goal.includes("marketing")

){

mission.steps=[
{id:1,action:"search",title:"Pesquisar"},
{id:2,action:"navigate",title:"Navegar"},
{id:3,action:"collect",title:"Coletar informações"},
{id:4,action:"login",title:"Autenticar"},
{id:5,action:"contact",title:"Realizar abordagem"},
{id:6,action:"register",title:"Registrar resultado"}
];

}

else if(

goal.includes("workana")||
goal.includes("fiverr")||
goal.includes("upwork")||
goal.includes("99freelas")||
goal.includes("freelancer")||
goal.includes("proposta")||
goal.includes("portfólio")||
goal.includes("portfolio")

){

mission.steps=[
{id:1,action:"login",title:"Autenticar"},
{id:2,action:"navigate",title:"Abrir plataforma"},
{id:3,action:"update",title:"Atualizar informações"},
{id:4,action:"upload",title:"Enviar arquivos"},
{id:5,action:"submit",title:"Executar ação"},
{id:6,action:"register",title:"Registrar resultado"}
];

}

else{

mission.steps=[
{id:1,action:"analyze",title:"Analisar missão"},
{id:2,action:"execute",title:"Executar"},
{id:3,action:"finish",title:"Finalizar"}
];

}

return mission;

}

}

module.exports=new MissionEngine();
