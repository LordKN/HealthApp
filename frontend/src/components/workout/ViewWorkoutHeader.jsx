import { useNavigate } from "react-router-dom";

export default function ViewWorkoutHeader() {
  const navigate = useNavigate();
  return (
    <div className="view-workout-header">
      <div>
        <h1>My Workouts</h1>
        <p>
          Your saved workout plans. Create, manage, and keep track of your
          routines
        </p>
      </div>

      <div>
        <button
          className="create-workout-button"
          onClick={() => navigate("/client/workouts")}
        >
          Create Workout
        </button>
      </div>
    </div>
  );
}
