const designTools=require("./designTools");

class ToolManager{

constructor(){

this.video=[
{
id:"capcut",
name:"CapCut",
url:"https://www.capcut.com/"
},
{
id:"runway",
name:"Runway",
url:"https://app.runwayml.com/"
},
{
id:"kling",
name:"Kling",
url:"https://app.klingai.com/"
},
{
id:"hailuo",
name:"Hailuo",
url:"https://hailuoai.video/"
}
];

}

classify(goal=""){

goal=goal.toLowerCase();

if(
goal.includes("arte")||
goal.includes("logo")||
goal.includes("banner")||
goal.includes("post")||
goal.includes("flyer")||
goal.includes("cardápio")||
goal.includes("cardapio")
)
return "design";

if(
goal.includes("video")||
goal.includes("vídeo")||
goal.includes("reels")||
goal.includes("short")
)
return "video";

if(
goal.includes("site")||
goal.includes("dashboard")||
goal.includes("app")
)
return "ui";

return "design";

}

find(goal){

const category=this.classify(goal);

if(category==="design"){
return{
category,
tools:designTools
};
}

if(category==="video"){
return{
category,
tools:this.video
};
}

return{
category,
tools:designTools
};

}

}

module.exports=new ToolManager();
