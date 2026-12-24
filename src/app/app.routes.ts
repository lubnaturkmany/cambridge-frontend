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

import { CenterLayout } from './center/center-layout/center-layout';
import { CenterDashboard } from './center/center-dashboard/center-dashboard';
import { ManageStudents } from './center/manage-students/manage-students';
import { ManageCourses } from './center/manage-courses/manage-courses';
import { AssociatedTrainers } from './center/associated-trainers/associated-trainers';

export const routes: Routes = [

  {
    path:'',
    component:PublicLayout,
    children: [
      { path: '' , component: Home, pathMatch: 'full' },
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
    path:'center',
    component: CenterLayout,
    children: [
      { path: '', component: CenterDashboard },
      { path: 'students', component: ManageStudents },
      { path: 'courses', component: ManageCourses },
      { path: 'trainers', component: AssociatedTrainers }
    ]
  },
  {
    path:'**',
    component:NotFound
  }
];
