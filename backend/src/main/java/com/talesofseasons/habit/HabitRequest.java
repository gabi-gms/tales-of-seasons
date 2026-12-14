package com.talesofseasons.habit;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Set;

public record HabitRequest(
        @NotBlank @Size(max = 100) String name,
        @NotNull @Min(1) @Max(5) Short priority,
        @NotNull @Min(1) @Max(5) Short difficulty,
        @NotNull LocalDate startDate,
        @NotNull FrequencyUnit frequencyUnit,
        @NotNull @Min(1) Integer frequencyInterval,
        Set<DayOfWeek> weekDays
) {

    public HabitRequest {
        weekDays = weekDays == null ? Set.of() : Set.copyOf(weekDays);
    }

    @AssertTrue(message = "Hábitos semanais precisam de pelo menos um dia, e hábitos diários não podem ter dias")
    public boolean isWeekDaysConsistent() {
        if (frequencyUnit == null) {
            return true;
        }
        return switch (frequencyUnit) {
            case WEEK -> !weekDays.isEmpty();
            case DAY -> weekDays.isEmpty();
        };
    }
}