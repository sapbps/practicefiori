sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("com.himadri.practice.project2.controller.App", {
      onInit() {
      },
      onClickTakeApp2(){
       
        this.getOwnerComponent().getRouter().navTo("RouteApp2")
      },
      onClickTakeApp1(){
        this.getOwnerComponent().getRouter().navTo("RouteApp1")
      }

  });
});