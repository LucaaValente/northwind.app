sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("northwind.sample.controller.Main", {
        onInit() {
        },
        onColumnListItemPress: function (oEvent) {
      
      const sId = oEvent.getSource().getBindingContext().getProperty("ProductID");
      this.getOwnerComponent().getRouter().navTo("detail", { id: sId });

    }
    });
});