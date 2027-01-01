// AddCenterGuides_ToAllLayers_Silent.jsx
#target photoshop
app.bringToFront();

// 主函数
(function() {
    if (documents.length === 0) return;

    var doc = activeDocument;
    var layers = [];

    // 收集所有普通图层（递归遍历组内图层）
    collectArtLayers(doc, layers);

    if (layers.length === 0) return;

    for (var i = 0; i < layers.length; i++) {
        addCenterGuidesToLayer(doc, layers[i]);
    }
})();

// 递归收集所有普通图层（跳过背景层和图层组）
function collectArtLayers(container, result) {
    for (var i = 0; i < container.layers.length; i++) {
        var layer = container.layers[i];

        // 跳过图层组（LayerSet），递归进入
        if (layer.typename === "LayerSet") {
            collectArtLayers(layer, result);
            continue;
        }

        // 跳过背景层
        if (layer.isBackgroundLayer) continue;

        // 只处理普通图层（ArtLayer）
        if (layer.typename === "ArtLayer") {
            result.push(layer);
        }
    }
}

// 为单个图层添加中心参考线
function addCenterGuidesToLayer(doc, layer) {
    try {
        var bounds = layer.bounds;
        var x1 = bounds[0].value;
        var y1 = bounds[1].value;
        var x2 = bounds[2].value;
        var y2 = bounds[3].value;

        var w = x2 - x1;
        var h = y2 - y1;

        // 跳过无内容图层（如全透明）
        if (w <= 0 || h <= 0) return;

        var cx = x1 + w / 2;
        var cy = y1 + h / 2;

        // 清除旧的同位置参考线
        removeExistingGuide(doc, Direction.VERTICAL,   cx);
        removeExistingGuide(doc, Direction.HORIZONTAL, cy);

        // 添加新参考线
        doc.guides.add(Direction.VERTICAL,   cx);
        doc.guides.add(Direction.HORIZONTAL, cy);

    } catch (e) {
        // 静默忽略错误（如锁定图层、智能对象无 bounds 等）
    }
}

// 精确移除指定位置的参考线（避免重复）
function removeExistingGuide(doc, direction, position) {
    for (var i = doc.guides.length - 1; i >= 0; i--) {
        var guide = doc.guides[i];
        if (guide.direction === direction &&
            Math.abs(guide.coordinate.value - position) < 0.1) {
            try { doc.guides.remove(guide); } catch(e) {}
            break; // 每个方向只可能有一条
        }
    }
}