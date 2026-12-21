import { BrowserRouter, Route, Routes, useNavigate } from 'react-router';

import './App.css';
import Profile from './users/pages/Profile';
import { Button } from '@mui/material';
import NavBar from './shared/components/navigation/NavBar';


function App() {
  return (
    <div className='App'>
      <BrowserRouter >
        <NavBar />
        <Routes>
          <Route path='profile/:uid' element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
