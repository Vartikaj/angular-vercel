import { Routes } from '@angular/router';

export const routes: Routes = [
    {path:'user', loadComponent:()=>import(`./user/user.component`).then((c) => c.UserComponent)},
    {path:'admin', loadComponent:() => import(`./admin/admin.component`).then((c) => c.AdminComponent)}
];
