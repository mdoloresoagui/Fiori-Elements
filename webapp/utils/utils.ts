import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Component from "../Component";
import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import Context from "sap/ui/model/odata/v4/Context";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import MessageBox from "sap/m/MessageBox";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";
import View from "sap/ui/core/mvc/View";
import { resolve } from "@sap/cds";

/**
 * @namespace com.logaligroup.books.utils
 */
export default class Utils {
    public copy(bindingContext: Context): object {
        let data = {
            bookCode: bindingContext.getProperty("bookCode"),
            title: bindingContext.getProperty("title"),
            description: bindingContext.getProperty("description"),
            author: bindingContext.getProperty("author"),
            category_ID: bindingContext.getProperty("category_ID"),
            language_code: bindingContext.getProperty("language_code"),
            publicationYear: bindingContext.getProperty("publicationYear"),
            rating: bindingContext.getProperty("rating"),
            stock_code: bindingContext.getProperty("stock_code"),
            price: bindingContext.getProperty("price"),
            currency_code: bindingContext.getProperty("currency_code")
        }
        return data;
    }
    public async crud(controller: Controller, action: string, bindingContext?: Context, model?: JSONModel): Promise<void | string> {
        const resourceBundle = <ResourceBundle>((controller.getOwnerComponent() as Component).getModel("i18n") as ResourceModel).getResourceBundle();
        const $this = this;

        if (action === 'create') {
            return await this._create(controller);
        }

        return new Promise((resolve, reject) => {
            MessageBox.confirm(resourceBundle.getText("question") || 'no text defined', {
                actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
                emphasizedAction: MessageBox.Action.OK,
                onClose: async function (sAction: string): Promise<void | string> {
                    if (sAction === MessageBox.Action.OK) {
                        switch (action) {
                            case 'update': await $this._update(controller, bindingContext, model); break;
                            case 'delete': await $this._delete(controller, bindingContext); break;
                        }
                        resolve();
                    }else{
                        reject();
                    }
                }
            })
        })
    }
    private refresh(controller: Controller): void {
        const model = (controller.getOwnerComponent() as Component).getModel("Library") as ODataModel;
        model.refresh();
    }
    private async _create(controller: Controller): Promise<string> {
        const model = (controller.getOwnerComponent() as Component).getModel("Library") as ODataModel;
        const bindList = model.bindList("/BooksSet") as ODataListBinding;
        const context = bindList.create() as Context;
        await context.created();
        this.refresh(controller);
        const id = context.getProperty("ID");
        return id;
    }
    private async _update(controller: Controller, bindingContext?: Context, model?: JSONModel): Promise<void> {
        const view = controller.getView() as View;
        const $this = this;
        view.setBusy(true);

        return new Promise(async (resolve, reject) => {
            try {
                await bindingContext?.setProperty("bookCode", model?.getProperty("/bookCode"));
                await bindingContext?.setProperty("title", model?.getProperty("/title"));
                await bindingContext?.setProperty("description", model?.getProperty("/description"));
                await bindingContext?.setProperty("author", model?.getProperty("/author"));
                await bindingContext?.setProperty("category_ID", model?.getProperty("/category_ID"));
                await bindingContext?.setProperty("language_code", model?.getProperty("/language_code"));
                await bindingContext?.setProperty("publicationYear", model?.getProperty("/publicationYear"));
                await bindingContext?.setProperty("rating", model?.getProperty("/rating"));
                await bindingContext?.setProperty("stock_code", model?.getProperty("/stock_code"));
                await bindingContext?.setProperty("price", model?.getProperty("/price"));
                await bindingContext?.setProperty("currency_code", model?.getProperty("/currency_code"));
                $this.refresh(controller);
                view.setBusy(false);
                resolve();
            } catch (err) {
                view.setBusy(false);
                reject();
            }
        })
    }
    private async _delete(controller: Controller, bindingContext?: Context): Promise<void> {
        const $this = this;
        const view = controller.getView() as View;
        view.setBusy(true);

        return new Promise (async (resolve,reject)=>{
            try{
                await bindingContext?.delete();
                $this.refresh(controller);
                view.setBusy(false);
                resolve();
            }catch(err){
                view.setBusy(false);
                reject();
            }
        })
    }
} 