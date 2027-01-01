#target photoshop

var myDoc = app.activeDocument;

app.bringToFront();

var startRulerUnits = app.preferences.rulerUnits;
var startDisplayDialogs = app.displayDialogs;

app.preferences.rulerUnits = Units.PIXELS;
app.displayDialogs = DialogModes.NO;

cTID = function(s) { return app.charIDToTypeID(s); };
sTID = function(s) { return app.stringIDToTypeID(s); };

function Main() {
    points = new Array();
    points = new ShapePoint([200, 100], [200, 100], [200, 100]);
    points = new ShapePoint([150, 50], [100, 50], [200, 50]);
    points = new ShapePoint([100, 100], [100, 100], [100, 100]);
    DrawCustomShape(myDoc, points, true, false);
}

Main();

app.preferences.rulerUnits = startRulerUnits;
app.displayDialogs = startDisplayDialogs;

function DrawCustomShape(doc, points, isClosed, isShapeDeleted) {
    var lineArray = new Array();
    for (var i = 0; i < points.length; i++) {
        lineArray[i] = new PathPointInfo;
        lineArray[i].kind = PointKind.CORNERPOINT;
        lineArray[i].anchor = points[i].anchor;
        lineArray[i].leftDirection = points[i].left;
        lineArray[i].rightDirection = points[i].right;
    }
    var spi = new SubPathInfo();
    spi.closed = isClosed;
    spi.operation = ShapeOperation.SHAPEXOR;
    spi.entireSubPath = lineArray;
    var line = doc.pathItems.add("Shape", [spi]);
    if (isShapeDeleted) { line.remove(); };
}

function ShapePoint(anchor, left, right) {
    this.anchor = anchor;
    this.left = left;
    this.right = right;
}