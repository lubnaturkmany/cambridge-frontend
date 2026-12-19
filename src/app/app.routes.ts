import { Routes } from '@angular/router';

import { PublicLayout } from './public-layout/public-layout';
import { Home } from './home/home';
import { TrainingCenters } from './training-centers/training-centers';
import { Trainers } from './trainers/trainers';
import { NotFound } from './not-found/not-found';

import { AdminLayout } from './admin-layout/admin-layout';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { ManageCenters } from './manage-centers/manage-centers';
import { ManageTrainers } from './manage-trainers/manage-trainers';


export const routes: Routes = [

  {
    path:'',
    component:PublicLayout,
    children: [
      { path: '' , component: Home },
      { path:'training-centers', component:TrainingCenters},
      { path:'trainers', component:Trainers },
    ]
  },
  
  {
    path:'admin',
    component:AdminLayout,
    children: [
      { path: '', component: AdminDashboard },
      { path:'centers', component: ManageCenters },
      { path:'trainers', component: ManageTrainers }
    ]
  },
  {
    path:'**',
    component:NotFound
  }
];
