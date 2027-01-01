#target photoshop

createLayerNameText();
alert("完成");

function getLayerNameString(layObj, layerLevel) {
    var space = "";
    for (var l = 0; l < layerLevel; ++l) {
        space = space + " ";
    }
    return space + layObj.name;
}

// 递归获取所有图层名称
function getAllLayerNames(targetArray, layObj, layerLevel) {
    var layers = layObj.layers;
    var len = layers.length;
    for (var i = 0; i < len; ++i) {
        var curlayer = layers[i];
        switch (curlayer.typename) {
            case "ArtLayer":
                targetArray[targetArray.length] = getLayerNameString(curlayer, layerLevel);
                break;
            case "LayerSet":
                targetArray[targetArray.length] = getLayerNameString(curlayer, layerLevel);
                getAllLayerNames(targetArray, curlayer, layerLevel + 1);
                break;
            default:
                break;
        }
    }
}

// 创建并保存图层名称文本文件
function createLayerNameText() {
    var layers = [];
    var layerlevel = 0;
    getAllLayerNames(layers, activeDocument, layerlevel);

    // 获取脚本所在的路径
    var scriptPath = File($.fileName).path;

    // 使用文档名称作为文件名
    var docName = activeDocument.name.replace(/\.[^\.]+$/, ""); // 去掉扩展名
    var fileName = docName + "_图层名称.txt";

    // 创建文件对象
    var fobj = new File(scriptPath + "/" + fileName);

    if (fobj) {
        fobj.open("w");
        fobj.encoding = "utf-8";
        for (var i = 0; i < layers.length; ++i) {
            fobj.writeln(layers[i]);
        }
        fobj.close();
    }
}