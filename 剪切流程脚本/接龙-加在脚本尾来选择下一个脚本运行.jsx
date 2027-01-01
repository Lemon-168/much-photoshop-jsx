// 获取当前脚本的路径
var currentScriptPath = $.fileName;

// 获取脚本C的路径（假设你下一个要运行的脚本名为"脚本C.jsx"）
var 脚本CPath = currentScriptPath.replace(/[^\/]*$/, "脚本C.jsx");

// 检查脚本C是否存在并运行
try {
    if (File(脚本CPath).exists) {
        $.evalFile(脚本CPath);
    } else {
        alert("脚本C未找到: " + 脚本CPath);
    }
} catch (e) {
    alert("运行脚本C时出错: " + e.message);
}