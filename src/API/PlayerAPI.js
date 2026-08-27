const BASE_URL = "http://localhost:8085/api/player";

export const addPlayer = async (player) => {
  const response = await fetch(BASE_URL, { method: "POST", headers: 
    {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(player),
  });

  if (!response.ok) {
    throw new Error("Failed to add player");
  }

  return await response.json();
};