import WorkoutDays from "../../components/workout/WorkoutDays.jsx";
import WorkoutDetails from "../../components/workout/WorkoutDetails.jsx";
import WorkoutHeader from "../../components/workout/WorkoutHeader.jsx";
import { useState, useEffect } from "react";
import "../../assets/css/CreateWorkout.css";
import { useAuth } from "../../context/AuthContext.jsx";
import ExercisePicker from "../../components/workout/ExercisePicker.jsx";
import { createWorkout, getExercises } from "../../services/exerciseApi.js";
import SideBar from "./Sidebar.jsx";

export default function CreateWorkoutPage() {
  const [muscleId, setMuscleId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [equipmentId, setEquipmentId] = useState("");
  const [exerciseName, setExerciseName] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [exercises, setExercises] = useState([]);
  const { accessToken } = useAuth();
  const [exercisePage, setExercisePage] = useState(0);
  const [totalExercisePages, setTotalExercisePages] = useState(0);
  const [selectedDay, setSelectedDay] = useState(1);
  const [expandedDay, setExpandedDay] = useState(null);
  const [saving, setSaving] = useState(false);
  const [days, setDays] = useState([
    { dayNumber: 1, name: "", exercises: [] },
    { dayNumber: 2, name: "", exercises: [] },
    { dayNumber: 3, name: "", exercises: [] },
    { dayNumber: 4, name: "", exercises: [] },
    { dayNumber: 5, name: "", exercises: [] },
    { dayNumber: 6, name: "", exercises: [] },
    { dayNumber: 7, name: "", exercises: [] },
  ]);

  useEffect(() => {
    async function loadExercises() {
      try {
        const data = await getExercises(
          accessToken,
          exercisePage,
          exerciseName,
          categoryId,
          muscleId,
          equipmentId,
        );

        setExercises(data.content);
        setTotalExercisePages(data.totalPages);
        console.log("Exercise response:", data);
      } catch (error) {
        console.error("Failed to load exercises", error);
      }
    }
    loadExercises();
  }, [
    accessToken,
    exercisePage,
    exerciseName,
    categoryId,
    muscleId,
    equipmentId,
  ]);

  function handleSearch(searchName) {
    setExerciseName(searchName);
    setExercisePage(0); // Reset to first page on new search
  }

  function handleCategoryChange(newCategoryId) {
    setCategoryId(newCategoryId);
    setExercisePage(0); // Reset to first page on new category selection
  }

  function handleMuscleChange(newMuscleId) {
    setMuscleId(newMuscleId);
    setExercisePage(0); // Reset to first page on new muscle selection
  }

  function handleEquipmentChange(newEquipmentId) {
    setEquipmentId(newEquipmentId);
    setExercisePage(0); // Reset to first page on new equipment selection
  }

  function handleExpandDay(dayNumber) {
    setExpandedDay(expandedDay === dayNumber ? null : dayNumber);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const workoutDays = days.map((day) => ({
        dayNumber: day.dayNumber,
        name: day.name,
        exerciseIds: day.exercises.map((exercise) => exercise.id),
      }));

      const workout = {
        name: name,
        description: description,
        days: workoutDays,
      };

      await createWorkout(accessToken, workout);
      console.log("Workout saved successfully");
    } catch (error) {
      console.error("Failed to save workout", error);
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    // Reset all fields to their initial state
    setName("");
    setDescription("");
    setDays([
      { dayNumber: 1, name: "", exercises: [] },
      { dayNumber: 2, name: "", exercises: [] },
      { dayNumber: 3, name: "", exercises: [] },
      { dayNumber: 4, name: "", exercises: [] },
      { dayNumber: 5, name: "", exercises: [] },
      { dayNumber: 6, name: "", exercises: [] },
      { dayNumber: 7, name: "", exercises: [] },
    ]);
    setSelectedDay(1);
    setExpandedDay(null);
    setExercisePage(0);
    setExerciseName("");
    setCategoryId("");
    setMuscleId("");
    setEquipmentId("");
    setSaving(false);
  }

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function handleDayNameChange(dayNumber, newName) {
    setDays(
      days.map((day) =>
        day.dayNumber === dayNumber ? { ...day, name: newName } : day,
      ),
    );
  }

  function handleAddExercise(exercise) {
    console.log("Adding exercise:", exercise);
    setDays(
      days.map((day) =>
        day.dayNumber === selectedDay
          ? {
              ...day,
              exercises: day.exercises.some(
                (currentExercise) => currentExercise.id === exercise.id,
              )
                ? day.exercises
                : [...day.exercises, exercise],
            }
          : day,
      ),
    );
  }

  function handleRemoveExercise(dayNumber, exerciseId) {
    setDays(
      days.map((day) =>
        day.dayNumber === dayNumber
          ? {
              ...day,
              exercises: day.exercises.filter(
                (exercise) => exercise.id !== exerciseId,
              ),
            }
          : day,
      ),
    );
  }

  return (
    <div className="client-layout">
      <SideBar />
      <main className="create-workout-page">
        <WorkoutHeader
          onSave={handleSave}
          onCancel={handleCancel}
          saving={saving}
        />
        <WorkoutDetails
          name={name}
          description={description}
          onNameChange={handleNameChange}
          onDescriptionChange={handleDescriptionChange}
        />
        <div className="workout-builder">
          <WorkoutDays
            days={days}
            onDayNameChange={handleDayNameChange}
            selectedDay={selectedDay}
            onDaySelect={setSelectedDay}
            onDayExpand={handleExpandDay}
            expandedDay={expandedDay}
            onRemoveExercise={handleRemoveExercise}
          />
          <ExercisePicker
            exercises={exercises}
            page={exercisePage}
            totalPages={totalExercisePages}
            onPageChange={setExercisePage}
            onAddExercise={handleAddExercise}
            nameSearch={exerciseName}
            categoryId={categoryId}
            muscleId={muscleId}
            equipmentId={equipmentId}
            onSearchChange={handleSearch}
            onCategoryChange={handleCategoryChange}
            onMuscleChange={handleMuscleChange}
            onEquipmentChange={handleEquipmentChange}
          />
        </div>
      </main>
    </div>
  );
}
