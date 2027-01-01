// AddGuidesAroundActiveLayer.jsx
#target photoshop
app.bringToFront();

if (app.documents.length > 0) {
    var doc = app.activeDocument;
    var layer = doc.activeLayer;

    // 确保当前图层是可获取边界的那种类型（像素图层、形状图层、智能对象等）
    if (layer.kind == LayerKind.NORMAL || 
        layer.kind == LayerKind.SMARTOBJECT || 
        layer.kind == LayerKind.SHAPE || 
        layer.isBackgroundLayer) {

        try {
            // 获取图层边界（相对于画布）
            var bounds = layer.bounds; // [left, top, right, bottom]

            var left   = bounds[0].value;  // X
            var top    = bounds[1].value;  // Y
            var right  = bounds[2].value;  // X + W
            var bottom = bounds[3].value;  // Y + H

            // 检查边界是否有效（避免隐藏图层或空边界）
            if (left < right && top < bottom) {
                // 添加垂直参考线：左、右
                doc.guides.add(Direction.VERTICAL, left);
                doc.guides.add(Direction.VERTICAL, right);

                // 添加水平参考线：上、下
                doc.guides.add(Direction.HORIZONTAL, top);
                doc.guides.add(Direction.HORIZONTAL, bottom);

                // 成功后不显示任何提示
            }
        } catch (e) {
            // 静默处理错误（如图层无像素、被锁定等）
        }
    }
}