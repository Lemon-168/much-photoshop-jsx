// 顺序执行脚本.jsx
//消除了大段m-a-i-n的影响造成的失效
//脚本A就是原封不动的 拆图层脚本
//脚本B是你说的要加的功能
function main() {
    var scriptFolder = new File($.fileName).path;
    
    function runScript(scriptName) {
        var scriptFile = new File(scriptFolder + "/" + scriptName);
        if (scriptFile.exists) {
            try {
                $.writeln("开始执行: " + scriptName);
                $.evalFile(scriptFile);
                $.writeln("完成执行: " + scriptName);
                return true;
            } catch (e) {
                $.writeln("执行出错: " + scriptName + " - " + e.toString());
                return false;
            }
        } else {
            $.writeln("找不到脚本: " + scriptName);
            return false;
        }
    }
    
    // 执行脚本A
    if (runScript("脚本A.jsx")) {
        // 强制刷新并等待
        app.refresh();
        
        // 等待0.5秒，确保刷新，若不运行脚本B，你需要把时间调长点
        var waitTime = 500; // 0.5秒
        var start = new Date().getTime();
        while (new Date().getTime() - start < waitTime) {
        }
        
        runScript("脚本B.jsx");
    }
    
  //   alert("脚本执行流程结束");
}

main();