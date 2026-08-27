const BASE_URL = "http://localhost:8085/api/player";

export const getAllPlayers = async () => {

  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch players");
  }

  return await response.json();
};