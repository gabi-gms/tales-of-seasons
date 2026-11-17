CREATE TABLE habits (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(100) NOT NULL,
    priority SMALLINT NOT NULL CHECK (priority BETWEEN 1 AND 5),
    difficulty SMALLINT NOT NULL CHECK (difficulty BETWEEN 1 AND 5),
    start_date DATE NOT NULL,
    frequency_unit VARCHAR(10) NOT NULL CHECK (frequency_unit IN ('DAY', 'WEEK')),
    frequency_interval INTEGER NOT NULL CHECK (frequency_interval >= 1),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE habit_week_days (
    habit_id BIGINT NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
    day_of_week VARCHAR(9) NOT NULL CHECK (day_of_week IN ('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY')),
    PRIMARY KEY (habit_id, day_of_week)
);