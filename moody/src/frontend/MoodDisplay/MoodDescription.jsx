import {React, useEffect, useState } from "react";
import { Typography, List, ListItem, ListItemAvatar, Avatar } from "@mui/material";
import { Album } from "@mui/icons-material";
import './loading-bar.css'
import AnnoyedPic from './MoodImages/annoyed.png'
import EmbarassedPic from './MoodImages/embarassed.png'
import JoyPic from './MoodImages/joy.png'
import NervousPic from './MoodImages/nervous.png'
import NeutralPic from './MoodImages/neutral.png'
import SadPic from './MoodImages/sad.png'
import SurprisedPic from './MoodImages/surprised.png'
import './mood-description.css';

export const moods = 
    [
      {name: "disappointment", description: "You feel let down and unfulfilled, as your expectations were not met. It's like a deflated balloon, a sinking feeling of missed opportunities.", image: AnnoyedPic},
      {name: "sadness", description: "You are overcome with a heavy heart and a sense of sorrow. It's as if a dark cloud hangs over you, and tears are your only solace.", image: SadPic},
      {name: "annoyance", description: "You're irritated and frustrated, like a buzzing fly that won't go away. Everything seems to grate on your nerves.", image: AnnoyedPic},
      {name: "neutral", description: "You're in a state of indifference, neither elated nor upset. It's like a calm and peaceful lake, devoid of strong emotions.", image: NeutralPic},
      {name: "disapproval", description: "You frown upon something, feeling a strong sense of rejection. It's like shaking your head in disagreement.", image: AnnoyedPic},
      {name: "realization", description: "You've had an epiphany or sudden understanding. It's as if a lightbulb has gone off in your mind, illuminating a new perspective.", image: SurprisedPic},
      {name: "nervousness", description: "Your heart races, and you're on edge, like an animal sensing danger. You're filled with apprehension and uncertainty.", image: NervousPic},
      {name: "approval", description: "You give a nod of agreement and support. It's like an encouraging pat on the back, a sign of endorsement.", image: JoyPic},
      {name: "joy", description: "You're filled with happiness and warmth, as if your heart is dancing. It's like a burst of sunlight on a cloudy day.", image: JoyPic},
      {name: "anger", description: "You're red-hot with fury, like a boiling kettle about to whistle. Your emotions are intense and fiery.", image: AnnoyedPic},
      {name: "embarrassment", description: "You blush and cringe, feeling self-conscious. It's like stumbling in front of a crowd and wishing the ground would swallow you.", image: EmbarassedPic},
      {name: "caring", description: "You have a deep, nurturing feeling toward someone or something. It's like a warm hug, a gentle and protective emotion.", image: JoyPic},
      {name: "remorse", description: "You're filled with regret and guilt, as if you wish you could turn back time. It's like carrying a heavy burden on your shoulders.", image: SadPic},
      {name: "disgust", description: "You're repulsed and revolted, as if you've just seen something truly unpleasant. It's like a reflexive shudder of aversion.", image: SurprisedPic},
      {name: "grief", description: "You're in mourning, feeling the weight of loss and sorrow. It's like a rainstorm that won't end.", image: SadPic},
      {name: "confusion", description: "You're lost in a maze of uncertainty, like a jigsaw puzzle missing a crucial piece. Your thoughts are a tangled web.", image: SadPic},
      {name: "relief", description: "You exhale a sigh of relief, as if a heavy weight has been lifted from your shoulders. It's like finding an oasis in the desert.", image: JoyPic},
      {name: "desire", description: "You crave something deeply, like a thirst that can only be quenched by what you long for. Your heart burns with passion.", image: NervousPic},
      {name: "admiration", description: "You look up to someone or something with respect and awe. It's like gazing at a star-studded sky in wonder.", image: JoyPic},
      {name: "optimism", description: "You see a bright future ahead, like the dawn of a new day filled with promise and hope. Your outlook is positive.", image: JoyPic},
      {name: "fear", description: "You're gripped by dread and trepidation, like a rabbit in the presence of a predator. Anxiety and panic take hold.", image: NervousPic},
      {name: "love", description: "You're enveloped in a warm, tender affection for someone or something. It's like a gentle, all-encompassing embrace.", image: EmbarassedPic},
      {name: "excitement", description: "Your heart races, and you're filled with enthusiasm, like a child on Christmas morning. Anticipation bubbles within you.", image: JoyPic},
      {name: "curiosity", description: "You're filled with wonder and a thirst for knowledge, like an explorer setting out on a grand adventure. Your mind is wide open.", image: JoyPic},
      {name: "amusement", description: "You're tickled and entertained, like a hearty laugh at a good joke. It's a lighthearted and joyful feeling.", image: JoyPic},
      {name: "surprise", description: "You're caught off guard, as if life just threw you a curveball. Your eyes widen in astonishment.", image: SurprisedPic},
      {name: "gratitude", description: "You're thankful and appreciative for something or someone's kindness. It's like a warm, heartfelt thank you.", image: JoyPic},
      {name: "pride", description: "You stand tall and confident, basking in your own achievements. It's like a victorious, triumphant moment.", image: JoyPic}
    ]


function MoodDescription({mood}){
  const [icon, setIcon] = useState(JoyPic)
  const [label, setLabel] = useState("")

  function getMoodObject(mood) {

    const negativeMoods = ["fear", "disgust", "grief", "annoyance", "nervousness", "embarassment", "disapproval", "disappointment"]
    const positiveMoods = ["approval", "joy", "excitement", "love", "gratitude", "pride", "caring", "amusement"]
    let secondaryDescription = ""
    console.log(negativeMoods.includes(mood[2]))
    if ((negativeMoods.includes(mood[2]) || negativeMoods.includes(mood[1])) && positiveMoods.includes(mood[0])) {
      secondaryDescription = "I wouldn't worry about that too much though, it seems like you're having a good day!"
    }

    for (const element of moods) {
      if (element.name === mood[0]) {
        setIcon(element.image)
        setLabel(element.description + " You may also be feeling a little " + mood[1] + " mixed in with some " + mood[2] + ". " + secondaryDescription)
      }
    }

  }

  useEffect(() => {
    getMoodObject(mood)
  }, [])

  return (
    <div className="MoodDescriptionContainer max-h-fit bg-gradient-to-r from-yellow-400 to-purple-700 p-none rounded-md shadow-md">
      <Typography variant="h4" className="mb-4 text-white">
        {mood[0].toUpperCase()}
      </Typography>
      {icon && (
        <img src={icon} alt={mood[0]} className="w-40 h-auto mx-auto mb-4" />
      )}
      <Typography variant="body1">
        {label}
      </Typography>
    </div>
  );
};
export default MoodDescription;