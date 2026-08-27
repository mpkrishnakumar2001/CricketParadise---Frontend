import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./TeamPlayerData.css";

import {
    getAllPlayers,
    updatePlayer,
    deletePlayer
} from "../API/TeamPlayerDataAPI";

const TeamPlayerData = () => {

    const navigate = useNavigate();

    const [players, setPlayers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [editingPlayer, setEditingPlayer] = useState(null);


    // GET ALL PLAYERS
    const loadPlayers = async () => {

        try {

            setLoading(true);

            const data = await getAllPlayers();

            setPlayers(data);

        } catch (error) {

            console.error(error);

            setError("Failed to load player data");

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadPlayers();

    }, []);


    // DELETE
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this player?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deletePlayer(id);

            alert("Player deleted successfully!");

            loadPlayers();

        } catch (error) {

            console.error(error);

            alert("Failed to delete player!");

        }

    };


    // EDIT
    const handleEdit = (player) => {

        setEditingPlayer({
            id: player.id,
            username: player.username,
            email: player.email,
            password: player.password
        });

    };


    // UPDATE
    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            await updatePlayer(
                editingPlayer.id,
                editingPlayer
            );

            alert("Player updated successfully!");
            setEditingPlayer(null);
            loadPlayers();

        } catch (error) {

            console.error(error);
            alert("Failed to update player!");

        }

    };


    if (loading) {

        return (
            <div className="player-data-page">
                <h1>PLAYER MANAGEMENT</h1>
                <p className="loading">Loading player data...</p>
            </div>
        );

    }


    if (error) {

        return (
            <div className="player-data-page">

                <h1>PLAYER MANAGEMENT</h1>

                <p className="error">
                    {error}
                </p>

                <button onClick={() => navigate("/Home")}>
                    Go To Login
                </button>

            </div>
        );

    }


    return (
    <div className="team-player-data-page">

        <h1>PLAYER MANAGEMENT</h1>

        {/* UPDATE FORM */}

        {editingPlayer && (

            <form
                className="team-edit-player-form"
                onSubmit={handleUpdate}
            >

                <h2>UPDATE PLAYER</h2>

                <label>
                    Username :
                </label>

                <input
                    type="text"
                    value={editingPlayer.username}
                    onChange={(e) =>
                        setEditingPlayer({
                            ...editingPlayer,
                            username: e.target.value
                        })
                    }
                    required
                />

                <label>
                    Email :
                </label>

                <input
                    type="email"
                    value={editingPlayer.email}
                    onChange={(e) =>
                        setEditingPlayer({
                            ...editingPlayer,
                            email: e.target.value
                        })
                    }
                    required
                />

                <label>
                    Password :
                </label>

                <input
                    type="text"
                    value={editingPlayer.password}
                    onChange={(e) =>
                        setEditingPlayer({
                            ...editingPlayer,
                            password: e.target.value
                        })
                    }
                    required
                />

                <button
                    className="team-update-btn"
                    type="submit"
                >
                    UPDATE
                </button>

                <button
                    className="team-cancel-btn"
                    type="button"
                    onClick={() => setEditingPlayer(null)}
                >
                    CANCEL
                </button>

            </form>

        )}


        {/* PLAYER TABLE */}

        <table className="team-player-table">

            <thead>

                <tr>

                    <th>ID</th>
                    <th>USERNAME</th>
                    <th>EMAIL</th>
                    <th>PASSWORD</th>
                    <th>ACTION</th>

                </tr>

            </thead>

            <tbody>

                {players.map((player) => (

                    <tr key={player.id}>

                        <td>
                            {player.id}
                        </td>

                        <td>
                            {player.username}
                        </td>

                        <td>
                            {player.email}
                        </td>

                        <td>
                            {player.password}
                        </td>

                        <td>

                            <button
                                className="team-edit-btn"
                                onClick={() =>
                                    handleEdit(player)
                                }
                            >
                                EDIT
                            </button>

                            <button
                                className="team-delete-btn"
                                onClick={() =>
                                    handleDelete(player.id)
                                }
                            >
                                DELETE
                            </button>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>


        {players.length === 0 && (
            <p>
                No players found.
            </p>
        )}

    </div>
);

};

export default TeamPlayerData;