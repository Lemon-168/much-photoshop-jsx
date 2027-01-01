// 义一个变量[recntFiles]，表示Photoshop最近打开的文件。
var recentFiels  = app.recentFiles;
// 定义一个变量[message]，用来在之后的代码中，存储所有曾经打开的文件的名称。
var message = "";

// 添加一个循环语句，用来遍历文件列表，用来把所有文件的名称添加到[message]变量。
for(var i=0; i<recentFiels.length; i++)
{
    message += (i+1) + ":" + recentFiels[i].name + "\r\n";
};

// 调用[alert]命令，将[message]存储的信息显示出来。点击[文件]菜单，保存当前文件。
alert(message);