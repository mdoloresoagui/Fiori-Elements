import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import BaseController from "./BaseController";
import View from "sap/ui/core/mvc/View";
import JSONModel from "sap/ui/model/json/JSONModel";
import Button from "sap/m/Button";
import VBox from "sap/m/VBox";
import FlexBox from "sap/m/FlexBox";
import Context from "sap/ui/model/odata/v4/Context";
import Utils from "../utils/utils";
import SimpleFormValidator from "../utils/validator";
import SimpleForm from "sap/ui/layout/form/SimpleForm";
import Control from "sap/ui/core/Control";
import MessageBox from "sap/m/MessageBox";

/**
 * @namespace com.logaligroup.books.controller 
 */
export default class Details extends BaseController {
    action: string;
    formFragment: VBox[] = [];

    public onInit(): void | undefined {
        const router = this.getRouter();
        router.getRoute("RouteDetails")?.attachPatternMatched(this.onObjectMatched.bind(this));
    }
    public onCloseDetailPress(): void {
        const model = this.getModel("view") as JSONModel;
        model.setProperty("/actionButtonsInfo/midColumn/fullScreen", false);
        model.setProperty("/layout", "OneColumn");
        this.getRouter().navTo("RouteMaster");
    }
    public toggleFullScreen(): void {
        const viewModel = this.getModel("view") as JSONModel;
        const bFullScreen = viewModel.getProperty("/actionButtonsInfo/midColumn/fullScreen");

        viewModel.setProperty("/actionButtonsInfo/midColumn/fullScreen", !bFullScreen);

        if (!bFullScreen) {
            viewModel.setProperty("/previusLayout", viewModel.getProperty("/layout"));
            viewModel.setProperty("/layout", "MidColumnFullScreen");
        } else {
            viewModel.setProperty("/layout", viewModel.getProperty("/previusLayout"));
        }
    }
    public handleEdit(): void {
        const bidingContext = this.getView()?.getBindingContext("Library") as Context;
        const formModel = this.getModel("form") as JSONModel;
        const utils = new Utils();

        formModel.setData(utils.copy(bidingContext));
        this.toggleButtonAndView(true);
    }
    public handleDelete(): void {
        this.onCloseDetailPress();
    }
    public handleSave(): void {
        const resourceBundle = this.getResourceBundle();

        if (!this.validate()) {
            MessageBox.error(resourceBundle.getText("vilidateError") || '');
        } else {
            this.toggleButtonAndView(true);
        }
    }
    public handleCancel(): void {
        this.toggleButtonAndView(false);
    }
    public toggleButtonAndView(bEdit: boolean): void {
        (this.byId("edit") as Button).setVisible(!bEdit);
        (this.byId("save") as Button).setVisible(bEdit);
        (this.byId("cancel") as Button).setVisible(bEdit);

        this.showFromFragment(bEdit ? "Change" : "Display");
    }
    private onObjectMatched(event: Route$PatternMatchedEvent): void {
        this.loadModel();
        const arg = event.getParameter("arguments") as any;
        const id = arg.id;
        const action = arg.action;
        this.action = action;
        const view = this.getView() as View;
        const $this = this;

        view?.bindElement({
            path: `Library>/BooksSet(${id})`,
            parameters: {
                $select: 'ID,bookCode,title,description,author,category_ID,language_code,publicationYear,rating,price,currency_code,stock_code'
            },
            events: {
                dataRequested: function () {
                    view.setBusy(true);
                },
                dataReceived: function () {
                    view.setBusy(false);
                    if ($this.action === 'create') {
                        $this.toggleButtonAndView(true);
                    } else {
                        $this.showFromFragment('Display');
                    }
                }
            }
        });
    }
    private async showFromFragment(sFragmentName: string): Promise<void> {
        const formBook = this.byId("formInformation") as FlexBox;

        formBook.removeAllItems();
        const vBox = await this.getFormFragment(sFragmentName);
        const bindingContext = this.getView()?.getBindingContext("Library") as Context;

        vBox.bindElement({
            path: `Library>/BooksSet(${bindingContext.getProperty("ID")})`
        });
        formBook.addItem(vBox);
    }
    private async getFormFragment(sFragmentName: string): Promise<VBox> {
        const index = (sFragmentName === 'Display') ? 0 : 1;
        const view = this.getView();
        let pFormFragment = this.formFragment[index];

        if (!pFormFragment) {
            pFormFragment = await <Promise<VBox>>this.loadFragment({
                id: view?.getId(),
                name: "com.logaligroup.books.fragment." + sFragmentName
            });
            this.formFragment[index] = pFormFragment;
        }
        return pFormFragment;
    }
    private loadModel(): void {
        const data = {
            bookCode: "",
            title: "",
            description: "",
            author: "",
            category_ID: "",
            language_code: "",
            publicationYear: "",
            rating: null,
            stock_code: "",
            price: null,
            currency_code: "USD"
        };
        const model = new JSONModel(data);
        this.setModel(model, "form");
    }
    private validate(): boolean {
        const formValidator = new SimpleFormValidator();
        const vbox = this.formFragment[1] as VBox;
        const aggregations = vbox.getAggregation("items") as Control[];
        const simpleForm = aggregations[0] as SimpleForm;

        return formValidator.validate(simpleForm);
    }
}