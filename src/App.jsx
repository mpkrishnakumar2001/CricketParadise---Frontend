import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

import HOME from "./Views/Home";
import Front from "./Views/Front";
import "./App.css";
import Aside from "./Views/Aside";
import Signup from "./Views/Signup";

import PlayerData from "./Views/PlayerData";
import TeamPlayerData from "./Views/TeamPlayerData";

const App = () => {
  return (
    <div className="thebody">

      <Router>

        <header className="navbars">

          <div className="logo">
            CRICKET PARADISE
          </div>

          <nav>
            <ul>
              <li><Link to="/">HOME</Link></li>
              <li><Link to="/Home">LOGIN</Link></li>
              <li><Link to="/Signup">SIGNUP</Link></li>
              <li><Link to="/news">NEWS</Link></li>
              <li><Link to="/updates">UPDATES</Link></li>
              <li><Link to="/other-leagues">OTHER LEAGUES</Link></li>
            </ul>
          </nav>

        </header>

        <div className="content">

          <Aside direction="down" />

<main className="main">

    <Routes>
        <Route path="/" element={<Front />} />
        <Route path="/Home" element={<HOME />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/playerdata" element={<PlayerData />} />
        <Route path="/teamplayerdata" element={<TeamPlayerData />}
/>

    </Routes>

</main>

<Aside direction="up" />

        </div>

      </Router>

      <footer className="footer">
        &copy; All Copyrights Not Reserved   |   Project Done By : KrishnaKumar M.P
      </footer>

    </div>
  );
};

export default App; 