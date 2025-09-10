import JSONModel from "sap/ui/model/json/JSONModel";
import BaseController from "./BaseController";

/**
 * @namespace com.logaligroup.books.controller
 */
export default class App extends BaseController {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {
        this.viewModel();
    }
    public viewModel() : void {
        let titleCount = {
            title: ""
        };
        let model = new JSONModel(titleCount);
        this.setModel(model,"view");
    }
}