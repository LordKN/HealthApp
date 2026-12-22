const API_BASE_URL = "http://localhost:8080/api";

export async function getAllWorkouts(accessToken) {
  const response = await fetch(`${API_BASE_URL}/workouts`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch workouts");
  }

  return response.json();
}
