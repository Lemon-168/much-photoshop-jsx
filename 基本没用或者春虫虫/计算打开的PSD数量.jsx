var docs=app.documents.length//读取当前已打开文档总数
if(docs<1)
{
for(var i=0;i<2;i++){
testtwo()}}//弹出两次提示框
else
testone()
 
function testone(){
alert(docs)
}
 
function testtwo(){
alert("未有文件打开");
}