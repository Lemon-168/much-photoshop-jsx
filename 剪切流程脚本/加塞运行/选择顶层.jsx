// 获取当前文档的图层数量
function getLayerCount() {
    var ref = new ActionReference();
    ref.putProperty(stringIDToTypeID("property"), stringIDToTypeID("numberOfLayers"));
    ref.putEnumerated(stringIDToTypeID("document"), stringIDToTypeID("ordinal"), stringIDToTypeID("targetEnum"));
    return executeActionGet(ref).getInteger(stringIDToTypeID("numberOfLayers"));
}

// 选择最顶层图层
function selectTopLayer() {
    try {
        // 获取图层总数
        var layerCount = getLayerCount();
        if (layerCount < 1) {
            alert("文档中没有图层");
            return;
        }

        // 选择索引最高的图层（最顶层）
        var d = new ActionDescriptor();
        var r = new ActionReference();
        r.putIndex(stringIDToTypeID("layer"), layerCount); // 索引 layerCount 对应最顶层
        d.putReference(stringIDToTypeID("null"), r);
        d.putBoolean(stringIDToTypeID("makeVisible"), false);
        executeAction(stringIDToTypeID("select"), d, DialogModes.NO);
    } catch (e) {
        if (e.number != 8007) {
            alert("Line: " + e.line + "\n\n" + e, "Bug!", true);
            throw(e);
        }
    }
}

// 主函数
function main() {
    try {
        // 检查是否有打开的文档
        if (app.documents.length > 0) {
            selectTopLayer();
        } else {
            alert("没有打开的文档，请先打开一个PSD文件");
        }
    } catch (e) {
        alert("错误: " + e);
    }
}

// 执行主函数
main();