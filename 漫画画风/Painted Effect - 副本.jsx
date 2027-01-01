/**
 * Photoshop 绘画效果
 *
 * 版权所有 (c) 2015 Akis Manolis https://github.com/akisman
 * 并根据MIT许可证授权。未在MIT许可证中明确授予的所有权利均被保留。
 * 有关更多详细信息，请参阅随附的LICENSE文件。
 *
 */

#target photoshop

// 辅助变量
var showDialog = false; // 是否显示对话框
var dialogMode = DialogModes.NO; // 对话框模式
var allLayers = false; // 是否应用于所有图层

// 滤镜默认值
var levelsBlack = 10; // 黑场
var levelsMid = 1.20; // 中间调
var levelsWhite = 255; // 白场
var highPass_Radius = 0.5; // 高反差保留半径
var smartSharpen_Amount = 100; // 智能锐化数量
var smartSharpen_Radius = 1.0; // 智能锐化半径
var surfaceBlur_Radius = 50; // 表面模糊半径
var surfaceBlur_Threshold = 15; // 表面模糊阈值

function main() {

    // 检查是否有打开的文档
    if (app.documents.length === 0) {
        alert("请打开一个文件", "绘画效果", true);
        return;
    }

    if (options() == false) {
        return;
    }
    
    // 获取当前文档的引用
    var docRef = app.activeDocument;

    // 获取当前图层的引用
    var layerRef = docRef.activeLayer;

    // 存储当前图层的名称
    var layerName = layerRef.name;

    if (showDialog == true) {
        dialogMode = DialogModes.ALL;
    } else {
        dialogMode = DialogModes.NO;
    }

    try {
        var length = 1;
        // 如果选择了“所有图层”，则获取图层数量
        if (allLayers) {
            length = docRef.layers.length;
        }
        
        for (var layer = 0; layer < length; layer++)
        {
            var name = layerRef.name;
            if (allLayers) {
                layerRef = docRef.layers[layer];
                name = layerRef.name;
            } else {
                layerRef = layerRef.duplicate();
            }
            // 将引用图层设置为当前图层
            docRef.activeLayer = layerRef;
            // 调整色阶
            adjustLevels(levelsBlack, levelsMid, levelsWhite);    
            // 复制图层并设置为当前图层
            layerRef = layerRef.duplicate();
            docRef.activeLayer = layerRef;
            // 高反差保留滤镜
            highPass(highPass_Radius);
            // 更改图层混合模式并向下合并
            layerRef.blendMode = BlendMode.LINEARLIGHT;
            layerRef = layerRef.merge();
            docRef.activeLayer = layerRef;
            // 扩散滤镜
            diffuse();
            // 顺时针旋转90度
            app.activeDocument.rotateCanvas(90);
            // 扩散滤镜
            diffuse();
            // 顺时针旋转90度
            app.activeDocument.rotateCanvas(90);
            // 扩散滤镜
            diffuse();
            // 顺时针旋转90度
            app.activeDocument.rotateCanvas(90);
            // 扩散滤镜
            diffuse();
            // 顺时针旋转90度
            app.activeDocument.rotateCanvas(90);
            // 智能锐化滤镜
            smartSharpen(smartSharpen_Amount, smartSharpen_Radius) 
            // 表面模糊滤镜
            surfaceBlur(surfaceBlur_Radius, surfaceBlur_Threshold);
            // 重命名图层
            docRef.activeLayer.name = name + ' 绘画效果';
        }
    } catch (e) {
        if (e.number == 9999) {
            $.writeln('退出代码');
            return;
        } else {
            $.writeln('错误');   
        }
    }
};

main();

function options() {
    // 创建窗口
    var win = new Window('dialog', '绘画效果', [100,100,485,565], {closeButton: true});  // 边界 = [左, 上, 右, 下] 
    this.windowRef = win;
    
    // 窗口框架
    win.descriptionPanel = win.add('panel', [25,15,360,150], '描述');
    win.settingsPanel = win.add('panel', [25, 155, 360, 350], '滤镜值');
    win.buttonsPanel = win.add('panel', [25, 355, 360, 440], undefined);
    
    // 描述
    win.descriptionPanel.titleSt = win.descriptionPanel.add('statictext', [15, 15, 320, 135],'使用“自动”以使用“滤镜值”字段中输入的值运行脚本，或使用“手动”在执行过程中查看每个滤镜的详细信息。\n\n选择“所有图层”以将效果应用于文档的每个图层。',{multiline:true});
    
    // 滤镜选项 - 对于每个字段，检查内容是否为数字，并在更改时启用或禁用“自动”按钮
    win.settingsPanel.levelsBlack_Label = win.settingsPanel.add('statictext', [15, 15, 175, 30], '黑场:');
    win.settingsPanel.levelsBlack = win.settingsPanel.add('edittext', [175, 13, 190, 30], levelsBlack);
    win.settingsPanel.levelsBlack.onChanging = function () {
        if (isNumeric (win.settingsPanel.levelsBlack.text)) {
            levelsBlack = win.settingsPanel.levelsBlack.text;
            win.buttonsPanel.autoButton.enabled = true;
        } else {
            win.buttonsPanel.autoButton.enabled = false;
        }
    };
    win.settingsPanel.levelsMid_Label = win.settingsPanel.add('statictext', [15, 35, 175, 50], '中间调:');
    win.settingsPanel.levelsMid = win.settingsPanel.add('edittext', [175, 33, 190, 40], levelsMid);
    win.settingsPanel.levelsMid.onChanging = function () {
        if (isNumeric (win.settingsPanel.levelsMid.text)) {
            levelsMid = win.settingsPanel.levelsMid.text;
            win.buttonsPanel.autoButton.enabled = true;
        } else {
            win.buttonsPanel.autoButton.enabled = false;
        }
    };
    win.settingsPanel.levelsWhite_Label = win.settingsPanel.add('statictext', [15, 55, 175, 70], '白场:');
    win.settingsPanel.levelsWhite = win.settingsPanel.add('edittext', [175, 53, 190, 60], levelsWhite);
    win.settingsPanel.levelsWhite.onChanging = function () {
        if (isNumeric (win.settingsPanel.levelsWhite.text)) {
            levelsWhite = win.settingsPanel.levelsWhite.text;
            win.buttonsPanel.autoButton.enabled = true;
        } else {
            win.buttonsPanel.autoButton.enabled = false;
        }
    };
    win.settingsPanel.highPass_Radius_Label = win.settingsPanel.add('statictext', [15, 75, 175, 90], '高反差保留半径 (像素):');
    win.settingsPanel.highPass_Radius = win.settingsPanel.add('edittext', [175, 73, 190, 80], highPass_Radius);
    win.settingsPanel.highPass_Radius.onChanging = function() {
        if (isNumeric (win.settingsPanel.highPass_Radius.text)) {
            highPass_Radius = win.settingsPanel.highPass_Radius.text;
            win.buttonsPanel.autoButton.enabled = true;
        } else {
            win.buttonsPanel.autoButton.enabled = false;
        }
    };
    win.settingsPanel.smartSharpen_Amount_Label = win.settingsPanel.add('statictext', [15, 95, 175, 110], '智能锐化数量 (%):');
    win.settingsPanel.smartSharpen_Amount = win.settingsPanel.add('edittext', [175, 93, 190, 100], smartSharpen_Amount);    
    win.settingsPanel.smartSharpen_Amount.onChanging = function () {
        if (isNumeric (win.settingsPanel.smartSharpen_Amount.text)) {
            smartSharpen_Amount = win.settingsPanel.smartSharpen_Amount.text;
            win.buttonsPanel.autoButton.enabled = true;
        } else {
            win.buttonsPanel.autoButton.enabled = false;
        }
    };
    win.settingsPanel.smartSharpen_Radius_Label = win.settingsPanel.add('statictext', [15, 115, 175, 130], '智能锐化半径 (像素):');
    win.settingsPanel.smartSharpen_Radius = win.settingsPanel.add('edittext', [175, 113, 190, 120], smartSharpen_Radius);
    win.settingsPanel.smartSharpen_Radius.onChanging = function () {
        if (isNumeric (win.settingsPanel.smartSharpen_Radius.text)) {
            smartSharpen_Radius = win.settingsPanel.smartSharpen_Radius.text;
            win.buttonsPanel.autoButton.enabled = true;
        } else {
            win.buttonsPanel.autoButton.enabled = false;
        }
    };
    win.settingsPanel.surfaceBlur_Radius_Label = win.settingsPanel.add('statictext', [15, 135, 175, 150], '表面模糊半径 (像素):');
    win.settingsPanel.surfaceBlur_Radius = win.settingsPanel.add('edittext', [175, 133, 190, 140], surfaceBlur_Radius);
    win.settingsPanel.surfaceBlur_Radius.onChanging = function () {
        if (isNumeric (win.settingsPanel.surfaceBlur_Radius.text)) {
            surfaceBlur_Radius = win.settingsPanel.surfaceBlur_Radius.text;
            win.buttonsPanel.autoButton.enabled = true;
        } else {
            win.buttonsPanel.autoButton.enabled = false;
        }
    };
    win.settingsPanel.surfaceBlur_Threshold_Label = win.settingsPanel.add('statictext', [15, 155, 175, 170], '表面模糊阈值 (色阶):');
    win.settingsPanel.surfaceBlur_Threshold = win.settingsPanel.add('edittext', [175, 153, 190, 160], surfaceBlur_Threshold);
    win.settingsPanel.surfaceBlur_Threshold.onChanging = function () {
        if (isNumeric (win.settingsPanel.surfaceBlur_Threshold.text)) {
            surfaceBlur_Threshold = win.settingsPanel.surfaceBlur_Threshold.text;
            win.buttonsPanel.autoButton.enabled = true;
        } else {
            win.buttonsPanel.autoButton.enabled = false;
        }
    };  
    
    // 按钮
    win.buttonsPanel.allLayersCheckbox = win.buttonsPanel.add('checkbox', [15, 15, 15, 15], '所有图层');
    win.buttonsPanel.autoButton = win.buttonsPanel.add('button', [15,40,105,55], '自动');
    win.buttonsPanel.manualButton = win.buttonsPanel.add('button', [120, 40, 210, 55], '手动');
    win.buttonsPanel.exitButton = win.buttonsPanel.add('button', [225, 40, 315, 55], '退出');
    var status = false; // 默认状态设置为false以捕获退出和窗口关闭按钮
    // 注册定义按钮行为的事件监听器
    win.buttonsPanel.autoButton.onClick = function() {
        if (win.buttonsPanel.allLayersCheckbox.value == true) {
                allLayers = true;
        }
        status = true;
        win.close();
    };
    win.buttonsPanel.manualButton.onClick = function() {
        if (win.buttonsPanel.allLayersCheckbox.value == true) {
                allLayers = true;
        }
        showDialog = true;
        status = true;
        win.close();
    };
    win.buttonsPanel.exitButton.onClick = function() {
        status = false;
        win.close();
    };
    // 显示窗口
    win.show();
    return status;
}

function adjustLevels(black, mid, white) {
    var actionDescriptor = new ActionDescriptor();
    var idLvls = charIDToTypeID('Lvls');
    var idpresetKind = stringIDToTypeID('presetKind');
    var idpresetKindType = stringIDToTypeID('presetKindType');
    var idpresetKindCustom = stringIDToTypeID('presetKindCustom');
    actionDescriptor.putEnumerated(idpresetKind, idpresetKindType, idpresetKindCustom);
    var idAdjs = charIDToTypeID('Adjs');
    var list19 = new ActionList();
    var desc37 = new ActionDescriptor();
    var idChnl = charIDToTypeID('Chnl');
    var ref21 = new ActionReference();
    var idChnl = charIDToTypeID('Chnl');
    var idChnl = charIDToTypeID('Chnl');
    var idCmps = charIDToTypeID('Cmps');
    ref21.putEnumerated(idChnl, idChnl, idCmps);
    desc37.putReference(idChnl, ref21);
    var idInpt = charIDToTypeID('Inpt');
    var list20 = new ActionList();
    list20.putInteger(black);
    list20.putInteger(white);
    desc37.putList(idInpt, list20);
    var idGmm = charIDToTypeID('Gmm ');
    desc37.putDouble(idGmm, mid);
    var idLvlA = charIDToTypeID('LvlA');
    list19.putObject(idLvlA, desc37);
    actionDescriptor.putList(idAdjs, list19);
    try {
        executeAction(idLvls, actionDescriptor, dialogMode);
    } catch (e) {
        Error.runtimeError(9999, '退出脚本');
    }
}

function surfaceBlur(radius, threshold) {
    var actionDescriptor = new ActionDescriptor();
    var surfaceBlurID = stringIDToTypeID('surfaceBlur');
    actionDescriptor.putUnitDouble(charIDToTypeID('Rds '), charIDToTypeID('#Pxl'), radius);
    actionDescriptor.putInteger(charIDToTypeID('Thsh'), threshold);
    try {
        executeAction(surfaceBlurID, actionDescriptor, dialogMode);    
    } catch (e) {
        Error.runtimeError(9999, '退出脚本');
    }
}

function highPass(radius) {
    var actionDescriptor = new ActionDescriptor();
    var highPassID = charIDToTypeID('HghP');
    var idRds = charIDToTypeID('Rds ');
    var idPxl = charIDToTypeID('#Pxl');
    actionDescriptor.putUnitDouble(idRds, idPxl, radius);
    try {    
        executeAction(highPassID, actionDescriptor, dialogMode);
    } catch (e) {    
        Error.runtimeError(9999, '退出脚本');
    }
}

function diffuse() {
    var actionDescriptor = new ActionDescriptor();
    var diffuseID = charIDToTypeID('Dfs ');
    var idMd = charIDToTypeID('Md  ');
    var idDfsM = charIDToTypeID('DfsM');
    var idanisotropic = stringIDToTypeID('anisotropic');
    actionDescriptor.putEnumerated(idMd, idDfsM, idanisotropic);
    var idFlRs = charIDToTypeID('FlRs');
    actionDescriptor.putInteger(idFlRs, 9785347);
    try {
        executeAction(diffuseID, actionDescriptor, DialogModes.NO);
    } catch (e) {
        Error.runtimeError(9999, '退出脚本');
    }
} 

function smartSharpen(amount, radius) {
    var actionDescriptor = new ActionDescriptor();
    var smartSharpenID = stringIDToTypeID('smartSharpen');
    var idpresetKind = stringIDToTypeID('presetKind');
    var idpresetKindType = stringIDToTypeID('presetKindType');
    var idpresetKindCustom = stringIDToTypeID('presetKindCustom');
    actionDescriptor.putEnumerated(idpresetKind, idpresetKindType, idpresetKindCustom);
    var iduseLegacy = stringIDToTypeID('useLegacy');
    actionDescriptor.putBoolean(iduseLegacy, false);
    var idAmnt = charIDToTypeID('Amnt');
    var idPrc = charIDToTypeID('#Prc');
    actionDescriptor.putUnitDouble(idAmnt, idPrc, amount);
    var idRds = charIDToTypeID('Rds ');
    var idPxl = charIDToTypeID('#Pxl');
    actionDescriptor.putUnitDouble(idRds, idPxl, radius);
    var idnoiseReduction = stringIDToTypeID('noiseReduction');
    var idPrc = charIDToTypeID('#Prc');
    actionDescriptor.putUnitDouble(idnoiseReduction, idPrc, 10.000000);
    var idblur = charIDToTypeID('blur');
    var idblurType = stringIDToTypeID('blurType');
    var idGsnB = charIDToTypeID('GsnB');
    actionDescriptor.putEnumerated(idblur, idblurType, idGsnB);
    try {
        executeAction(smartSharpenID, actionDescriptor, dialogMode);
    } catch (e) {
        Error.runtimeError(9999, '退出脚本');    
    }
}

function isNumeric(text) {
    var reg = new RegExp('^[0-9]+?(\.[0-9]+)?$');
    if (reg.test(text)) {
        return true;
    } else {
        return false;
    }
}