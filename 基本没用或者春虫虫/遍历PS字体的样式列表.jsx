#target illustrator

var doc = app.activeDocument; // 获取当前活动的文档
var fonts = doc.fonts; // 获取文档中的字体列表
var message = "";

// 遍历字体列表
for (var i = 0; i < fonts.length; i++) { // 注意这里应该是 i < fonts.length 而不是 fonts.length
    message += (i + 1) + " - " + fonts[i].name + "\r\n";
}

alert(message); // 显示消息框