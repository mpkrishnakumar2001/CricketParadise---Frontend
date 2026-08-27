import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

import { loginPlayer } from "../API/PlayerLoginAPI";
import { loginTeam } from "../API/TeamLoginAPI";

const HOME = () => {

  const navigate = useNavigate();

  // PLAYER LOGIN DATA
  const [player, setPlayer] = useState({
    username: "",
    email: "",
    password: ""
  });

  // TEAM LOGIN DATA
  const [team, setTeam] = useState({
    teamname: "",
    password: ""
  });

  // PLAYER INPUT
  const handlePlayerChange = (e) => {
    setPlayer({
      ...player,
      [e.target.name]: e.target.value
    });

  };

  // TEAM INPUT
  const handleTeamChange = (e) => {

    setTeam({
      ...team,
      [e.target.name]: e.target.value
    });

  };

  // PLAYER LOGIN
  const handlePlayerLogin = async (e) => {

    e.preventDefault();

    try {

      const data = await loginPlayer(player);
      console.log("Player Login Successful:", data);
      alert("Player Login Successful!");
      navigate("/playerdata", {
      state: {
      player: data
  }
});

    } catch (error) {
      console.error(error);
      alert("Invalid Player Username, Email or Password!");

    }

  };

  // TEAM LOGIN
 const handleTeamLogin = async (e) => {
  e.preventDefault();

  console.log("Sending Team Login:", team);

  try {
    const data = await loginTeam(team)
    console.log("Team Login Successful:", data);
    alert("Team Login Successful!");
    navigate("/teamplayerdata");
  } catch (error) {
    console.error(error);

    alert("Invalid Team Name or Password!");
  }
};

  return (
    <div className="formshome">

      {/* PLAYER LOGIN */}

      <form
        className="formplayerlogin" onSubmit={handlePlayerLogin} >

        <h2>PLAYER LOGIN</h2>

        <label htmlFor="playerusername"> UserName : </label>

        <input
          type="text"
          id="playerusername"
          name="username"
          value={player.username}
          onChange={handlePlayerChange}
          required
          placeholder="Enter Your Name"
        />

        <label htmlFor="playeremail"> E-Mail : </label>

        <input
          type="email"
          id="playeremail"
          name="email"
          value={player.email}
          onChange={handlePlayerChange}
          autoComplete="on"
          required
          placeholder="Enter Your E-mail"
        />

        <label htmlFor="playerpassword"> Password : </label>

        <input
          type="password"
          id="playerpassword"
          name="password"
          value={player.password}
          onChange={handlePlayerChange}
          required
          placeholder="Enter Your Password"
        />

        <button type="submit"> Login </button>

      </form>

      {/* TEAM LOGIN */}

      <form className="formteamlogin" onSubmit={handleTeamLogin}
>

  <h2>TEAM LOGIN</h2>

  <label htmlFor="teamname"> Team Name : </label>

  <input
    type="text"
    id="teamname"
    name="teamname"
    value={team.teamname}
    onChange={handleTeamChange}
    required
    placeholder="Enter Team Name"
  />

  <label htmlFor="teampassword"> Password : </label>

  <input
    type="password"
    id="teampassword"
    name="password"
    value={team.password}
    onChange={handleTeamChange}
    required
    placeholder="Team Password"
  />

  <button type="submit">Login</button>

</form>

    </div>
  );
};

export default HOME;