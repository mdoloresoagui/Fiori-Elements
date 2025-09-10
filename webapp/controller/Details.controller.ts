import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import BaseController from "./BaseController";
import View from "sap/ui/core/mvc/View";

/**
 * @namespace com.logaligroup.books.controller 
 */

export default class Details extends BaseController {
    public onInit(): void | undefined {
        const router = this.getRouter();
        router.getRoute("RouteDetails")?.attachPatternMatched(this.onObjectMatched.bind(this));
    }

    private onObjectMatched(event: Route$PatternMatchedEvent): void {
        const arg = event.getParameter("arguments") as any;
        const id = arg.id;
        const view = this.getView() as View;

        view?.bindElement({
            path: `Library>/BooksSet(${id})`
        });
    }
}