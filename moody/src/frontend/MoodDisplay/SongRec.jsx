import React from "react";
import { Typography, List, ListItem, ListItemText, ListItemAvatar, Avatar } from "@mui/material";

const SongRecs = ({ songRecs, songImages, maxItemsToShow }) => {
  return (
    <div className="top-tracks-container p-6 rounded-lg shadow-md text-white">
      <div className="mb-4 bg-gray-900 rounded-md p-4 text-center">
        <h2 className="text-2xl text-yellow-200 font-bold">Song Recommendations</h2>
      </div>
      <div className="scrollable-list-container overflow-y-auto max-h-80">
        <List>
          {songRecs.slice(0, maxItemsToShow).map((song, index) => (
            <ListItem key={index} alignItems="flex-start" className="mb-4 bg-gray-600 p-4 rounded-lg">
              <ListItemAvatar>
                {songImages[index] ? (
                  <Avatar alt={`Cover for ${song.name}`} src={songImages[index].url} variant="square" />
                ) : (
                  <Avatar variant="square">T</Avatar>
                )}
              </ListItemAvatar>
              <ListItemText 
                primary={<Typography className="font-semibold">{song.name}</Typography>}
                secondary={
                  <div className="text-gray-300">
                    {`${song.artist}`}
                  </div>
                }
              />
            </ListItem> 
          ))}
        </List>
      </div>
    </div>
  );
};

export default SongRecs;
