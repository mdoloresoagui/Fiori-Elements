import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 *  @namespace com.logaligroup.books.controller 
 */

export default class Container extends BaseController {
    public onInit(): void {
        this.viewModel();
    };
    private viewModel () : void {
        const data = {
            layout : "OneColumn"
        }
        const model = new JSONModel(data);
        this.setModel(model,"viewC");
    }
}