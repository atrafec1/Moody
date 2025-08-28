const {pushMood, pushArtist, fetchMoods, fetchArtists} = require('./db.js')

const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());

app.post('/postMood', (req, res) => {
console.log(req.body)
  pushMood(req.body["id"], req.body["mood"])
  res.send('Mood updated successfully');
});

app.post('/postArtist', (req, res) => {
  if (req.body["artist"] !== "undefined") {
    pushArtist(req.body["id"], req.body["artist"])
    res.send('Artist updated successfully');
  }
});

app.get('/getMood', async (req, res) => {
  try {
    console.log(req.query.id);
    const result = await fetchMoods(req.query.id);
    const parsedResult = JSON.parse(JSON.stringify(result));
    console.log(parsedResult);
    res.json(parsedResult);
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
});

app.get('/getArtist', async (req, res) => {
    try {
    console.log(req.query.id);
    const result = await fetchArtists(req.query.id);
    const parsedResult = JSON.parse(JSON.stringify(result));
    console.log(parsedResult);
    res.json(parsedResult);
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
});

// Start the server
app.listen(3001, () => {
  console.log('Server is running on port 3001');
});
