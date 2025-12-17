sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/routing/History"
], function(Controller, History) {
  "use strict";
  return Controller.extend("northwind.sample.controller.detail", {

    onInit: function () {

      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute("detail").attachPatternMatched(this._onMatched, this);
    },


    _onMatched: function (oEvent) {
    // 1. Recuperamos el ID que viene en la URL (ej: "7")
    const sId = oEvent.getParameter("arguments").id;

    // 2. Construimos la ruta de OData (ej: "/Products(7)")
    // IMPORTANTE: En Northwind el ID es numérico, así que va directo.
    // Si fuera texto, iría con comillas simples: "/Products('" + sId + "')"
    const sPath = "/Products(" + sId + ")";

    // 3. Atamos la vista a esa ruta específica
    // La vista ahora "mirará" directamente a ese producto en el servidor
    this.getView().bindElement({
      path: sPath
    });
},
    onCloseDetail: function() {
      this.getOwnerComponent().getRouter().navTo("master", {});
    },

    onNavBack: function () {
      const sPrev = History.getInstance().getPreviousHash();
      if (sPrev !== undefined) {
        window.history.go(-1);
      } else {
        this.getOwnerComponent().getRouter().navTo("master", {}, true);
      }
    }

  });
});