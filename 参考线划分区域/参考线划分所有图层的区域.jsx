// AddGuidesAroundAllLayers.jsx
#target photoshop
app.bringToFront();

if (app.documents.length > 0) {
    var doc = app.activeDocument;

    // 临时关闭对话框（确保静默运行）
    var startDisplayDialogs = app.displayDialogs;
    app.displayDialogs = DialogModes.NO;

    try {
        // 遍历所有图层（从上到下）
        for (var i = 0; i < doc.layers.length; i++) {
            var layer = doc.layers[i];

            // 跳过隐藏图层
            if (!layer.visible) continue;

            // 支持的图层类型：普通、背景、智能对象、形状
            if (layer.kind == LayerKind.NORMAL ||
                layer.kind == LayerKind.SMARTOBJECT ||
                layer.kind == LayerKind.SHAPE ||
                layer.isBackgroundLayer) {

                try {
                    var bounds = layer.bounds; // [left, top, right, bottom]

                    var left   = bounds[0].value;
                    var top    = bounds[1].value;
                    var right  = bounds[2].value;
                    var bottom = bounds[3].value;

                    // 排除空边界（如全透明图层）
                    if (left < right && top < bottom) {
                        // 添加四条参考线
                        doc.guides.add(Direction.VERTICAL,   left);
                        doc.guides.add(Direction.VERTICAL,   right);
                        doc.guides.add(Direction.HORIZONTAL, top);
                        doc.guides.add(Direction.HORIZONTAL, bottom);
                    }
                } catch (e) {
                    // 静默跳过无法获取边界的图层
                }
            }
        }
    } catch (e) {
        // 整体静默
    } finally {
        // 恢复对话框设置
        app.displayDialogs = startDisplayDialogs;
    }
}