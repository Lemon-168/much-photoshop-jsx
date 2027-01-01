var Docs = app.documents;

var FFilename = "";

var Filename = "";

var Dot = "";

FFilename = Docs[0].name;

Dot = FFilename.lastIndexOf('.');

Filename = FFilename.substring(0,Dot);

var Artlayer ="";

Artlayer = Docs[0].artLayers.add();

Artlayer.kind = LayerKind.TEXT;

var Textitem = Artlayer.textItem;

Textitem.contents = Filename;

Textitem.size = 36;

Textitem.color.rgb.red = 255;

Artlayer.translate(-3,-1);
