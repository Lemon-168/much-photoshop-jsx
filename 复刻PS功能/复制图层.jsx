
    {
    try {
        var d = new ActionDescriptor();
        executeAction(stringIDToTypeID("copyToLayer"), d, DialogModes.NO);
        }
    catch (e) { if (e.number!=8007) { alert("Line: "+e.line+"\n\n"+e,"Bug!",true); throw(e); } }
    }