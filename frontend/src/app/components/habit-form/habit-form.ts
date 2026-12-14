import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import {
  DAY_OF_WEEK_LABELS,
  DAYS_OF_WEEK,
  DayOfWeek,
  FrequencyUnit,
  HabitRequest,
} from '../../models/habit';
import { HabitService } from '../../services/habit.service';
import { formatLocalDate, parseLocalDate } from '../../utils/date';

function weekDaysRequiredForWeeks(group: AbstractControl): ValidationErrors | null {
  const frequencyUnit = group.get('frequencyUnit')?.value as FrequencyUnit;
  const weekDays = group.get('weekDays')?.value as DayOfWeek[];
  return frequencyUnit === 'WEEK' && weekDays.length === 0 ? { weekDaysRequired: true } : null;
}

@Component({
  selector: 'app-habit-form',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './habit-form.html',
  styleUrl: './habit-form.scss',
})
export class HabitForm implements OnInit {
  readonly id = input<string>();

  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly habitService = inject(HabitService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly levels = [1, 2, 3, 4, 5];
  protected readonly daysOfWeek = DAYS_OF_WEEK;
  protected readonly dayLabels = DAY_OF_WEEK_LABELS;
  protected readonly isEdit = computed(() => this.id() !== undefined);
  protected readonly saving = signal(false);

  protected readonly form = this.formBuilder.group(
    {
      name: ['', [Validators.required, Validators.maxLength(100)]],
      priority: [3, Validators.required],
      difficulty: [3, Validators.required],
      startDate: this.formBuilder.control<Date | null>(new Date(), Validators.required),
      frequencyUnit: this.formBuilder.control<FrequencyUnit>('DAY', Validators.required),
      frequencyInterval: [1, [Validators.required, Validators.min(1)]],
      weekDays: this.formBuilder.control<DayOfWeek[]>([]),
    },
    { validators: weekDaysRequiredForWeeks },
  );

  protected readonly frequencyUnit = toSignal(this.form.controls.frequencyUnit.valueChanges, {
    initialValue: this.form.controls.frequencyUnit.value,
  });

  constructor() {
    this.form.controls.frequencyUnit.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((frequencyUnit) => {
        if (frequencyUnit === 'DAY') {
          this.form.controls.weekDays.setValue([]);
        }
      });
  }

  ngOnInit(): void {
    const id = this.id();
    if (id === undefined) {
      return;
    }
    this.habitService.findById(Number(id)).subscribe({
      next: (habit) => {
        this.form.setValue({
          name: habit.name,
          priority: habit.priority,
          difficulty: habit.difficulty,
          startDate: parseLocalDate(habit.startDate),
          frequencyUnit: habit.frequencyUnit,
          frequencyInterval: habit.frequencyInterval,
          weekDays: habit.weekDays,
        });
      },
      error: () => {
        this.snackBar.open('Hábito não encontrado.', 'Fechar', { duration: 5000 });
        this.router.navigate(['/habitos']);
      },
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const request: HabitRequest = {
      name: value.name.trim(),
      priority: value.priority,
      difficulty: value.difficulty,
      startDate: formatLocalDate(value.startDate!),
      frequencyUnit: value.frequencyUnit,
      frequencyInterval: value.frequencyInterval,
      weekDays: value.weekDays,
    };

    const id = this.id();
    const save$ =
      id === undefined
        ? this.habitService.create(request)
        : this.habitService.update(Number(id), request);

    this.saving.set(true);
    save$.subscribe({
      next: () => {
        this.snackBar.open('Hábito salvo.', undefined, { duration: 3000 });
        this.router.navigate(['/habitos']);
      },
      error: () => {
        this.saving.set(false);
        this.snackBar.open('Não foi possível salvar o hábito.', 'Fechar', { duration: 5000 });
      },
    });
  }
}
