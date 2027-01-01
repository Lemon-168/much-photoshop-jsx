function playGame() {
    try {
        // 初始化游戏界面
        var successLayer = app.activeDocument.artLayers.getByName("Success");
        var failureLayer = app.activeDocument.artLayers.getByName("Failure");
        
        if (!successLayer || !failureLayer) {
            throw new Error("缺少必要的图层：Success 和 Failure");
        }
        
        successLayer.visible = false;
        failureLayer.visible = false;
        
        // 生成随机数
        var number = Math.floor(Math.random() * 10) + 1;
        
        // 游戏循环
        for (var round = 3; round > 0; round--) {
            var userInput = prompt("请给出您心中的数字（1-10）：", "0");
            var userNumber = parseInt(userInput, 10);
            
            if (isNaN(userNumber) || userNumber < 1 || userNumber > 10) {
                alert("请输入一个有效的数字（1-10）！");
                continue; // 跳过当前循环迭代
            }
            
            if (userNumber == number) {
                successLayer.visible = true;
                failureLayer.visible = false;
                alert("恭喜您, 答对了！");
                break;
            } else {
                if (round == 1) {
                    failureLayer.visible = true;
                    successLayer.visible = false;
                    
                    if (confirm("不好意思, 您输了！大傻叉哈哈？")) {
                        playGame();
                    } else {
                        alert("游戏结束，谢谢参与！");
                    }
                    
                    break; // 退出循环
                } else {
                    alert("不好意思, 您的数字" + (userNumber < number ? "太小了" : "太大了") + "！您还有" + (round - 1) + "次机会");
                }
            }
        }
    } catch (e) {
        alert("游戏出错：" + e.message);
    }
}

// 开始游戏
playGame();