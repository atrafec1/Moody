import React from "react";
import { Typography, List, ListItem, ListItemText, ListItemAvatar, Avatar } from "@mui/material";

function TopTracks({ topTracks, trackImages, maxItemsToShow }) {
  return (
    <div className="top-tracks-container p-6 rounded-lg shadow-md text-white">
      <div className="mb-4 bg-gray-900 rounded-md p-4 text-center">
        <h2 className="text-2xl text-yellow-200 font-bold"> Your Recent Tracks </h2>
      </div>
      <div className="scrollable-list-container overflow-y-auto max-h-80">
        <List>
          {topTracks.slice(0, maxItemsToShow).map((track, index) => (
            <ListItem key={track.track.id} alignItems="flex-start" className="mb-4 bg-gray-600 p-4 rounded-lg">
              <ListItemAvatar>
                {trackImages[index] ? (
                  <Avatar alt={`Cover for ${track.track.name}`} src={trackImages[index].url} variant="square" />
                ) : (
                  <Avatar variant="square">T</Avatar>
                )}
              </ListItemAvatar>
              <ListItemText 
                primary={<Typography className="font-semibold">{track.track.name}</Typography>}
                secondary={
                  <div className="text-gray-300">
                    {`${track.track.artists[0].name} • ${track.track.album.name}`}
                  </div>
                }
              />
            </ListItem> 
          ))}
        </List>
      </div>
    </div>
  );
}

export default TopTracks;
