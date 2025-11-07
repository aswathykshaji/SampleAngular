import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private userData: any = {};

  setUserData(data: any) {
    console.log("data",data)
    this.userData = data;
  }

  getUserData() {
    return this.userData;
  }
}
