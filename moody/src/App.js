import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Authentication from './frontend/Authentication';
import MoodDisplayPage from './frontend/MoodDisplay/MoodDisplayPage';
import SearchPage from './frontend/SearchPage'
import Home from './frontend/Home';
import ProfileBreakdown from './frontend/MoodDisplay/Profile/ProfileBreakdown'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/callback" element={<Authentication />} />
        <Route path="/" element={<Authentication />} />
        <Route path="/mood" element={<MoodDisplayPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/profile" element={<ProfileBreakdown />} />
        {/* Other routes in your application */}
      </Routes>
    </Router>
  );
}

export default App;
