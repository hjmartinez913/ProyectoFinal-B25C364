
import BaseController from "../BaseController";
import Event from "sap/ui/base/Event";
import ColumnListItem from "sap/m/ColumnListItem";
import ObjectListItem from "sap/m/ObjectListItem";
import List from "sap/m/List";
import { List$ItemClickEvent } from "sap/ui/webc/main/List";
import DynamicPage from "sap/f/DynamicPage";
import Panel from "sap/m/Panel";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 * @namespace com.logaligroup.pyrrhhapp.controller.report
 */
export default class ReportMaster extends BaseController {


    public onInit(): void {
    }

    public onNavToDetails(event: Event): void {

        const item = event.getSource() as ObjectListItem;
        const bindingContext = item.getBindingContext("zemployees");    //modelo
        const router = this.getRouter();

        let viewModel = this.getModel("view") as JSONModel;
        viewModel.setProperty("/layout", "TwoColumnsMidExpanded");-
        viewModel.setProperty("/detailFirstEmployee", "false");
        viewModel.setProperty("/detailSecondEmployee", "true");
        this.setModel(viewModel, "view");

        let eid = bindingContext?.getProperty("EmployeeId");
        let sid = bindingContext?.getProperty("SapId");
        router.navTo("RouteReportDetails", {
            eId: window.encodeURIComponent(eid),
            sId: window.encodeURIComponent(sid)
        });
    }

}