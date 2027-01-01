//定义一个变量[document]，用来表示Photoshop的当前文档。
var document = app.activeDocument;

//调用[document]对象的[flatten]方法，合并文档的所有图层。
document.flatten();