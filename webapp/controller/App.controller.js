sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("northwind.sample.controller.App", {
      onInit() {
        this.oRouter = this.getOwnerComponent().getRouter();
        this.oRouter.attachRouteMatched(this.onRouteMatched, this);
      },
      onRouteMatched: function (oEvent) {
        const sRouteName = oEvent.getParameter("name");
        const oModel = this.getOwnerComponent().getModel("layoutMod");

        if (sRouteName == "master") {
          oModel.setProperty("/layout", "OneColumn");
          
        } else if (sRouteName == "detail") {
          oModel.setProperty("/layout", "TwoColumnsBeginExpanded");
        }
      }
      });
  });