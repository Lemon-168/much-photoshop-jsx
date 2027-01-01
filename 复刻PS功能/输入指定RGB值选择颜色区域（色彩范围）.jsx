#target photoshop

(function colorRangeFromRGB() {
    try {
        // 弹出窗口询问用户输入 RGB 值
        var rgbInput = prompt("请输入颜色的 RGB 值（格式：R,G,B，例如：255,0,0）：", "255,0,0");
        if (rgbInput == null) return; // 如果用户取消输入，直接退出

        // 解析 RGB 值
        var rgbValues = rgbInput.split(",");
        if (rgbValues.length !== 3) {
            alert("请输入有效的 RGB 值，格式为 R,G,B！");
            return;
        }

        var r = parseFloat(rgbValues[0]);
        var g = parseFloat(rgbValues[1]);
        var b = parseFloat(rgbValues[2]);

        if (isNaN(r) || isNaN(g) || isNaN(b) || r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) {
            alert("RGB 值必须在 0 到 255 之间！");
            return;
        }

        // 将 RGB 转换为 Lab
        var labColor = rgbToLab(r, g, b);

        // 设置色彩范围参数
        var d = new ActionDescriptor();
        d.putInteger(stringIDToTypeID("fuzziness"), 40); // 容差

        // 设置最小 Lab 值
        var d1 = new ActionDescriptor();
        d1.putDouble(stringIDToTypeID("luminance"), labColor.l);
        d1.putDouble(stringIDToTypeID("a"), labColor.a);
        d1.putDouble(stringIDToTypeID("b"), labColor.b);
        d.putObject(stringIDToTypeID("minimum"), stringIDToTypeID("labColor"), d1);

        // 设置最大 Lab 值
        var d2 = new ActionDescriptor();
        d2.putDouble(stringIDToTypeID("luminance"), labColor.l);
        d2.putDouble(stringIDToTypeID("a"), labColor.a);
        d2.putDouble(stringIDToTypeID("b"), labColor.b);
        d.putObject(stringIDToTypeID("maximum"), stringIDToTypeID("labColor"), d2);

        d.putInteger(stringIDToTypeID("colorModel"), 0); // 0 表示 Lab 颜色模型
        executeAction(stringIDToTypeID("colorRange"), d, DialogModes.NO); // 执行色彩范围选择
    } catch (e) {
        if (e.number != 8007) { // 忽略用户取消操作的错误
            alert("Line: " + e.line + "\n\n" + e, "Bug!", true);
            throw e;
        }
    }
})();

// RGB 转 Lab 函数
function rgbToLab(r, g, b) {
    // 先将 RGB 转换为 XYZ
    r = r / 255;
    g = g / 255;
    b = b / 255;

    r = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92;
    g = g > 0.04045 ? Math.pow((g + 0.055) / 1.055, 2.4) : g / 12.92;
    b = b > 0.04045 ? Math.pow((b + 0.055) / 1.055, 2.4) : b / 12.92;

    var x = r * 0.4124564 + g * 0.3575761 + b * 0.1804375;
    var y = r * 0.2126729 + g * 0.7151522 + b * 0.0721750;
    var z = r * 0.0193339 + g * 0.1191920 + b * 0.9503041;

    // 再将 XYZ 转换为 Lab
    x = x / 0.95047;
    z = z / 1.08883;

    x = x > 0.008856 ? Math.pow(x, 1 / 3) : 7.787 * x + 16 / 116;
    y = y > 0.008856 ? Math.pow(y, 1 / 3) : 7.787 * y + 16 / 116;
    z = z > 0.008856 ? Math.pow(z, 1 / 3) : 7.787 * z + 16 / 116;

    var l = 116 * y - 16;
    var a = 500 * (x - y);
    var bLab = 200 * (y - z);

    return { l: l, a: a, b: bLab };
}