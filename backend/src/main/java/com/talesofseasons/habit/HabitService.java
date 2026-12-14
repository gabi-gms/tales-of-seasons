package com.talesofseasons.habit;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class HabitService {

    private final HabitRepository habitRepository;

    public HabitService(HabitRepository habitRepository) {
        this.habitRepository = habitRepository;
    }

    @Transactional(readOnly = true)
    public List<HabitResponse> findAll() {
        return habitRepository.findAll().stream()
                .map(HabitResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public HabitResponse findById(Long id) {
        return HabitResponse.from(getHabit(id));
    }

    public HabitResponse create(HabitRequest request) {
        Habit habit = new Habit();
        applyRequest(habit, request);
        return HabitResponse.from(habitRepository.save(habit));
    }

    public HabitResponse update(Long id, HabitRequest request) {
        Habit habit = getHabit(id);
        applyRequest(habit, request);
        return HabitResponse.from(habit);
    }

    public void delete(Long id) {
        habitRepository.delete(getHabit(id));
    }

    private Habit getHabit(Long id) {
        return habitRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Hábito não encontrado"));
    }

    private void applyRequest(Habit habit, HabitRequest request) {
        habit.setName(request.name().strip());
        habit.setPriority(request.priority());
        habit.setDifficulty(request.difficulty());
        habit.setStartDate(request.startDate());
        habit.setFrequencyUnit(request.frequencyUnit());
        habit.setFrequencyInterval(request.frequencyInterval());
        habit.getWeekDays().clear();
        habit.getWeekDays().addAll(request.weekDays());
    }
}