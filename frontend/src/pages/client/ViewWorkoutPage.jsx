import { useState } from "react";

import Sidebar from "./Sidebar.jsx";
import ViewWorkoutHeader from "../../components/workout/ViewWorkoutHeader";
import WorkoutTabs from "../../components/workout/WorkoutTabs.jsx";
import MyWorkouts from "../../components/workout/MyWorkouts.jsx";
import WorkoutTemplates from "../../components/workout/WorkoutTemplates.jsx";
import "../../assets/css/ViewWorkout.css";
import { useAuth } from "../../context/AuthContext.jsx";

export default function ViewWorkoutPage() {
  const [activeTab, setActiveTab] = useState("workouts");
  const { accessToken } = useAuth();

  return (
    <div className="client-layout">
      <Sidebar />
      <main className="view-workout-page">
        <ViewWorkoutHeader />
        <WorkoutTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab == "workouts" && <MyWorkouts accessToken={accessToken} />}
        {activeTab == "templates" && <WorkoutTemplates />}
      </main>
    </div>
  );
}
