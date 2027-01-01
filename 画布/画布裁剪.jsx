// Photoshop脚本：将当前画布的宽度和高度各自增加0.5厘米
// 作者：你的名字

// 确保有一个文档打开
if (app.documents.length > 0) {
    var doc = app.activeDocument;

    // 定义增加的尺寸（0.5厘米）
    var increaseWidth = 0.5; // 宽度增加0.5厘米
    var increaseHeight = 0.5; // 高度增加0.5厘米

    // 将厘米转换为像素（假设分辨率为72像素/英寸）
    var cmToPixels = function (cm) {
        return (cm / 2.54) * 72; // 1英寸 = 2.54厘米
    };

    // 计算增加的像素值
    var increaseWidthPixels = cmToPixels(increaseWidth);
    var increaseHeightPixels = cmToPixels(increaseHeight);

    // 获取当前画布尺寸
    var currentWidth = doc.width;
    var currentHeight = doc.height;

    // 计算新的画布尺寸
    var newWidth = currentWidth + increaseWidthPixels;
    var newHeight = currentHeight + increaseHeightPixels;

    // 调整画布大小
    doc.resizeCanvas(newWidth, newHeight, AnchorPosition.MIDDLECENTER);

    alert("画布大小已调整：宽度和高度各增加0.5厘米。");
} else {
    alert("请先打开一个文档。");
}