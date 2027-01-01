#target photoshop
app.bringToFront();

if (app.documents.length === 0) {
    alert("请先打开一个PSD文档。");
} else {
    var doc = app.activeDocument;

    try {
        // 记录当前图层
        var activeLayer = doc.activeLayer;

        // 复制当前图层位置数据
        var bounds = activeLayer.bounds;
        var layerCenterX = (bounds[0].as("px") + bounds[2].as("px")) / 2;
        var layerCenterY = (bounds[1].as("px") + bounds[3].as("px")) / 2;

        // 粘贴剪贴板图像
        app.activeDocument.paste();
        var pastedLayer = doc.activeLayer;

        // 获取粘贴图层的尺寸
        var pb = pastedLayer.bounds;
        var pasteCenterX = (pb[0].as("px") + pb[2].as("px")) / 2;
        var pasteCenterY = (pb[1].as("px") + pb[3].as("px")) / 2;

        // 移动粘贴层，使其中心与原图层中心对齐
        pastedLayer.translate(layerCenterX - pasteCenterX, layerCenterY - pasteCenterY);

        alert("粘贴完成，已对齐到当前图层中心。");

    } catch (e) {
        alert("粘贴失败，请确认剪贴板中有图像。\n错误信息: " + e.message);
    }
}
