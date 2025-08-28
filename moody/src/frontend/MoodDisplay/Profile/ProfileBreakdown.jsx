import React, { useState, useEffect } from "react";
import moodyImage from "../../logos/moody.svg"; 
import DropDownNavbar from "../../DropDownNavbar";
import Axios from "axios";
import PieChart from "./PieChart";
import TopArtistCard from "./TopArtistCard";
import Typography from '@mui/material/Typography';
import "./ProfileBreakdown.css"

function fetchMoods (userID, callback) {
  fetch('http://localhost:3001/getMood?id=' + userID, {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  },
})
.then(response => {
  if (response.ok) {
    // Handle successful response
    // console.log(response.json());
    return response.json()
  } else {
    // Handle error response
    console.error('Error executing function:', response.statusText);
  }
})
.then(data => {
  // Call the callback function with the fetched data
  callback(data);
})
.catch(error => {
  // Handle network or other errors
  console.error('Error executing function:', error.message);
});
}

function fetchArtists (userID, callback) {
  fetch('http://localhost:3001/getArtist?id=' + userID, {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  },
})
.then(response => {
  if (response.ok) {
    // Handle successful response
    // console.log(response.json());
    return response.json()
  } else {
    // Handle error response
    console.error('Error executing function:', response.statusText);
  }
})
.then(data => {
  // Call the callback function with the fetched data
  callback(data);
})
.catch(error => {
  // Handle network or other errors
  console.error('Error executing function:', error.message);
});
}

function setUserID() {
  const headers = {
    'Authorization': `Bearer ${localStorage.getItem("access_token")}`,
  };
  Axios.get("https://api.spotify.com/v1/me", {headers})
        .then(response => {
          setUserID(response.data.id)
          localStorage.setItem("user_id", response.data.id)
          console.log("USER ID: " + response.data.id)
        })
        .catch(error => {
    console.log("Error fetching userID")
  })
}


function ProfileBreakdown() {
  const [moods, setMoods] = useState([])
  const [artists, setArtists] = useState([])
  const refresh = false

  useEffect(() => {
    if (localStorage.getItem("user_id") === null) {
      setUserID()
    }
    fetchMoods(localStorage.getItem("user_id"), (data) => {
      // Update state with the fetched data
      setMoods(data);
    });
    fetchArtists(localStorage.getItem("user_id"), (data) => {
      // Update state with the fetched data
      console.log(data)
      setArtists(data);
    });

  }, [refresh])

    return (
        <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-b from-yellow-400 to-purple-700">
            <DropDownNavbar></DropDownNavbar>
            <img className="w-96 h-auto my-16" src={moodyImage} alt="Moody" />
            <div style={{margin: 50}}>
              <h2 className="text-5xl font-bold"> Your Profile Breakdown... </h2>
            </div>
            <div className="container">
              <div className="quadrant">
                <div>
                  <TopArtistCard items={artists} />
                </div>
              </div>
              <div className="quadrant">
                <Typography variant="h4" color="text.primary" style={{margin: 20}} gutterBottom>
                      Mood Chart
                  </Typography>
                <div style={{margin: 50}}>
                  <PieChart items={moods} />
                </div>
              </div>
              {/* <div className="quadrant"></div>
              <div className="quadrant"></div> */}
            </div>
{/*           
            <div style={{ display: 'flex', justifyContent: 'space-between', width: 1000 }}>
              <div>
                <TopArtistCard items={artists} />
              </div>
              <div style={{height: 600 }}>
                <PieChart items={moods} />
              </div>
            </div> */}
            
        </div>
    );
}

export default ProfileBreakdown;