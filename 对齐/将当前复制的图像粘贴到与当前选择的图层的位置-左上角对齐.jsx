#target photoshop
app.bringToFront();

if (app.documents.length === 0) {
    alert("请先打开一个PSD文档。");
} else {
    var doc = app.activeDocument;

    try {
        // 当前选中的图层
        var activeLayer = doc.activeLayer;

        // 选中图层的边界
        var bounds = activeLayer.bounds;
        var layerLeft = bounds[0].as("px");
        var layerTop  = bounds[1].as("px");

        // 粘贴剪贴板图像
        app.activeDocument.paste();
        var pastedLayer = doc.activeLayer;

        // 获取新粘贴层的边界
        var pb = pastedLayer.bounds;
        var pasteLeft = pb[0].as("px");
        var pasteTop  = pb[1].as("px");

        // 移动图层，使左上角对齐
        pastedLayer.translate(layerLeft - pasteLeft, layerTop - pasteTop);

        alert("粘贴完成，已与当前图层左上角对齐。");

    } catch (e) {
        alert("粘贴失败，请确认剪贴板中有图像。\n错误信息: " + e.message);
    }
}
