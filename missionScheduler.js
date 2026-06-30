class MissionScheduler{

sort(queue){

return queue.sort((a,b)=>{

const pa=a.priority??5;
const pb=b.priority??5;

if(pa!==pb){
return pa-pb;
}

return new Date(a.createdAt)-new Date(b.createdAt);

});

}

next(queue){

this.sort(queue);

return queue.shift();

}

}

module.exports=new MissionScheduler();
