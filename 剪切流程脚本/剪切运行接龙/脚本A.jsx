// 获取当前文档的图层数量
function getLayerCount() {
    var ref = new ActionReference();
    ref.putProperty(stringIDToTypeID("property"), stringIDToTypeID("numberOfLayers"));
    ref.putEnumerated(stringIDToTypeID("document"), stringIDToTypeID("ordinal"), stringIDToTypeID("targetEnum"));
    return executeActionGet(ref).getInteger(stringIDToTypeID("numberOfLayers"));
}

// 主执行函数
function main() {
    try {
        // 获取图层数量
        var layerCount = getLayerCount();
        // 计算需要执行的次数 (n-2)
        var executeTimes = layerCount - 2;
        
        // 确保执行次数不为负数
        if (executeTimes <= 0) {
            alert("图层数量不足（少于或等于2层），无法执行操作");
            return;
        }

        // 执行指定次数的操作
        for (var i = 0; i < executeTimes; i++) {
            // 第一个操作：复制到新图层
            try {
                var d = new ActionDescriptor();
                executeAction(stringIDToTypeID("copyToLayer"), d, DialogModes.NO);
            } catch (e) {
                if (e.number != 8007) {
                    alert("Line: " + e.line + "\n\n" + e, "Bug!", true);
                    throw(e);
                }
            }

            // 第二个操作：将当前图层上移一层
            try {
                var d = new ActionDescriptor();
                var r = new ActionReference();
                r.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("targetEnum"));
                d.putReference(stringIDToTypeID("null"), r);
                var r1 = new ActionReference();
                r1.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("previous"));
                d.putReference(stringIDToTypeID("to"), r1);
                executeAction(stringIDToTypeID("move"), d, DialogModes.NO);
            } catch (e) {
                if (e.number != 8007) {
                    alert("Line: " + e.line + "\n\n" + e, "Bug!", true);
                    throw(e);
                }
            }

            // 第三个操作：再次将当前图层上移一层
            try {
                var d = new ActionDescriptor();
                var r = new ActionReference();
                r.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("targetEnum"));
                d.putReference(stringIDToTypeID("null"), r);
                var r1 = new ActionReference();
                r1.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("previous"));
                d.putReference(stringIDToTypeID("to"), r1);
                executeAction(stringIDToTypeID("move"), d, DialogModes.NO);
            } catch (e) {
                if (e.number != 8007) {
                    alert("Line: " + e.line + "\n\n" + e, "Bug!", true);
                    throw(e);
                }
            }
        }
    } catch (e) {
        alert("错误: " + e);
    }
}

// 执行主函数
main();