import { Injectable } from "@angular/core";
import { Router, RouterEvent, RouterModule } from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class MasterService {


    public headerHeight: number = 0;


    constructor(private router: Router) {

  }


  setHeaderMenuHeight(header: number) {
    this.headerHeight = header;
  }






    logout() {
    // اینجا می‌تونی سرویس Auth بزنی یا توکن رو پاک کنی
    localStorage.clear();
    sessionStorage.clear();
    // بعد ریدایرکت به صفحه لاگین
    this.router.navigate(['/login']);
  }
}