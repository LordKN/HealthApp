import "../../assets/css/WorkoutTabs.css";

export default function WorkoutTabs({ activeTab, setActiveTab }) {
  return (
    <div className="workout-tabs">
      <button
        className={activeTab == "workouts" ? "active" : ""}
        onClick={() => setActiveTab("workouts")}
      >
        My Workouts
      </button>

      <button
        className={activeTab == "templates" ? "active" : ""}
        onClick={() => setActiveTab("templates")}
      >
        Templates
      </button>
    </div>
  );
}
