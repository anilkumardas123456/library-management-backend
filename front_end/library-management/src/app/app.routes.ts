import { Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { BookList } from './books/book-list/book-list';
import { BookForm } from './books/book-form/book-form';

import { MemberList } from './members/member-list/member-list';
import { MemberForm } from './members/member-form/member-form';

import { Transactions } from './transactions/transaction-history/transaction-history';

export const routes: Routes = [

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'dashboard', component: Dashboard },
  { path: 'books', component: BookList },
  { path: 'books/add', component: BookForm },

  { path: 'members', component: MemberList },
  { path: 'members/add', component: MemberForm },

  { path: 'transactions', component: Transactions },

];