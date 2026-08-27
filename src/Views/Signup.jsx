import React, { useState } from "react";
import "./Signup.css";

import { addPlayer } from "../API/PlayerAPI";
import { addTeam } from "../API/TeamAPI";

const Signup = () => {
  

  const [player, setPlayer] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [team, setTeam] = useState({
    name: "",
    password: ""
  });

  const handlePlayerSignup = async (e) => {
    e.preventDefault();

    try {
      const data = await addPlayer(player);

      console.log("Player saved:", data);
      alert("Player Signup Successful!");

    } catch (error) {
      console.error(error);
      alert("Player Signup Failed!");
    }
  };


  const handleTeamSignup = async (e) => {
    e.preventDefault();

    try {
      const data = await addTeam(team);

      console.log("Team saved:", data);
      alert("Team Signup Successful!");

    } catch (error) {
      console.error(error);
      alert("Team Signup Failed!");
    }
  };

  return (
    <div className="formshome">

      {/* PLAYER SIGNUP */}

      <form className="formplayersignup" onSubmit={handlePlayerSignup}>

  <h2>PLAYER SIGNUP</h2>

  <label htmlFor="playerusername">
    UserName :
  </label>

  <input
    type="text"
    id="playerusername"
    name="username"
    value={player.username}
    onChange={(e) =>
      setPlayer({
        ...player,
        [e.target.name]: e.target.value
      })
    }
    required
    placeholder="Enter Your Name"
  />

  <label htmlFor="playeremail">
    E-Mail :
  </label>

  <input
    type="email"
    id="playeremail"
    name="email"
    value={player.email}
    onChange={(e) =>
      setPlayer({
        ...player,
        [e.target.name]: e.target.value
      })
    }
    autoComplete="on"
    required
    placeholder="Enter Your E-mail"
  />

  <label htmlFor="playerpassword">
    Password :
  </label>

  <input
    type="password"
    id="playerpassword"
    name="password"
    value={player.password}
    onChange={(e) =>
      setPlayer({
        ...player,
        [e.target.name]: e.target.value
      })
    }
    required
    placeholder="Enter Your Password"
  />

  <button type="submit">
    Sign Up
  </button>

</form>


      {/* TEAM SIGNUP */}

      <form className="formteamsignup" onSubmit={handleTeamSignup}>

  <h2>TEAM SIGNUP</h2>

  <label htmlFor="teamname">
    Team Name :
  </label>

  <input
    type="text"
    id="teamname"
    name="teamname"
    value={team.teamname}
    onChange={(e) =>
      setTeam({
        ...team,
        [e.target.name]: e.target.value
      })
    }
    required
    placeholder="Enter Team Name"
  />

  <label htmlFor="teampassword">
    Password :
  </label>

  <input
    type="password"
    id="teampassword"
    name="password"
    value={team.password}
    onChange={(e) =>
      setTeam({
        ...team,
        [e.target.name]: e.target.value
      })
    }
    required
    placeholder="Enter Password"
  />

  <button type="submit">
    Sign Up
  </button>

</form>

    </div>
  );
};

export default Signup;