const BASE_URL = "http://localhost:8085/api/team";

export const addTeam = async (team) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(team),
  });

  if (!response.ok) {
    throw new Error("Failed to add team");
  }

  return await response.json();
};