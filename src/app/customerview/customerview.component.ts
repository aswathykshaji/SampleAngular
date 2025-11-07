import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../service.service';

@Component({
  selector: 'app-customerview',
  templateUrl: './customerview.component.html',
  styleUrls: ['./customerview.component.scss']
})
export class CustomerviewComponent implements OnInit {

  userData: any;

  constructor(private service: ServiceService) {}

  ngOnInit(): void {
    this.userData = this.service.getUserData();
  }

}
