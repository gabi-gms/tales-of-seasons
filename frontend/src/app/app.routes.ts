import { Routes } from '@angular/router';
import { HabitForm } from './components/habit-form/habit-form';
import { HabitList } from './components/habit-list/habit-list';

export const routes: Routes = [
  { path: '', redirectTo: 'habitos', pathMatch: 'full' },
  { path: 'habitos', component: HabitList, title: 'Hábitos' },
  { path: 'habitos/novo', component: HabitForm, title: 'Novo hábito' },
  { path: 'habitos/:id/editar', component: HabitForm, title: 'Editar hábito' },
];
