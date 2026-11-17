# Backend Guidelines

## Packages

- Organize packages by feature, not by layer.
- All code lives under the root package `com.talesofseasons`.
- Each feature has one package, named after its code name in the product vocabulary, in lowercase and singular: `habit`, `task`, `quest`.
- A feature package holds all of its classes: entity, repository, service, and controller.

## Class names

- Name classes after the feature, with the layer as a suffix: `Habit` (entity), `HabitRepository`, `HabitService`, `HabitController`.

## Database

- Name tables in plural snake_case: `habits`, `habit_week_days`.
- Name columns in singular snake_case: `start_date`, `frequency_unit`.
