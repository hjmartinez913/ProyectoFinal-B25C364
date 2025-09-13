import Controller from "sap/ui/core/mvc/Controller";
import Router from "sap/ui/core/routing/Router";
import UIComponent from "sap/ui/core/UIComponent";
import Model from "sap/ui/model/Model";
import View from "sap/ui/core/mvc/View";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import History from "sap/ui/core/routing/History";
import JSONModel from "sap/ui/model/json/JSONModel";
/**
 * @namespace com.logaligroup.pyrrhhapp.controller
 */
export default class BaseController extends Controller {

    public getRouter(): Router {
        return (this.getOwnerComponent() as UIComponent).getRouter();
    }

    public getRouterFor(): Router {
        return UIComponent.getRouterFor(this);
    }

    public getModel(name: string): Model {
        return (this.getView() as View)?.getModel(name) as Model;
    }

    public setModel(model: JSONModel, name: string): View | undefined {
        return (this.getView() as View)?.setModel(model, name);
    }

    public getResourceBundle(): ResourceBundle {
        const resourceModel = (this.getOwnerComponent() as UIComponent).getModel("i18n") as ResourceModel;
        return resourceModel.getResourceBundle() as ResourceBundle;
    }

    public onNavToBack(): void {
        let sPreviousHash = History.getInstance().getPreviousHash();

        if (sPreviousHash !== undefined) {
            window.history.go(-1);
        } else {
            this.getRouter().navTo("RouteMain", {}, true);
        }
    }
}