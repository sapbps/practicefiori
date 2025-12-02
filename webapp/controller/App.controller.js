sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("com.himadri.practice.project2.controller.App", {
      onInit() {
        var model=new sap.ui.model.json.JSONModel();
        model.setData({
          results:[{
            "Country":"India","key":"In"
          },
          {
            "Country":"Germany","key":"DE"
          },
          {
            "Country":"Italy","key":"It"
          }
        ]
        });
        this.getView().setModel(model);
      },
      onClickTakeApp2(){
       
        this.getOwnerComponent().getRouter().navTo("RouteApp2")
      },
      onClickTakeApp1(){
        this.getOwnerComponent().getRouter().navTo("RouteApp1")
      },
      onSelect(Event) {
    var SelectedText = Event.getParameter("item").getText();
    // Your logic here, e.g., filter a table, show details, etc.
    alert("Selected country: " + SelectedText );


    }

  });
});