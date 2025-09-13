import BaseController from "../BaseController";
import Panel from "sap/m/Panel";
import Page from "sap/m/Page";
import View from "sap/ui/core/mvc/View";
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import JSONModel from "sap/ui/model/json/JSONModel";
import ObjectPageLayout from "sap/uxap/ObjectPageLayout";

/**
 * @namespace com.logaligroup.pyrrhhapp.controller.report
 */
export default class ReportDetails extends BaseController {

    //public _page : Page;

    public onInit(): void {
        const router = this.getRouter();
        router.getRoute("RouteReportDetails")?.attachBeforeMatched(this.onBindingContext.bind(this));
    }

    public onClosePress(): void {
        const viewModel = this.getModel("view") as JSONModel;
        viewModel.setProperty("/layout", "OneColumn");
        const router = this.getRouter();
        router.navTo("RouteReportMaster");
    }


    private onBindingContext(event: Route$PatternMatchedEvent): void {

        //reset del panel de incidencia
        //        this.removeAllContent();
        //reset del modelo form
        //      this.formModel();

        let viewModel = this.getModel("view") as JSONModel;

        let page1 = this.byId("detailFirstEmployee") as Page;
        let dfeStr = viewModel.getProperty("/detailFirstEmployee") as string;
        let dfe = (dfeStr === "true");
        page1.setProperty("visible", dfe);

        //let page2 = this.byId("detailSecondEmployee") as Page;
        let page2 = this.byId("detailSecondEmployee") as ObjectPageLayout;
        let dseStr = viewModel.getProperty("/detailSecondEmployee") as string;
        let dse = (dseStr === "true");
        page2.setProperty("visible", dse);

        //Seleccionando datos de un empleado
        let arg = event.getParameter("arguments") as any;
        let eid = arg.eId as string;
        let sid = arg.sId as string;
        let view = this.getView() as View;
        view.bindElement({
            model: "zemployees",
            path: `/Users(EmployeeId='${eid}',SapId='${sid}')`
        });



    }

}