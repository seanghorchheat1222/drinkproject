import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { AdddrinkComponent } from './components/adddrink/adddrink';
import { ViewdrinkComponent } from './components/viewdrink/viewdrink';

const routes: Routes = [

  {
   path: '',
   redirectTo: '/dashboard',
   pathMatch: 'full'
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'viewdrink',
    component: ViewdrinkComponent
  },
  {
    path: 'adddrink',
    component: AdddrinkComponent
  }


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
