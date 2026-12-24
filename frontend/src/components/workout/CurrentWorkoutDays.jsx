import { useState } from "react";

export default function CurrentWorkoutDays({ days }) {
  const [expandedDay, setExpandedDay] = useState(1);

  function handleDayExpand(dayNumber) {
    setExpandedDay((prev) => (prev === dayNumber ? null : dayNumber));
  }

  return (
    <div className="workout-days-list">
      {days.map((day) => (
        <div className="workout-day">
          <div className="workout-day-header">
            <span className="day-number">Day {day.dayNumber}</span>
            <span className="exercise-count">
              {day.exercises.length} exercises
            </span>

            <button
              type="button"
              className="day-expand-button"
              onClick={(e) => {
                e.stopPropagation();
                handleDayExpand(day.dayNumber);
              }}
            >
              {expandedDay === day.dayNumber ? "▲" : "▼"}
            </button>
          </div>

          {expandedDay === day.dayNumber && (
            <div className="day-exercises">
              {day.exercises.map((exercise) => (
                <div key={exercise.id} className="day-exercise">
                  {exercise.exerciseImageUrl && (
                    <img src={exercise.exerciseImageUrl} alt={exercise.name} />
                  )}

                  <div className="day-exercise-info">
                    <h4>{exercise.name}</h4>

                    <div className="day-exercise-muscles">
                      {exercise.primaryMuscles.map((muscle) => (
                        <span key={muscle.id}>{muscle.name}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
