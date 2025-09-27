import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsComponent } from './components/products/products.component';
import { CustomersComponent } from './components/customers/customers.component';
import { AddProductComponent } from './components/add-product/add-product.component';
import { LoginComponent } from './components/login/login.component';
import { AdminTemplateComponent } from './components/admin-template/admin-template.component';
import { AuthenticateGuardGuard } from './guards/authenticate-guard.guard';
import { EditProductComponent } from './components/edit-product/edit-product.component';

const routes: Routes = [
  {path:"",component:LoginComponent},
  {path:"login",component:LoginComponent},
  {path:"admin",component:AdminTemplateComponent, canActivate:[AuthenticateGuardGuard],children:[
    {path:"products",component:ProductsComponent},
    {path:"customers",component:CustomersComponent},
    {path:"addProduct",component:AddProductComponent},
    {path:"editProduct/:id",component:EditProductComponent},
  ]},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
