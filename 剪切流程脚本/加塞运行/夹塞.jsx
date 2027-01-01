// Get the number of layers in the active document
var doc = app.activeDocument;
var numLayers = doc.layers.length;

// Execute the code block (numLayers - 1) times
for (var i = 0; i < numLayers - 1; i++) {
    // First block: Copy to layer
    try {
        var d = new ActionDescriptor();
        executeAction(stringIDToTypeID("copyToLayer"), d, DialogModes.NO);
    } catch (e) {
        if (e.number != 8007) {
            alert("Line: " + e.line + "\n\n" + e, "Bug!", true);
            throw(e);
        }
    }

    // Second block: Move layer to previous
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

    // Third block: Move layer to previous again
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