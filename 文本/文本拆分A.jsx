app.activeDocument.suspendHistory("文本拆分","dienSpliterMain()");
function dienSpliterMain(){
var dienLayer=app.activeDocument.activeLayer;
var dienWidth=dienLayer.bounds[2]-dienLayer.bounds[0];
var dienHeigth=dienLayer.bounds[3]-dienLayer.bounds[1];
var dienSpliter=new Window("dialog","文本拆分");
dienSpliter.spacing=5;
var dienOption=dienSpliter.add("group");
dienOption.preferredSize.width=100;
dienOption.spacing=0;
var optionBox=dienOption.add("checkbox",undefined,"符号");
var dienText=dienOption.add('edittext{justify:"center"}');
dienText.preferredSize.width=49;
dienText.enabled=false;
dienText.text="";
var btnSplitWord=dienSpliter.add("button",undefined,"拆分为单字");
btnSplitWord.preferredSize.width=100;
var btnSplitRow=dienSpliter.add("button",undefined,"拆分为单行");
btnSplitRow.preferredSize.width=100;
optionBox.onClick=function(){
	if (optionBox.value){
		dienText.enabled=true;
		btnSplitWord.text="按符号拆分"
	}else{
		dienText.enabled=false;
		dienText.text="";
		btnSplitWord.text="拆分为单字"
	}
}
//单行拆分字
btnSplitWord.onClick=function(){
	var dienWord=dienText.text;
	var splitWord=dienLayer.textItem.contents.split(dienWord);
	for(var i=0;i<splitWord.length;i++){
		wordLayer=dienLayer.duplicate().textItem;
		wordLayer.contents=splitWord[i];
		wordWidth=Math.round(dienWidth/(splitWord.length));
		wordLayer.position=[wordLayer.position[0]+wordWidth*i,wordLayer.position[1]];
	}
	dienSpliter.close();
}
//多行拆分单行
btnSplitRow.onClick=function(){
	var splitRow=dienLayer.textItem.contents.split("\r");
	for(var r=0;r<splitRow.length;r++){
		rowLayer=dienLayer.duplicate().textItem;
		rowLayer.contents=splitRow[r];
		rowHeigth=Math.round(dienHeigth/(splitRow.length));
		rowLayer.position=[rowLayer.position[0],rowLayer.position[1]+rowHeigth*r];
	}
	dienSpliter.close();
}
//退出
var exitGroup=dienSpliter.add("group");
exitGroup.preferredSize.width=100;
exitGroup.spacing=0;
var textStatic=exitGroup.add("statictext",undefined,"By Dien");
textStatic.enabled=false;
var btnClose=exitGroup.add("button",undefined,"退出");
btnClose.preferredSize.width=48;
btnClose.onClick= function(){
	dienSpliter.close();
}
dienSpliter.show();
}