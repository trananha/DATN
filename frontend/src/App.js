import './App.css';
import Home from './views/Home';
import MovieDetail from './views/MovieDetail';
import ListBranches from './views/ListBranches';
import Profile from './views/Profile';
import Contact from './views/Contact';

import { BrowserRouter, Route, Routes } from "react-router-dom";
import routeConstants from "./utils/routeConstants";




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={routeConstants.HOME_ROUTE} element={<Home/>}/>
        <Route path={routeConstants.ACCOUNT_ROUTE} element={<Profile/>}/>
        <Route path={routeConstants.WISHLIST_ROUTE} element={<Home/>}/>
        <Route path={routeConstants.BOOKINGHISTORY} element={<Home/>}/>
        <Route path={routeConstants.MOVIEDETAIL_ROUTE} element={<MovieDetail/>}/>
        <Route path={routeConstants.BRANCH_ROUTE} element={<ListBranches/>}/>
        <Route path={routeConstants.CONTACT_ROUTE} element={<Contact/>}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
