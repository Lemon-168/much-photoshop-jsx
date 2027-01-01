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
        // 计算需要执行的次数 (n ÷ 2)
        var executeTimes = Math.floor(layerCount / 2);
        
        // 确保有足够的图层执行操作
        if (executeTimes <= 0) {
            alert("图层数量不足（少于2层），无法执行操作");
            return;
        }

        // 执行指定次数的操作
        for (var i = 0; i < executeTimes; i++) {
            // 第一个操作：将当前图层编组
            try {
                var d = new ActionDescriptor();
                var r = new ActionReference();
                r.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("targetEnum"));
                d.putReference(stringIDToTypeID("null"), r);
                executeAction(stringIDToTypeID("groupEvent"), d, DialogModes.NO);
            } catch (e) {
                if (e.number != 8007) {
                    alert("Line: " + e.line + "\n\n" + e, "Bug!", true);
                    throw(e);
                }
            }

            // 第二个操作：选择前一个图层
            try {
                var d = new ActionDescriptor();
                var r = new ActionReference();
                r.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("backwardEnum"));
                d.putReference(stringIDToTypeID("null"), r);
                d.putBoolean(stringIDToTypeID("makeVisible"), false);
                var list = new ActionList();
                list.putInteger(39);
                d.putList(stringIDToTypeID("layerID"), list);
                executeAction(stringIDToTypeID("select"), d, DialogModes.NO);
            } catch (e) {
                if (e.number != 8007) {
                    alert("Line: " + e.line + "\n\n" + e, "Bug!", true);
                    throw(e);
                }
            }

            // 第三个操作：再次选择前一个图层
            try {
                var d = new ActionDescriptor();
                var r = new ActionReference();
                r.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("backwardEnum"));
                d.putReference(stringIDToTypeID("null"), r);
                d.putBoolean(stringIDToTypeID("makeVisible"), false);
                var list = new ActionList();
                list.putInteger(39);
                d.putList(stringIDToTypeID("layerID"), list);
                executeAction(stringIDToTypeID("select"), d, DialogModes.NO);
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