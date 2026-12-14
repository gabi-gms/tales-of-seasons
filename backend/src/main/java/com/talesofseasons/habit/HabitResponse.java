package com.talesofseasons.habit;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Set;
import java.util.TreeSet;

public record HabitResponse(
        Long id,
        String name,
        Short priority,
        Short difficulty,
        LocalDate startDate,
        FrequencyUnit frequencyUnit,
        Integer frequencyInterval,
        Set<DayOfWeek> weekDays
) {

    static HabitResponse from(Habit habit) {
        return new HabitResponse(
                habit.getId(),
                habit.getName(),
                habit.getPriority(),
                habit.getDifficulty(),
                habit.getStartDate(),
                habit.getFrequencyUnit(),
                habit.getFrequencyInterval(),
                new TreeSet<>(habit.getWeekDays())
        );
    }
}