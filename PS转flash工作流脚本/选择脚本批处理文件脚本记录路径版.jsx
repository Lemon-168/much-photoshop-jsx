#target photoshop

// 主
var win = new Window("dialog", "脚本批处理器", undefined);
win.orientation = "column";
win.alignChildren = ["left", "top"];

var settingsFile = new File(Folder.userData + "/PhotoshopBatchSettings.jsx");
//把数据保存在C盘（几乎不占用0kb）
// 新功能10/6 for 寂//
var savedScriptPath = "";
var savedFolderPath = "";
var savedSaveChanges = false;
if (settingsFile.exists) {
    try {
        $.evalFile(settingsFile);
        // savedScriptPath, savedFolderPath, savedSaveChanges 将被定义
    } catch (e) {
        //失败默认
    }
}

// 选择部分
// 脚本选择部分
var scriptGroup = win.add("group");
scriptGroup.add("statictext", undefined, "选择脚本:");
var scriptPath = scriptGroup.add("edittext", undefined, savedScriptPath, {readonly: true});
scriptPath.preferredSize.width = 300;
var scriptBrowse = scriptGroup.add("button", undefined, "浏览...");
// 文件夹选择部分
var folderGroup = win.add("group");
folderGroup.add("statictext", undefined, "选择文件夹:");
var folderPath = folderGroup.add("edittext", undefined, savedFolderPath, {readonly: true});
folderPath.preferredSize.width = 300;
var folderBrowse = folderGroup.add("button", undefined, "浏览...");
////////////////////
//一定不改下面//
// 选项部分，这里不打勾不记录。防止不可避免的意外//
var optionsGroup = win.add("group");
optionsGroup.add("statictext", undefined, "选项:");
var saveChangesCB = optionsGroup.add("checkbox", undefined, "你要关闭文档吗？");
saveChangesCB.value = savedSaveChanges;

// 面板
// 按钮组
var buttonGroup = win.add("group");
var processBtn = buttonGroup.add("button", undefined, "开始处理");
var cancelBtn = buttonGroup.add("button", undefined, "关闭");
// 进度显示
var progressGroup = win.add("group");
progressGroup.add("statictext", undefined, "进度:");
var progressBar = progressGroup.add("progressbar", undefined, 0, 100);
progressBar.preferredSize.width = 350;
var progressText = progressGroup.add("statictext", undefined, "准备就绪");

// 保存设置函数
function saveSettings() {
    var content = "var savedScriptPath = \"" + scriptPath.text.replace(/\\/g, "\\\\").replace(/"/g, "\\\"") + "\";\n" +
                  "var savedFolderPath = \"" + folderPath.text.replace(/\\/g, "\\\\").replace(/"/g, "\\\"") + "\";\n" +
                  "var savedSaveChanges = " + saveChangesCB.value + ";\n";
    settingsFile.open("w");
    settingsFile.write(content);
    settingsFile.close();
}

// 按钮代码
scriptBrowse.onClick = function() {
    var file = File.openDialog("选择要执行的脚本文件", "*.jsx;*.js");
    if (file) {
        scriptPath.text = file.fsName;
        saveSettings();
    }
};
/////////////////////
// 弹出打开文件夹请求
folderBrowse.onClick = function() {
    var folder = Folder.selectDialog("选择包含要处理文件的文件夹");
    if (folder) {
        folderPath.text = folder.fsName;
        saveSettings();
    }
};

saveChangesCB.onClick = function() {
    saveSettings();
};

processBtn.onClick = function() {
    if (!scriptPath.text) {
        alert("请先选择脚本文件");
        return;
    }
    
    if (!folderPath.text) {
        alert("请先选择文件夹");
        return;
    }
    
    var scriptFile = new File(scriptPath.text);
    var inputFolder = new Folder(folderPath.text);
    var saveChanges = saveChangesCB.value;
    
    try {
        var fileList = inputFolder.getFiles();
        var validFiles = [];
        
        // dummy
        for (var i = 0; i < fileList.length; i++) {
            if (fileList[i] instanceof File && !fileList[i].hidden) {
                validFiles.push(fileList[i]);
            }
        }
        
        if (validFiles.length === 0) {
            alert("所选文件夹中好像没有可处理的文件呢");
            return;
        }

        processBtn.enabled = false;
        cancelBtn.enabled = false;
        scriptBrowse.enabled = false;
        folderBrowse.enabled = false;

        for (var j = 0; j < validFiles.length; j++) {
            if (win.canceled) break;
            
            var file = validFiles[j];
            progressText.text = "正在处理: " + file.name;
            progressBar.value = (j+1)/validFiles.length * 100;
            
            try {
                var doc = app.open(file);
                $.evalFile(scriptFile);
                
                if (saveChanges) {
                    doc.close(SaveOptions.SAVECHANGES);
                }
            } catch(e) {
                alert("处理文件出错: " + file.name + "\n错误: " + e.message);
            }
        }
        
        progressText.text = "处理完成!";
        
    } catch(e) {
        alert("处理过程中出错: " + e.message);
    } finally {
        // 恢复按钮状态
        processBtn.enabled = true;
        cancelBtn.enabled = true;
        scriptBrowse.enabled = true;
        folderBrowse.enabled = true;
    }
};

cancelBtn.onClick = function() {
    win.close();
};

win.onClose = function() {
    saveSettings();
};



/////////////////////
// 接头
win.show();