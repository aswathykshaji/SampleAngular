import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CustomerviewComponent } from './customerview/customerview.component';
import { CustomerregisterComponent } from './customerregister/customerregister.component';
@NgModule({
  declarations: [
    AppComponent,
    CustomerviewComponent,
    CustomerregisterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
