import { useEffect, useState } from "react";
import WorkoutCard from "./WorkoutCard";
import { getAllWorkouts } from "../../services/workoutApi";

export default function MyWorkouts({ accessToken }) {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    async function loadWorkouts() {
      const data = await getAllWorkouts(accessToken);
      setWorkouts(data);
    }

    if (accessToken) {
      loadWorkouts();
    }
  }, [accessToken]);

  return (
    <div className="workout-grid">
      {workouts.map((workout) => (
        <WorkoutCard key={workout.id} workout={workout} />
      ))}
    </div>
  );
}
