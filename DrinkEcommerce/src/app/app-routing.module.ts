import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './components/main/main';
import { CartComponent } from './components/cart/cart';
import { ViewComponent } from './components/view/view';
import { ViewprofileComponent } from './components/viewprofile/viewprofile';

const routes: Routes = [
 {
  path: '',
  component: MainComponent, 
  pathMatch: 'full'
 },
 {
  path: 'cart',
  component: CartComponent
 },
 {
  path: 'view/:id',
  component: ViewComponent
 },
 {
  path: 'viewprofile/:id',
  component: ViewprofileComponent
 }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
