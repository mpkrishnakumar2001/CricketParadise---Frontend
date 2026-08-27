const BASE_URL = "http://localhost:8085/api/player";


// GET ALL PLAYERS
export const getAllPlayers = async () => {

    const response = await fetch(BASE_URL);

    if (!response.ok) {

        throw new Error("Failed to fetch players");

    }

    return await response.json();

};


// UPDATE PLAYER
export const updatePlayer = async (id, player) => {

    const response = await fetch(
        `${BASE_URL}/${id}`,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(player)
        }
    );

    if (!response.ok) {

        throw new Error("Failed to update player");

    }

    return await response.json();

};


// DELETE PLAYER
export const deletePlayer = async (id) => {

    const response = await fetch(
        `${BASE_URL}/${id}`,
        {
            method: "DELETE"
        }
    );

    if (!response.ok) {

        throw new Error("Failed to delete player");

    }

    return true;

};