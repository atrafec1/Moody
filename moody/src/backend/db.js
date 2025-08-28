
var mysql = require('mysql');

var con = mysql.createConnection({
  host: "sql3.freemysqlhosting.net",
  user: "sql3701755",
  password: "ghIxzHFRWg",
  database: "sql3701755"
});

const date = new Date();

let day = date.getDate();
let month = date.getMonth() + 1;
let year = date.getFullYear();

// This arrangement can be altered based on how we want the date's format to appear.
let currentDate = `${month}/${day}/${year}`;

function connectDB() {
  con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
  });
}

function deleteDB() {
  con.connect(function(err) {
    if (err) throw err;
    console.log("Connected!");
    con.query("DROP database moodyDB", function (err, result) {
    if (err) throw err;
    console.log("Database deleted");
  });
});
}

function createDB() {
  con.connect(function(err) {
    if (err) throw err;
    console.log("Connected!");
    con.query("CREATE database moodyDB", function (err, result) {
    if (err) throw err;
    console.log("Database created");
  });
});
}

// deleteDB()
// createDB()
// initializeTables()
// connectDB()
// pushMood("1001010101", "Happy")
// pushMood("1001010101", "Sad")
// pushMood("1001010101", "Lustful")
// pushMood("1001010101", "Gunter")
// pushMood("20020020", "Bummy")
// pushMood("20020020", "Excited")
// fetchMoods("1001010101")


function initializeTables() {
    con.query("CREATE TABLE UserData (ID varchar(255), Name varchar(255), DateCreated varchar(255));", function (err, result) {
    if (err) throw err;
    });
     con.query("CREATE TABLE UserTopArtists (ID varchar(255), ArtistName varchar(255));", function (err, result) {
    if (err) throw err;
    });
    con.query("CREATE TABLE UserMoods (ID varchar(255), Mood varchar(255), Date varchar(255));", function (err, result) {
    if (err) throw err;
    });
    console.log("Tables created")
    // console.log(con.query("SHOW TABLES"));
}

function pushMood(userID, mood) {
    var query = `INSERT INTO UserMoods (ID, Mood, Date) VALUES ("${userID}", "${mood}", "${currentDate}");`
    con.query(query, function (err, result) {
    if (err) throw err;
    console.log(`Pushed ${mood} for ${userID}`);
  });
}

function pushArtist(userID, ArtistName) {
    con.query(`INSERT INTO UserTopArtists VALUES ("${userID}", "${ArtistName}")`, function (err, result) {
    if (err) throw err;
    console.log(`Pushed ${ArtistName} for ${userID}`);
  });
}

function fetchMoods(userID) {
  return new Promise((resolve, reject) => {
    con.query(`SELECT * FROM UserMoods WHERE ID = "${userID}"`, function (err, result) {
      if (err) {
        reject(err);
      } else {
        resolve(result);
      }
    });
  });
}


function fetchArtists(userID) {
  return new Promise((resolve, reject) => {
    con.query(`SELECT * FROM UserTopArtists WHERE ID = "${userID}"`, function (err, result) {
      if (err) {
        reject(err);
      } else {
        resolve(result);
      }
    });
  });
}

// export {pushMood, pushArtists, fetchArtists, fetchMoods}
exports.pushMood = pushMood;
exports.fetchMoods = fetchMoods;
exports.pushArtist = pushArtist;
exports.fetchArtists = fetchArtists;
