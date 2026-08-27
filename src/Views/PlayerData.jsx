import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./PlayerData.css";

import { getAllPlayers } from "../API/PlayerDataAPI";

const PlayerData = () => {

  const navigate = useNavigate();

  const [players, setPlayers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    const loadPlayers = async () => {

      try {

        const data = await getAllPlayers();

        console.log("All Players:", data);

        setPlayers(data);

      } catch (error) {

        console.error(error);

        setError("Failed to load player data");

      } finally {

        setLoading(false);

      }

    };

    loadPlayers();

  }, []);


  if (loading) {
    return (
      <div className="player-data-page">
        <h1>PLAYER DETAILS</h1>
        <p className="loading">Loading player data...</p>
      </div>
    );
  }


  if (error) {
    return (
      <div className="player-data-page">

        <h1>PLAYER DETAILS</h1>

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
    <div className="player-data-page">

      <h1>ALL PLAYER DETAILS</h1>

      <table className="player-table">

        <thead>

          <tr>
            <th>ID</th>
            <th>USERNAME</th>
            <th>EMAIL</th>
            <th>PASSWORD</th>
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

            </tr>

          ))}

        </tbody>

      </table>


      {players.length === 0 && (
        <p>No players found.</p>
      )}

    </div>
  );
};

export default PlayerData;