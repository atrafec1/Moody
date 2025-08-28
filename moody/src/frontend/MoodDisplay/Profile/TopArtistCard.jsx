import React, { useState, useEffect } from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CardMedia from '@mui/material/CardMedia';
import Axios from "axios";

function getArtistImage(artistName, callback) {
    const formattedName = artistName.replace("_", "%20")
    const headers = {
        'Authorization': `Bearer ${localStorage.getItem("access_token")}`,
      };
    Axios.get("https://api.spotify.com/v1/search?query=%2Fartist%3A" + formattedName + "&type=artist&locale=en-US%2Cen%3Bq%3D0.9&offset=0&limit=20", {headers})
        .then(response => {
            // console.log(response)
            return response
            })
        .then(data => {
            // Call the callback function with the fetched data
            callback(data);
        })
        .catch(error => {
    console.log("Error fetching userID", error)
    })
}

function TopArtistCard({items}) {
    const [artistImage, setArtistImage] = useState("")
    

    const counts = {};
    const artists = items.map(item => item.ArtistName)
    // Loop through the array and count occurrences
    artists.forEach(artist => {
    counts[artist] = (counts[artist] || 0) + 1;
    });
    let highestCountArtist = "";
    let highestCount = 0;

    for (const artist in counts) {
        if (counts[artist] > highestCount) {
            highestCount = counts[artist];
            highestCountArtist = artist;
        }
    }
    const topArtist = highestCountArtist.replace("_", " ")

    const card = 
        <React.Fragment>
            <CardContent>
            <Typography variant="h4" color="text.secondary" gutterBottom>
                Your top artist is...
            </Typography>
            <Typography variant="h2" component="div" style={{}}>
                {topArtist}
            </Typography>
            <CardMedia
                component="img"
                alt="artist image"
                style={{ maxWidth: 600, maxHeight: 400, borderWidth: 3, borderColor: 'black'   }}
                image={artistImage}
            />
            {/* <Typography sx={{ mb: 1.5 }} color="text.secondary">
                adjective
            </Typography>
            <Typography variant="body2">
                well meaning and kindly.
                <br />
                {'"a benevolent smile"'}
            </Typography> */}
            </CardContent>
            {/* <CardActions>
            <Button size="small">Learn More</Button>
            </CardActions> */}
        </React.Fragment>

    const refresh = false

    useEffect(() => {
        getArtistImage(topArtist, (data) => {
      // Update state with the fetched data
    //   console.log(data.data)
      const img = data.data.artists.items[0].images[0].url
      setArtistImage(img);
    });

    }, [refresh])

    return (
        <Box sx={{ minWidth: 275 }}>
            <Card variant="" style={{backgroundColor: 'transparent'}}>{card}</Card>
        </Box>
    )
}

export default TopArtistCard;