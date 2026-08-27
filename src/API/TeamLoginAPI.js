const BASE_URL = "http://localhost:8085/api/team";

export const loginTeam = async (team) => {

  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(team),
  });

  if (!response.ok) {
    throw new Error("Invalid team name or password");
  }

  return await response.json();
};