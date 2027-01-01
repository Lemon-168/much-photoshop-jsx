// AddCenterGuides_Silent.jsx
#target photoshop
app.bringToFront();

if (documents.length == 0 || activeDocument.activeLayer == null) {
    // 静默退出：无文档或未选图层
} else if (!activeDocument.activeLayer.isBackgroundLayer) {
    main();
}

function main() {
    var doc = activeDocument;
    var layer = doc.activeLayer;

    try {
        var bounds = layer.bounds;
        var x1 = bounds[0].value;
        var y1 = bounds[1].value;
        var x2 = bounds[2].value;
        var y2 = bounds[3].value;

        var width  = x2 - x1;
        var height = y2 - y1;

        if (width <= 0 || height <= 0) return; // 无内容，静默跳过

        var centerX = x1 + width  / 2;
        var centerY = y1 + height / 2;

        // 清除旧的同位置参考线
        clearCenterGuides(doc, centerX, centerY);

        // 添加参考线（静默）
        doc.guides.add(Direction.VERTICAL,   centerX);
        doc.guides.add(Direction.HORIZONTAL, centerY);

    } catch (e) {
        // 静默处理错误（可选：写入日志文件）
        // $.writeln("AddCenterGuides Error: " + e);
    }
}

function clearCenterGuides(doc, cx, cy) {
    for (var i = doc.guides.length - 1; i >= 0; i--) {
        var g = doc.guides[i];
        if ((g.direction == Direction.VERTICAL && Math.abs(g.coordinate.value - cx) < 0.1) ||
            (g.direction == Direction.HORIZONTAL && Math.abs(g.coordinate.value - cy) < 0.1)) {
            try { doc.guides.remove(g); } catch(e) {}
        }
    }
}