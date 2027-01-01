//定义一个变量[activeLayer]，表示Photoshop当前文档的当前图层。
var activeLayer = app.activeDocument.activeLayer;

//定义一个变量[bounds]，表示当前图层的边界信息。
var bounds = activeLayer.bounds;

//使用[alert]命令，弹出警告框，显示变量[bounds]的具体内容。
alert(bounds);