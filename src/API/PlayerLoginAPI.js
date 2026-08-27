const BASE_URL = "http://localhost:8085/api/player";

export const loginPlayer = async (player) => {

  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json",
    },
    body: JSON.stringify(player),
  });

  if (!response.ok) {
    throw new Error("Invalid username/email or password");
  }

  return await response.json();
};