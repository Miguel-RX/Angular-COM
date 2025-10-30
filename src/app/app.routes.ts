import { Routes } from '@angular/router';
import { UserComponent } from './user/user.component';
import { UserAddComponent } from './user/user-add/user-add.component';
import { UserUpdateComponent } from './user/user-update/user-update.component';
import { UserListComponent } from './user/user-list/user-list.component';

export const routes: Routes = [
    {path: 'user', component: UserComponent},
    {path: 'user/add', component: UserAddComponent},
    {path: 'user/update/:id', component: UserUpdateComponent},
    {path: '', component: UserListComponent}

];
