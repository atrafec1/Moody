import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./logos/moody.svg";
import Button from "@mui/material/Button";
import Navbar from "./Navbar";
import SearchPage from "./SearchPage"
import moodyImage from "./logos/moody.svg"; // Adjust the path to your "moody.svg" image
import DropDownNavbar from "./DropDownNavbar";


function Home() {
  const navigate = useNavigate();
  const [displayRecentMood, setDisplayRecentMood] = useState(false);

  const handleRecentMoodClick = () => {
    setDisplayRecentMood(true);
    console.log(localStorage.getItem("access_token") || "");
    navigate("/mood");
  };

  const handleProfileClick = () => {
    setDisplayRecentMood(false);
    navigate("/profile");
  };

  const handlePastMoodClick = () => {
    setDisplayRecentMood(false);
    navigate("/PastMoodsPage");
  };

  const handleSongRecMoodClick = () => {
    setDisplayRecentMood(false);
    navigate("/SongRecommendationsPage");
  };

  return (
    <div className="flex flex-col font-mono items-center justify-start min-h-screen bg-gradient-to-b from-yellow-400 to-purple-700">
      <DropDownNavbar> </DropDownNavbar>
      <header className="Auth-header">
        <img src={logo} className="w-96 h-auto my-16" alt="logo" />
      </header>
      <p className="text-white text-center text-lg max-w-2xl mb-8">
        Tune into Your Emotions! 🎵 
        <span className="text-green-500">Spotify</span> and discover the mood behind your music.
      </p>
      <button onClick={handleRecentMoodClick} className="mb-10 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:from-purple-600 hover:to-purple-800 transition duration-300"> Your Most Recent Mood! </button>
      <SearchPage> </SearchPage>
    </div>
  );
}

export default Home;
