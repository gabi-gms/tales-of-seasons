import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Habit, HabitRequest } from '../models/habit';

@Injectable({ providedIn: 'root' })
export class HabitService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/habits';

  findAll(): Observable<Habit[]> {
    return this.http.get<Habit[]>(this.baseUrl);
  }

  findById(id: number): Observable<Habit> {
    return this.http.get<Habit>(`${this.baseUrl}/${id}`);
  }

  create(request: HabitRequest): Observable<Habit> {
    return this.http.post<Habit>(this.baseUrl, request);
  }

  update(id: number, request: HabitRequest): Observable<Habit> {
    return this.http.put<Habit>(`${this.baseUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
