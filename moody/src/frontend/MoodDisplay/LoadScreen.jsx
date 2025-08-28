import {React, useEffect, useState} from 'react';
import './loading-bar.css'
function LoadScreen() {

  const imageStyle = {
  width: "60vh", // Adjust the image width as needed
  height: "auto", // Allow the image's aspect ratio to be maintained
  marginBottom: "-25vh",
  marginLeft: "57vh",
};

  let count = 0
  const responses = ["Loading tracks...", "Analyzing your tracks...", 
  "Judging Silently...", "You really listen to that??", "Anyways...",
  "Calling a psycologist...", "Almost there..."]
  const [tooltip, setTooltip] = useState("")
  let timeout = "1000"

  function setResponse() {
    setTimeout(() => {
        console.log("Delayed for 1 second.");
        setTooltip(responses[count % 7])
        count += 1
        if (count < 50) {
          setResponse()
        }
        timeout = (Math.random() * 10000 % 2000).toString()

      }, timeout);
  }
  useEffect(() => {
    setResponse()
  }, [])


    return (
      
    <div>
      {/* <img src={moodyImage} alt="Moody" style={imageStyle} /> */}
      <div class="center">
        
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
        <div class="wave"></div>
      </div>
      <div class="text">{tooltip}</div>
    </div>
    )
  }
  

export default LoadScreen;