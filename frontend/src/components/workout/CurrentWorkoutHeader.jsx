import { useNavigate } from "react-router-dom";

export default function CurrentWorkoutHeader({ workout }) {
  const navigate = useNavigate();

  return (
    <div className="current-workout-header">
      <div>
        <h1>{workout.name}</h1>
        <p>{workout.description}</p>
      </div>

      <div>
        <button
          className="view-workout-button"
          onClick={() => navigate(`/client/edit-workout/${workout.id}`)}
        >
          Edit Workout
        </button>
      </div>
    </div>
  );
}
