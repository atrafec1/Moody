import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from './SearchBar';
import moodyImage from "./logos/moody.svg"; 
import SearchIcon from '@mui/icons-material/Search';
import { IconButton } from "@mui/material";
import MoodDisplayPage, { manualQuery, getSongIDs, getLyrics, getMood, queryMood } from "./MoodDisplay/MoodDisplayPage";
import { moods } from './MoodDisplay/MoodDescription';
import AnnoyedPic from './MoodDisplay/MoodImages/annoyed.png'
import EmbarassedPic from './MoodDisplay/MoodImages/embarassed.png'
import JoyPic from './MoodDisplay/MoodImages/joy.png'
import NervousPic from './MoodDisplay/MoodImages/nervous.png'
import NeutralPic from './MoodDisplay/MoodImages/neutral.png'
import SadPic from './MoodDisplay/MoodImages/sad.png'
import SurprisedPic from './MoodDisplay/MoodImages/surprised.png'

function SearchPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [topMoods, setTopMoods] = useState([]);
    const [song, setSong] = useState('');
    const [artist, setArtist] = useState('');

    const handleSearch = (value) => {
        setSearchTerm(value);
    };
    
    async function handleSubmit() {
        if (typeof searchTerm !== 'string' || searchTerm.trim() === '') {
            console.error("Search term is empty or not a string");
            return; 
        }
        const splitSearch = searchTerm.split('-');
        const song = splitSearch[0];
        const artist = splitSearch[1];
        let moodArray = await manualQuery(song, artist)
        const topMoods = moodArray[0].slice(0, 4);
        let songWords = song.split();
        let artistWords = artist.split();
        songWords = songWords.map(word => word.charAt(0).toUpperCase() + word.slice(1));
        artistWords = artistWords.map(word => word.charAt(0).toUpperCase() + word.slice(1));
        setSong(songWords.join()); // Update song state
        setArtist(artistWords.join()); // Update artist state

        setTopMoods(topMoods);
    }

    return (
        <div>
            <div>
                <SearchBar placeholder="Discover the mood of your favorite songs!" onChange={handleSearch} onSubmit={handleSubmit}/>
            </div>
            {topMoods.length > 0 && (
                <div className="text-center font-bold pt-4">
                    <h2>Top Moods for {song} by {artist}</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {topMoods.map((mood, index) => (
                            <div key={index} className="flex flex-col items-center">
                                {moods.map((moodObj) => {
                                    if (moodObj.name === mood.label) {
                                        return (
                                            <div key={moodObj.name} className="flex flex-col items-center">
                                                <div className="w-24 h-24">
                                                    <img src={moodObj.image} alt={moodObj.name} className="w-full h-full object-cover" />
                                                </div>
                                                <p>{moodObj.name}</p>
                                            </div>
                                        );
                                    }
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default SearchPage;
