// 顺序执行脚本.jsx
//根据需要替换增加即可，注意末尾逗号
function main() {
    var currentScript = new File($.fileName);
    var scriptFolder = currentScript.path;
    
    var scriptsToRun = [
        "脚本A.jsx",
        "脚本B.jsx",
        "脚本C.jsx",
        "脚本D.jsx"
    ];
    
    for (var i = 0; i < scriptsToRun.length; i++) {
        $.evalFile(new File(scriptFolder + "/" + scriptsToRun[i]));
    }
}

main();