import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectComponent } from './project/project.component';
import { AdminComponent } from './admin/admin.component';
import { TemplateComponent } from './template/template.component';
import { ProgramComponent } from './program/program.component';

const routes: Routes = [
   {path:'',component:DashboardComponent},
   {path:'dashboard',component:DashboardComponent},
   {path:'project',component:ProjectComponent,},
   {path:'home',component:HomeComponent},
   {path:'admin',component:AdminComponent},
   {path:'template',component:TemplateComponent},
   {path:'program' ,component:ProgramComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
