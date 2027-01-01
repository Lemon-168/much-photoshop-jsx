// [confirm]命令会弹出一个包含[是/否]的确认框，由用户决定是否执行某一个操作。
// 选择的结果[是/否]将保存在[answer]变量里。
var answer = confirm("您需要随机设置前景色和背景色吗？");

// 判断用户的选择，如果用户选择[是]，则执行接下来的动作。
if(answer) 
{
    app.foregroundColor.rgb.red   = Math.random() * 255;
    app.foregroundColor.rgb.green = Math.random() * 255;
    app.foregroundColor.rgb.blue  = Math.random() * 255;
    app.backgroundColor.rgb.red   = Math.random() * 255;
    app.backgroundColor.rgb.green = Math.random() * 255;
    app.backgroundColor.rgb.blue  = Math.random() * 255;
}