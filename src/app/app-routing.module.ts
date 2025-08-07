import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Page404Component } from './layouts/page-404/page-404.component'; // Import the 404 component
import { AuthService } from './services/AuthService';

const routes: Routes = [
  // Redirect root to 'home'
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Home Routes
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'game/:id',
    loadComponent: () =>
      import('./home/games/game-detail/game-detail.component').then(
        (m) => m.GameDetailComponent
      ),
  },

  // Authentication Routes
  {
    path: 'login',
    loadComponent: () =>
      import('./layouts/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./layouts/register/register.component').then(
        (m) => m.RegisterComponent
      ),
  },

  // Profile Routes - Guarded by AuthService
  {
    path: 'profile',
    loadComponent: () =>
      import('./profile/profile.component').then((m) => m.ProfileComponent),
    canActivate: [AuthService],
  },
  {
    path: 'profile/:username',
    loadComponent: () =>
      import('./profile/profile.component').then((m) => m.ProfileComponent),
    canActivate: [AuthService],
  },

  // Friends Routes - Guarded by AuthService
  {
    path: 'friends',
    canActivate: [AuthService],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./friends/friends.component').then((m) => m.FriendsComponent),
      },
      {
        path: 'chat/:friendId',
        loadComponent: () =>
          import('./friends/chat/chat.component').then((m) => m.ChatComponent),
      },
      {
        path: 'accept-friend-request',
        loadComponent: () =>
          import(
            './friends/accept-friend-request/accept-friend-request.component'
          ).then((m) => m.FriendRequestsComponent),
      },
    ],
  },

  // Thread Routes - Guarded by AuthService
  {
    path: 'threads',
    loadComponent: () =>
      import('./thread/thread-list/thread-list.component').then(
        (m) => m.ThreadListComponent
      ),
    canActivate: [AuthService],
  },

  // Fallback and 404 Routes
  { path: '404', component: Page404Component },
  { path: '**', redirectTo: '404' }, // Wildcard route for a 404 page
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
