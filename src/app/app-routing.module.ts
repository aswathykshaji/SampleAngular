import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerviewComponent } from './customerview/customerview.component';
import { AppComponent } from './app.component';
import { CustomerregisterComponent } from './customerregister/customerregister.component';

const routes: Routes = [
  { path: 'register', component: CustomerregisterComponent },
  { path: 'customerview', component: CustomerviewComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
