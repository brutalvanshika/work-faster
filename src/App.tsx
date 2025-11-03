import React, { useState, useEffect, use} from 'react';
import logo from './logo.svg';
import './App.css';

import playImg from "./assets/play.png";
import resetImg from "./assets/reset.png";
import workBtnClicked from "./assets/work-clicked.png";
import workBtn from "./assets/work.png";
import breakBtnClicked from "./assets/break-clicked.png";
import breakBtn from "./assets/break.png";
import idleGif from "./assets/idle.gif";
import workGif from "./assets/work.gif";
import breakGif from "./assets/break.gif";
import meowSound from "./assets/meow.mp3";
import closeBtn from "./assets/close.png";

function App() {

  const [timeleft, setTimeleft] = React.useState(25*60); 
  const [isRunning, setIsRunning] = React.useState(false);
  const [breakButtonImage, setBreakButtonImage] = React.useState(breakBtn);
  const [workButtonImage, setWorkButtonImage] = React.useState(workBtn);
  const [gifImage, setGifImage] = React.useState(idleGif);
  const [isBreak, setIsBreak] = React.useState(false);
  const [encouragement, setEncouragement] = React.useState("");
  const [image, setImage] = React.useState(playImg);
  const meowAudio = new Audio(meowSound);

  const cheerMessages = [
    "You Can do it!",
    "I believe in you!",
    "You're amazing!",
    "Keep going!",
    "Stay focused!"
  ];

  const breakMessages = [
    "Stay hydrated!",
    "Snacks, maybe?",
    "Text me!",
    "I love you <3!",
    "Stretch your legs!"
  ];
//encouragement messages updater
  useEffect(() => {
    let messageInterval: NodeJS.Timeout;

    if (isRunning) {
      const messages = isBreak ? breakMessages : cheerMessages;
      setEncouragement(messages[0]); //set first message initially

      let index = 1;

      messageInterval = setInterval(() => {
        setEncouragement(messages[index]);
        index = (index + 1) % messages.length;
      }, 4000);
    } else {
      setEncouragement("");
    }

    return () => clearInterval(messageInterval);
  }, [isRunning, isBreak]);

//Countdown timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && timeleft > 0) {
      timer = setInterval( () => {
        setTimeleft((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning, timeleft]);

// set initial switch mode to false
  useEffect(() => {
    switchMode(false);
  }, []);
//
// meow sound
  useEffect(() => {
    if (timeleft === 0 && isRunning) {
        meowAudio.play().catch(err => {
            console.error("Audio playback failed:", err);
        }); 
        setIsRunning(false); //Optional: auto-stop timer
        setImage(playImg); // Reset to play button
        setGifImage(idleGif); // Reset to idle gif
        setTimeleft(isBreak ? 5 * 60 : 25 * 60); // Reset timer based on mode
    }
}, [timeleft]);


  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${secs}`;
  };

  const switchMode = (breakMode: boolean) => {
    setIsBreak(breakMode);
    setIsRunning(false);
    setBreakButtonImage(breakMode ? breakBtnClicked : breakBtn);
    setWorkButtonImage(breakMode ? workBtn : workBtnClicked);
    setTimeleft(breakMode ? 5 * 60 : 25 * 60);
    setGifImage(idleGif)
  }



  const handleClick = () => {
    if (!isRunning) {
      setIsRunning(true);
      setGifImage(isBreak ? breakGif : workGif);
      setImage(resetImg);
    } else {
      setIsRunning(false);
      setTimeleft(isBreak ? 5 * 60 : 25 * 60);
      setGifImage(idleGif);
      setImage(playImg);
    }
  };

  const handleCloseClick = () => {
    if (window.electronAPI?.closeApp) {
      window.electronAPI.closeApp();
    } else {
      console.warn("Electron API not available");
    }
  };

  const containerClass = `home-container ${isRunning ? "background-green" : ""}`;

  return (
    <div className={containerClass} style={{position: 'relative'}}>
      <button className="close-button" onClick={handleCloseClick}>
        <img src={closeBtn} alt="Close" />
      </button>

      <div className="home-content">
        
        <div className="home-controls">
          <button className="image-button" onClick ={() => switchMode(false)}>
            <img src={workButtonImage} alt="Work" />
          </button>
          <button className="image-button" onClick ={() => switchMode(true)}>
            <img src={breakButtonImage} alt="Break" />
          </button>
        </div>

        <p className={`encouragement-text ${!isRunning ? "hidden" : ""}`}>
          {encouragement}
        </p>

        <h1 className='home-timer'>{formatTime(timeleft)}</h1>
        <img src={gifImage} alt="Timer Status" className="gif-image" />
        <button className="home-button" onClick={handleClick}>
          <img src={image} alt="Button Icon"/>
        </button>
      </div>
    </div>
  );
}

export default App;