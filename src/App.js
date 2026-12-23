import { BrowserRouter, Route, Routes } from 'react-router';

import classes from "./App.module.css";
import Profile from './users/pages/Profile';
import NavBar from './shared/components/Navigation/NavBar';
import Sessions from './sessions/pages/Sessions';


function App() {
  return (
    <div className={classes.App}>
      <BrowserRouter >
        <NavBar />
        <div className={classes.InnerPage}>
          <Routes>
            <Route path='profile/:uid' element={<Profile />} />
            <Route path='sessions' element={<Sessions />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
