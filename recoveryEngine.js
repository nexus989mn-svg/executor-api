class RecoveryEngine{

async recover(context={}){

const result={
success:false,
action:null,
reason:null
};

if(context.browserCrash){

result.success=true;
result.action="restartBrowser";
result.reason="browser-crash";

return result;

}

if(context.timeout){

result.success=true;
result.action="reloadPage";
result.reason="timeout";

return result;

}

if(context.network){

result.success=true;
result.action="retry";
result.reason="network-error";

return result;

}

if(context.loginExpired){

result.success=true;
result.action="restoreSession";
result.reason="login-expired";

return result;

}

if(context.popup){

result.success=true;
result.action="closePopup";
result.reason="unexpected-popup";

return result;

}

if(context.toolFailed){

result.success=true;
result.action="changeTool";
result.reason="tool-failed";

return result;

}

if(context.browserFailed){

result.success=true;
result.action="changeBrowser";
result.reason="browser-failed";

return result;

}

if(context.captcha){

result.success=false;
result.action="waitUser";
result.reason="captcha";

return result;

}

result.action="abort";
result.reason="unknown";

return result;

}

}

module.exports=new RecoveryEngine();
