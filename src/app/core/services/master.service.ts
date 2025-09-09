import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class MasterService {


    public headerHeight: number = 0;


    constructor() {

  }


  setHeaderMenuHeight(header: number) {
    this.headerHeight = header;
  }
}