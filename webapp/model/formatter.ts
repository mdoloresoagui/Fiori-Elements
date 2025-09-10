import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Table from "sap/m/Table";
import JSONModel from "sap/ui/model/json/JSONModel";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";

/**
 * @namespace com.logaligroup.books.model
 */

export default {
    titleFormatter: function ( this : Controller) {
        const resourceBundle = <ResourceBundle> ((this.getOwnerComponent() as UIComponent).getModel("i18n") as ResourceModel).getResourceBundle();
        const binding = (this.byId("tableBooks") as Table).getBinding("items") as ODataListBinding;

        if (!binding) {
            return resourceBundle.getText("count", [0]);
        }

        const sNewTitle = resourceBundle.getText("count", [binding.getLength()]);

        binding.attachChange(()=>{
            let viewModel = this.getView()?.getModel("view") as JSONModel;
            viewModel.setProperty("/title", resourceBundle.getText("count", [binding.getLength()]))
        });
        return sNewTitle;
    }
}