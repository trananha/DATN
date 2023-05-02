import './App.css';
import {useContext} from "react"
import Home from './views/Home';
import MovieDetail from './views/MovieDetail';
import ListBranches from './views/ListBranches';
import Contact from './views/Contact';
import Booking from './views/Booking';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import routeConstants from "./utils/routeConstants";
import Movies from './views/Movies';
import Upcoming from './views/Upcoming';
import Wishlist from './views/Wishlist';
import News from './views/News';
import Payment from "./views/Payment"
import History from './views/History';
import { UserContext } from './components/UserProvider';
import Genre from './views/Genre';


import ManageMovie from './components/Admin/ManageMovie';
import ManageBranch from './components/Admin/ManageBranch';
import ManageContact from './components/Admin/ManageContact';
import ManageNews from './components/Admin/ManageNews';
import ManageRoom from './components/Admin/ManageRoom';
import ManageShowtime from './components/Admin/ManageShowtime';
import ManageTicket from './components/Admin/ManageTicket';
import Scheduling from './components/Admin/Scheduling';

import Login from './views/User/Login';
import Signup from './views/User/Signup';
import Activate from './views/User/Activate';
import LayoutAdmin from './views/LayoutAdmin';
import Success from './views/Success';
import ManageChair from './components/Admin/ManageChair';

function App() {
  const {user} = useContext(UserContext)
  return (
    <BrowserRouter>
      <Routes>
        <Route path={routeConstants.HOME_ROUTE} element={<Home/>}/>
        <Route path={routeConstants.WISHLIST_ROUTE} element={<Wishlist/>}/>
        <Route path={routeConstants.BOOKINGHISTORY} element={<History/>}/>
        <Route path={routeConstants.MOVIEDETAIL_ROUTE} element={<MovieDetail/>}/>
        <Route path={routeConstants.BRANCH_ROUTE} element={<ListBranches/>}/>
        <Route path={routeConstants.CONTACT_ROUTE} element={<Contact/>}/>
        <Route path={routeConstants.MOVIE_ROUTE} element={<Movies/>}/>
        <Route path={routeConstants.UPCOMING_ROUTE} element={<Upcoming/>}/>
        <Route path={routeConstants.BOOKTICKET_ROUTE} element={<Booking/>}/>
        <Route path={routeConstants.NEWS_ROUTE} element={<News/>}/>
        <Route path={routeConstants.GENRE_ROUTE} element={<Genre/>}/>
        <Route path={routeConstants.PAYMENT_ROUTE} element={<Payment/>}/>
        <Route path={routeConstants.SUCCESS_ROUTE} element={<Success/>}/>

        <Route path={routeConstants.LOGIN_ROUTE} element={<Login/>}/>
        <Route path={routeConstants.SIGNUP_ROUTE} element={<Signup/>}/>
        <Route path={routeConstants.ACTIVATE_ROUTE} element={<Activate/>}/>



        <Route path="/admin" element={user.admin? <LayoutAdmin/>: <Home/>}>
          <Route path="movie" element={user.admin? <ManageMovie/>: <Home/>}/>
          <Route path="branch" element={user.admin? <ManageBranch/>: <Home/>}/>
          <Route path="room" element={user.admin? <ManageRoom/>: <Home/>}/>
          <Route path="chairs" element={user.admin? <ManageChair/>: <Home/>}/>
          <Route path="contact" element={user.admin? <ManageContact/>: <Home/>}/>
          <Route path="showtime" element={user.admin? <ManageShowtime/>: <Home/>}/>
          <Route path="news" element={user.admin? <ManageNews/>: <Home/>}/>
          <Route path="ticket" element={user.admin? <ManageTicket/>: <Home/>}/>
          <Route path="scheduling" element={user.admin? <Scheduling/>: <Home/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
