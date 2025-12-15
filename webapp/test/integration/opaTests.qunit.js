/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["northwind/sample/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
