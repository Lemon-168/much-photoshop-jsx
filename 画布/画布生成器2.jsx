// 第一个对话框：输入整数x
var inputDialogX = new Window("dialog", "输入参数X");

var inputGroupX = inputDialogX.add("group");
var inputLabelX = inputGroupX.add("statictext", undefined, "请输入第一个大于0的整数X：");
var inputFieldX = inputGroupX.add("edittext", undefined, "");

var okButtonX = inputDialogX.add("button", undefined, "确定");
var cancelButtonX = inputDialogX.add("button", undefined, "取消");

// 定义第一个对话框的行为
okButtonX.onClick = function() {
    var inputValueX = parseInt(inputFieldX.text, 10);
    if (isNaN(inputValueX) || inputValueX <= 0) {
        alert("请输入一个有效的大于0的整数作为X！");
    } else {
        inputDialogX.close();
        
        // 第二个对话框：输入整数y
        var inputDialogY = new Window("dialog", "输入参数Y");

        var inputGroupY = inputDialogY.add("group");
        var inputLabelY = inputGroupY.add("statictext", undefined, "请输入第二个大于0的整数Y：");
        var inputFieldY = inputGroupY.add("edittext", undefined, "");

        var okButtonY = inputDialogY.add("button", undefined, "确定");
        var cancelButtonY = inputDialogY.add("button", undefined, "取消");

        // 定义第二个对话框的行为
        okButtonY.onClick = function() {
            var inputValueY = parseInt(inputFieldY.text, 10);
            if (isNaN(inputValueY) || inputValueY <= 0) {
                alert("请输入一个有效的大于0的整数作为Y！");
            } else {
                inputDialogY.close();
                createSquareDocument(inputValueX, inputValueY);
            }
        };

        cancelButtonY.onClick = function() {
            inputDialogY.close();
        };

        inputDialogY.show();
    }
};

cancelButtonX.onClick = function() {
    inputDialogX.close();
};

inputDialogX.show();

// 创建正方形文档的函数
function createSquareDocument(x, y) {
    var sideLength = x * y;
    
    // 创建新文档
    var docRef = app.documents.add(sideLength, sideLength, 72, "正方形文档");
    
    // 显示当前画布边长
    alert("当前画布边长为 " + sideLength + " 像素（由 " + x + " 和 " + y + " 的乘积得出）。");
}