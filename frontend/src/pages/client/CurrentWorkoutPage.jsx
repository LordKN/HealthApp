import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getWorkoutById } from "../../services/workoutApi";
import CurrentWorkoutHeader from "../../components/workout/CurrentWorkoutHeader";
import WorkoutSummary from "../../components/workout/WorkoutSummary";
import "../../assets/css/CurrentWorkout.css";
import Sidebar from "./Sidebar";
import CurrentWorkoutDays from "../../components/workout/CurrentWorkoutDays";

export default function CurrentWorkoutPage() {
  const { id } = useParams();
  const { accessToken } = useAuth();

  const [workout, setWorkout] = useState(null);

  useEffect(() => {
    async function loadWorkout() {
      const data = await getWorkoutById(accessToken, id);
      setWorkout(data);
    }

    if (accessToken) {
      loadWorkout();
    }
  }, [accessToken, id]);

  if (!workout) {
    return <p>Loading Workout...</p>;
  }

  return (
    <div className="client-layout">
      <Sidebar />
      <main className="current-workout-page">
        <CurrentWorkoutHeader workout={workout} />
        <WorkoutSummary workout={workout} />
        <CurrentWorkoutDays days={workout.days} />
      </main>
    </div>
  );
}
