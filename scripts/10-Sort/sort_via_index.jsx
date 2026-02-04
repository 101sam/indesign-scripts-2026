//DESCRIPTION: Sort a list using InDesign's index
// Peter kahrel


(function () {

	function findStory () {
		try {
			return app.selection[0].parentStory;
		} catch (_) {
			alert ('Select a text frame or an insertion point.');
			return;
		}
	}

	function change (f, r) {
		app.findGrepPreferences.findWhat = f;
		app.changeGrepPreferences.changeTo = r;
		app.activeDocument.changeGrep();
	};

	function prepare_document() {
		app.panels.item('Index').visible=false;  // an open Index panel slows down the script
		// Remove any existing topics
		try {app.documents[0].indexes[0].topics.everyItem().remove()} catch(_){}
		app.findGrepPreferences = app.changeGrepPreferences = null;
		change ('^\x20+', ''); // delete leading spaces
		change ('\\r\\r+', '\r'); // remove blank lines
		change ('\\A\\s+', ''); // remove story-leading white space
		change ('\\s+\\Z', ''); // remove story-trailing white space
	};


	function main () {
		var story = findStory();
		prepare_document (story);
		change ('\\r\\t', '@££');
		var index = app.documents[0].indexes.add();
		var p = story.contents.split('\r');
		for (var i = p.length-1; i >= 0; i--) {
			index.topics.add (p[i]);
		}
		story.contents = app.activeDocument.indexes[0].topics.everyItem().name.join('\r');
		change ('@££', '\r\t');
		app.documents[0].indexes[0].topics.everyItem().remove();
	};

	main();

}());