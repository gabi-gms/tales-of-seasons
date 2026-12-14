import { Component, OnInit, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { DAY_OF_WEEK_LABELS, Habit } from '../../models/habit';
import { HabitService } from '../../services/habit.service';
import { ConfirmDialog, ConfirmDialogData } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-habit-list',
  imports: [RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './habit-list.html',
  styleUrl: './habit-list.scss',
})
export class HabitList implements OnInit {
  private readonly habitService = inject(HabitService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly habits = signal<Habit[]>([]);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    this.habitService.findAll().subscribe({
      next: (habits) => {
        this.habits.set(habits);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.snackBar.open('Não foi possível carregar os hábitos.', 'Fechar', { duration: 5000 });
      },
    });
  }

  protected frequencyLabel(habit: Habit): string {
    const interval = habit.frequencyInterval;
    if (habit.frequencyUnit === 'DAY') {
      return interval === 1 ? 'Todo dia' : `A cada ${interval} dias`;
    }
    const weeks = interval === 1 ? 'Toda semana' : `A cada ${interval} semanas`;
    const days = habit.weekDays.map((day) => DAY_OF_WEEK_LABELS[day]).join(', ');
    return `${weeks}: ${days}`;
  }

  protected remove(habit: Habit): void {
    const data: ConfirmDialogData = {
      title: 'Remover hábito',
      message: `Remover "${habit.name}"? Isso não pode ser desfeito.`,
      confirmLabel: 'Remover',
    };
    this.dialog
      .open(ConfirmDialog, { data })
      .afterClosed()
      .subscribe((confirmed) => {
        if (confirmed) {
          this.delete(habit);
        }
      });
  }

  private delete(habit: Habit): void {
    this.habitService.delete(habit.id).subscribe({
      next: () => {
        this.habits.update((habits) => habits.filter((item) => item.id !== habit.id));
        this.snackBar.open('Hábito removido.', undefined, { duration: 3000 });
      },
      error: () => {
        this.snackBar.open('Não foi possível remover o hábito.', 'Fechar', { duration: 5000 });
      },
    });
  }
}
