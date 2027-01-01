// 创建一个对话框以获取用户输入
var inputDialog = new Window("dialog", "输入单位方形格子边长像素");

var inputGroup = inputDialog.add("group");
var inputLabel = inputGroup.add("statictext", undefined, "请输入一个大于0的像素：");
var inputField = inputGroup.add("edittext", undefined, "");

var okButton = inputDialog.add("button", undefined, "确定");
var cancelButton = inputDialog.add("button", undefined, "取消");

//暮光精灵制作
// 设置标尺单位为像素，确保尺寸正确
app.preferences.rulerUnits = Units.PIXELS;

// 定义对话框的行为
okButton.onClick = function() {
    var inputValue = parseInt(inputField.text, 10);
    if (isNaN(inputValue) || inputValue <= 0) {
        alert("蠢货，请输入一个有效的大于0的格子边长像素！");
    } else {
        inputDialog.close();
        createSquareDocument(inputValue);
    }
};

cancelButton.onClick = function() {
    inputDialog.close();
};

inputDialog.show();

// 创建正方形画布的函数
function createSquareDocument(factor) {
    var sideLength = 16 * factor;
    
    // 创建新文档
    var docRef = app.documents.add(sideLength, sideLength, 72, "正方形文档");
    
    // 显示当前画布边长
    alert("当前画布边长为 " + sideLength + " 像素。");
}