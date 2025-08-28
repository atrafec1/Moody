import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./logos/moody.svg";
import Button from "@mui/material/Button";
import Navbar from "./Navbar";
import SearchPage from "./SearchPage"

function Authentication() {
  const navigate = useNavigate();

  function handleLogin() {
    const clientId = "bdaaf3d92e9f4b75a7e43f9212d46eea"; // Replace with your Spotify client ID
    const redirectUri = "http://localhost:3000/callback"; // Replace with your redirect URI
    const scopes = ['user-read-recently-played', 'user-read-private', 'user-read-email']
    const authorizationUrl = `https://accounts.spotify.com/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=${encodeURIComponent(scopes)}`;
    window.location.href = authorizationUrl;
    localStorage.setItem("access_token", "");
  }

  function handleSearch() {
    navigate('./search')
  }

  useEffect(() => {
    if (localStorage.getItem("access_token") !== null) {
      const urlFragment = window.location.hash.substring(1);
      const params = new URLSearchParams(urlFragment);
      const accessToken = params.get("access_token");
      localStorage.setItem("access_token", accessToken || "");
      navigate("/home");
    }
  });

  async function handleCallback() {
    if (localStorage.getItem("access_token") === null) {
      handleLogin();
    }
  }

  if (window.location.pathname === "/callback") {
    handleCallback();
    console.log("handling callback");
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-b from-yellow-400 to-purple-700">
      <Navbar handleLogin={handleLogin}></Navbar>
      <header className="Auth-header">
        <img src={logo} className="w-96 h-auto my-16" alt="logo" />
      </header>
      <p className="text-white text-center font-mono text-lg max-w-2xl mb-8">
        Tune into Your Emotions! 🎵 Log in with{" "}
        <span className="text-green-500">Spotify</span> and discover the mood behind your music.
      </p>
      <SearchPage> </SearchPage>
    </div>
  );
}

export default Authentication;
