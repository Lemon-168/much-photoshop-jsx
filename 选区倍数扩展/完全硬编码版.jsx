#target photoshop

    // 检查选区有无
    if (app.activeDocument.selection && !app.activeDocument.selection.isEmpty) {
    // 获取当前选区的边界
    var bounds = app.activeDocument.selection.bounds;
    var left = bounds[0].value;
    var top = bounds[1].value;
    var right = bounds[2].value;
    var bottom = bounds[3].value;

    // 计算当前选区的宽度和高度
    var width = right - left;
    var height = bottom - top;

    // 硬编码扩大倍数（例如，3代表扩大3倍，0.25表示缩小至四分之一）
    var expansionFactor = 3;

    // 计算新的宽度和高度
    var newWidth = width * expansionFactor;
    var newHeight = height * expansionFactor;

    // 计算新的边界（以中心为基准，这里是可以改的，下面有）
        //右下角
        var centerX = right
        var centerY = bottom
        var newLeft = centerX - newWidth;
        var newTop = centerY - newHeight;
        var newRight = centerX
        var newBottom = centerY

    // 创建新的选区边界对象
    var newSelectionBounds = [
        [newLeft, newTop],
        [newRight, newTop],
        [newRight, newBottom],
        [newLeft, newBottom]
    ];

    // 取消当前选区
    app.activeDocument.selection.deselect();

    // 创建新的选区
    app.activeDocument.selection.select(newSelectionBounds);
} 