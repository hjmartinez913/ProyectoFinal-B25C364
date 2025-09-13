import BaseController from "./BaseController";
import { GenericTile$PressEvent } from "sap/m/GenericTile";

/**
 * @namespace com.logaligroup.pyrrhhapp.controller
 */
export default class Main extends BaseController {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {

    }

    public onNavToProcessCreate(event: GenericTile$PressEvent): void {
        //console.log(this.getRouter());
        //console.log("---u--")
        this.getRouter().navTo("RouteCreateMaster");
    }

    public onNavToProcessReport(event: GenericTile$PressEvent): void {
        this.getRouter().navTo("RouteReportMaster");
    }

    public onNavToProcessSignature(event: GenericTile$PressEvent): void {
        this.getRouter().navTo("RouteSignatureMaster");
    }
}