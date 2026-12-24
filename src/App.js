import { BrowserRouter, Route, Routes } from 'react-router';

import classes from "./App.module.css";
import Profile from './users/pages/Profile';
import NavBar from './shared/components/Navigation/NavBar';
import Sessions from './sessions/pages/Sessions';
import SessionDetail from './sessions/pages/SessionDetail';


function App() {
  return (
    <BrowserRouter >
      <NavBar />
      <div className={classes.App}>
        <div className={classes.InnerPage}>
          <Routes>
            <Route path='profile/:uid' element={<Profile />} />
            <Route path='sessions' element={<Sessions />} />
            <Route path='sessionDetail/:sid' element={<SessionDetail />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
