import {Routes} from '@angular/router';
import {StartPageComponent} from './start-page/start-page.component';
import {AuthGuard} from './core/auth.guard';
import {AppComponent} from './app.component';

export const routes: Routes = [
  { path: 'start', component: StartPageComponent },
  {
    path: '',
    component: AppComponent,
    canActivate: [AuthGuard],
  },
  { path: '**', redirectTo: 'start' },
];
