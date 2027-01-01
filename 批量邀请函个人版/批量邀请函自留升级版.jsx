#target photoshop

function main() {
    var doc = app.activeDocument;

    // 不得已的硬编码
    var names = [
        "Aloys",
        "馒头",
        "stlshika",
        "棕色小猫",
        "彼得",
        "轻描",
        "鼠汉",
        "老高头",
        "橙子",
    ];

    // 获取 Photoshop 中所有可用的字体
    var fonts = app.fonts;
    var fontList = [];
    for (var i = 0; i < fonts.length; i++) {
        fontList.push(fonts[i].name);
    }

    // 弹出对话框，获取用户输入
    var win = new Window("dialog", "邀请函批量-文本参数-TWELF");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    // 字体名称
    var fontGroup = win.add("group");
    fontGroup.add("statictext", undefined, "字体名称:");
    var fontDropdown = fontGroup.add("dropdownlist", undefined, fontList);
    fontDropdown.selection = 0; // 默认选择第一个字体

    // 字体大小
    var sizeGroup = win.add("group");
    sizeGroup.add("statictext", undefined, "字体大小:");
    var sizeInput = sizeGroup.add("edittext", undefined, "108");

    // 文本颜色
    var colorGroup = win.add("group");
    colorGroup.add("statictext", undefined, "文本颜色:");
    var colorBtn = colorGroup.add("button", undefined, "选择颜色");

    // 文本位置
    var posGroup = win.add("group");
    posGroup.add("statictext", undefined, "文本位置 (X,Y):");
    var xInput = posGroup.add("edittext", undefined, "68");
    posGroup.add("statictext", undefined, ",");
    var yInput = posGroup.add("edittext", undefined, "923");

    // 粗体和斜体选项
    var styleGroup = win.add("group");
    styleGroup.add("statictext", undefined, "文本样式:");
    var boldCheckbox = styleGroup.add("checkbox", undefined, "粗体");
    var italicCheckbox = styleGroup.add("checkbox", undefined, "斜体");

    // 导出路径
    var exportGroup = win.add("group");
    exportGroup.add("statictext", undefined, "导出路径:");
    var exportInput = exportGroup.add("edittext", undefined, Folder.desktop.absoluteURI + "/Images");
    var exportBtn = exportGroup.add("button", undefined, "浏览...");

    // 按钮
    var btnGroup = win.add("group");
    var cancelBtn = btnGroup.add("button", undefined, "取消");
    var okBtn = btnGroup.add("button", undefined, "确定");

    // 事件处理
    exportBtn.onClick = function () {
        var folder = Folder.selectDialog("选择导出目录");
        if (folder) exportInput.text = folder.absoluteURI;
    };

    // 颜色选择器
    var selectedColor = new SolidColor();
    selectedColor.rgb.red = 26;
    selectedColor.rgb.green = 26;
    selectedColor.rgb.blue = 26;

    colorBtn.onClick = function () {
        // 调用 Photoshop 内置的颜色选择器
        app.showColorPicker();
        var newColor = app.foregroundColor;

        // 将选择的颜色保存到 selectedColor
        selectedColor.rgb.red = newColor.rgb.red;
        selectedColor.rgb.green = newColor.rgb.green;
        selectedColor.rgb.blue = newColor.rgb.blue;

        // 更新按钮背景颜色以显示选择的颜色
        colorBtn.graphics.backgroundColor = colorBtn.graphics.newBrush(
            colorBtn.graphics.BrushType.SOLID_COLOR,
            [newColor.rgb.red / 255, newColor.rgb.green / 255, newColor.rgb.blue / 255, 1]
        );
    };

    okBtn.onClick = function () {
        // 获取用户输入
        var fontName = fontDropdown.selection.text; // 从下拉列表获取字体名称
        var fontSize = parseInt(sizeInput.text);
        var xPos = parseInt(xInput.text);
        var yPos = parseInt(yInput.text);
        var exportPath = exportInput.text;
        var isBold = boldCheckbox.value; // 是否粗体
        var isItalic = italicCheckbox.value; // 是否斜体

        // 检查导出路径是否存在，如果不存在则创建
        var exportFolder = new Folder(exportPath);
        if (!exportFolder.exists) {
            exportFolder.create();
        }

        // 设置导出参数
        var exportOptions = new ExportOptionsSaveForWeb();
        exportOptions.format = SaveDocumentType.PNG;
        exportOptions.PNG8 = false;
        exportOptions.transparency = true;

        // 循环创建文本图层
        for (var i = 0; i < names.length; i++) {
            // 创建文本图层
            var textLayer = doc.artLayers.add();
            textLayer.kind = LayerKind.TEXT;

            // 设置文本内容
            var textItem = textLayer.textItem;
            textItem.contents = names[i];

            // 设置字体
            textItem.font = fontName;

            // 设置字体大小
            textItem.size = fontSize;

            // 设置文本颜色
            textItem.color = selectedColor;

            // 设置文本位置
            textItem.position = [xPos, yPos];

            // 设置粗体和斜体
            if (isBold) {
                textItem.fauxBold = true;
            }
            if (isItalic) {
                textItem.fauxItalic = true;
            }

            // 导出为 PNG 图片
            var exportFile = new File(exportPath + "/客人-" + names[i] + ".png");
            doc.exportDocument(exportFile, ExportType.SAVEFORWEB, exportOptions);

            // 隐藏当前文本图层
            textLayer.visible = false;
        }

        alert("导出完成！");
        win.close();
    };

    cancelBtn.onClick = function () {
        win.close();
    };

    win.center();
    win.show();
}

main();