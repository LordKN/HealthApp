import strengthImg from "../../assets/images/strength.jpg";
import { CalendarDays, Dumbbell } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function WorkoutCard({ workout }) {
  const navigate = useNavigate();

  const trainingDays = workout.days.filter(
    (day) => day.exercises.length > 0,
  ).length;

  const exerciseCount = workout.days.reduce(
    (total, day) => total + day.exercises.length,
    0,
  );
  return (
    <div
      className="workout-card"
      onClick={() => navigate(`/client/current-workout/${workout.id}`)}
    >
      <div className="workout-card-image">
        <img src={strengthImg} alt="Strength Cover" />
      </div>

      <div className="workout-card-body">
        <h3>{workout.name}</h3>
        <p>{workout.description}</p>

        <div className="workout-card-footer">
          <div className="workout-stat">
            <CalendarDays size={16} />
            <span>{trainingDays} days</span>
          </div>

          <div className="workout-stat">
            <Dumbbell size={16} />
            <span>{exerciseCount} exercises</span>
          </div>
        </div>
      </div>
    </div>
  );
}
