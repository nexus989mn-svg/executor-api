class Recovery{

async recover(page,error){

const msg=(error?.message||"").toLowerCase();

if(msg.includes("timeout")){

await page.reload({
waitUntil:"domcontentloaded"
});

return{
success:true,
strategy:"reload"
};

}

if(msg.includes("selector")){

return{
success:true,
strategy:"skip"
};

}

return{
success:false,
strategy:"abort"
};

}

}

module.exports=new Recovery();
