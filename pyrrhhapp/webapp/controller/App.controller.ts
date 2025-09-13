
import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 * @namespace com.logaligroup.pyrrhhapp.controller
 */
export default class App extends BaseController {

    /*eslint-disable @typescript-eslint/no-empty-function*/

    public onInit(): void {
        this.loadView();
    }
    
    private loadView(): void {
        const data = {
            layout: "OneColumn",//"TwoColumnsMidExpanded", //"OneColumn"
            detailFirstEmployee: "true",
            detailSecondEmployee: "false"

        }
        const model = new JSONModel(data);
        this.setModel(model, "view");
        console.log(model);
    }

}