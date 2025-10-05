import Control from "sap/ui/core/Control";
import BaseController from "./BaseController";
import { FilterBar$SearchEvent, FilterBar$CancelEvent, FilterBar$ClearEvent } from "sap/ui/comp/filterbar/FilterBar";
import Input from "sap/m/Input";
import ComboBox from "sap/m/ComboBox";
import Select from "sap/m/Select";
import RatingIndicator from "sap/m/RatingIndicator";
import RangeSlider from "sap/m/RangeSlider";
import FilterOperator from "sap/ui/model/FilterOperator";
import Filter from "sap/ui/model/Filter";
import Table from "sap/m/Table";
import ListBinding from "sap/ui/model/ListBinding";
import Event from "sap/ui/base/Event";
import ColumnListItem from "sap/m/ColumnListItem";
import Context from "sap/ui/model/odata/v4/Context";
import JSONModel from "sap/ui/model/json/JSONModel";
import Utils from "../utils/utils";

/**
 * @namespace com.logaligroup.books.controller
 */
export default class Master extends BaseController {
    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {

    };
    public onFilterSearch(event: FilterBar$SearchEvent): void {
        const controls = event.getParameter("selectionSet") as Control[];
        const bookCode = (controls[0] as Input).getValue();
        const category = (controls[1] as ComboBox).getSelectedKey();
        const language = (controls[2] as ComboBox).getSelectedKey();
        const year = (controls[3] as ComboBox).getSelectedKey();
        const stock = (controls[4] as Select).getSelectedKey();
        const rating = (controls[5] as RatingIndicator).getValue();
        const price = (controls[6] as RangeSlider);
        const min = price.getValue();
        const max = price.getValue2();

        const aFilters = [];
        if (bookCode) {
            aFilters.push(new Filter({
                filters: [
                    new Filter("bookCode", FilterOperator.Contains, bookCode),
                    new Filter("title", FilterOperator.Contains, bookCode)
                ],
                and: false
            }))
        }
        if (category) {
            aFilters.push(new Filter("category_ID", FilterOperator.EQ, category));
        }
        if (language) {
            aFilters.push(new Filter("language_code", FilterOperator.EQ, language));
        }
        if (year) {
            aFilters.push(new Filter("publication_year", FilterOperator.EQ, year));
        }
        if (stock) {
            aFilters.push(new Filter("stock_code", FilterOperator.EQ, stock));
        }
        if (rating) {
            aFilters.push(new Filter("rating", FilterOperator.BT, rating.toFixed(2), (rating + 0.99).toFixed(2)));
        }
        if (max) {
            aFilters.push(new Filter("price", FilterOperator.BT, min, max));
        }

        this.applyFilters(aFilters);

    }
    public onPressClear(event: FilterBar$ClearEvent): void {
        const controls = event.getParameter("selectionSet") as Control[];
        (controls[0] as Input).setValue("");
        (controls[1] as ComboBox).setSelectedKey("");
        (controls[2] as ComboBox).setSelectedKey("");
        (controls[3] as ComboBox).setSelectedKey("");
        (controls[4] as Select).setSelectedKey("");
        (controls[5] as RatingIndicator).setValue("");

        const price = (controls[6] as RangeSlider);
        price.setValue(0, {});
        price.setValue2(100);

        this.applyFilters([]);
    }
    public applyFilters(filter: Filter[]): void {
        const table = this.byId("tableBooks") as Table;
        const binding = table.getBinding("items") as ListBinding;
        binding.filter(filter);
    }
    public onNavDetails(event: Event): void {
        const item = event.getSource() as ColumnListItem;
        const bindingContext = item.getBindingContext("Library") as Context;
        const id = bindingContext.getProperty("ID") as string;
        const viewModel = this.getModel("view") as JSONModel;
        viewModel.setProperty("/layout", "TwoColumnsMidExpanded");

        const router = this.getRouter();
        router.navTo("RouteDetails", { id: id, action: 'edit' });
    }
    public async handleCreate(): Promise<void> {
        const utils = new Utils();
        const id = await utils.crud(this, 'create');
        const viewModel = this.getModel("view") as JSONModel;
        viewModel.setProperty("/layout", 'TwoColumnsMidExpanded');

        const router = this.getRouter();
        router.navTo("RouteDetails", {
            id: id,
            action: 'create'
        });
    }
}