import strengthImg from "../../assets/images/strength.jpg";
import { CalendarDays, Layers } from "lucide-react";

export default function WorkoutSummary({ workout }) {
  const trainingDays = workout.days.filter(
    (day) => day.exercises.length > 0,
  ).length;

  const exerciseCount = workout.days.reduce(
    (total, day) => total + day.exercises.length,
    0,
  );

  return (
    <div
      className="workout-summary"
      style={{ backgroundImage: `url(${strengthImg})` }}
    >
      <div className="workout-summary-stat">
        <CalendarDays size={36} />
        <span>{trainingDays} training days</span>
      </div>

      <div className="workout-summary-divider" />

      <div className="workout-summary-stat">
        <Layers size={36} />
        <span>{exerciseCount} exercises</span>
      </div>
    </div>
  );
}
