// 选择脚本文件
var scriptFile = File.openDialog("请选择一个要运行的脚本文件", "*.jsx", false);

if (scriptFile != null) {
    // 询问用户要运行脚本的次数
    var runTimes = parseInt(prompt("请输入要运行脚本的次数", "1"));

    if (!isNaN(runTimes) && runTimes > 0) {
        for (var i = 0; i < runTimes; i++) {
            // 运行选定的脚本
            $.evalFile(scriptFile);
        }
    } else {
        alert("请输入有效的数字！");
    }
} else {
    alert("未选择脚本文件！");
}