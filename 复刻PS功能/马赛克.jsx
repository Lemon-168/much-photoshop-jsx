    {
    try {
        var d = new ActionDescriptor();
        d.putUnitDouble(stringIDToTypeID("cellSize"), stringIDToTypeID("pixelsUnit"), 20);
        executeAction(stringIDToTypeID("mosaic"), d, DialogModes.NO);
        }
    catch (e) { if (e.number!=8007) { alert("Line: "+e.line+"\n\n"+e,"Bug!",true); throw(e); } }
    }