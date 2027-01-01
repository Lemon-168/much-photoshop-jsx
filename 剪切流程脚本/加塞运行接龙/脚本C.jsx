   {
    try {
        var d = new ActionDescriptor();
        var r = new ActionReference();
        r.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("targetEnum"));
        d.putReference(stringIDToTypeID("null"), r);
        var list = new ActionList();
        list.putInteger(189);
        d.putList(stringIDToTypeID("layerID"), list);
        executeAction(stringIDToTypeID("delete"), d, DialogModes.NO);
        }
    catch (e) { if (e.number!=8007) { alert("Line: "+e.line+"\n\n"+e,"Bug!",true); throw(e); } }
    }

// 获取当前脚本的路径
var currentScriptPath = $.fileName;

// 获取脚本D的路径（假设脚本D名为"脚本D.jsx"）
var 脚本DPath = currentScriptPath.replace(/[^\/]*$/, "脚本D.jsx");

// 检查脚本D是否存在并运行
try {
    if (File(脚本DPath).exists) {
        $.evalFile(脚本DPath);
    } else {
        alert("脚本D未找到: " + 脚本DPath);
    }
} catch (e) {
    alert("运行脚本D时出错: " + e.message);
}