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
import ManageMovie from './views/Admin/ManageMovie';
import ManageBranch from './views/Admin/ManageBranch';
import ManageContact from './views/Admin/ManageContact';
import ManageRoom from './views/Admin/ManageRoom';
import History from './views/History';
import Scheduling from './views/Admin/Scheduling';
import { UserContext } from './components/UserProvider';
import ManageShowtime from './views/Admin/ManageShowtime';
import ManageNews from './views/Admin/ManageNews';
import ManageTicket from './views/Admin/ManageTicket';
import Genre from './views/Genre';

import Login from './views/User/Login';
import Signup from './views/User/Signup';
import Activate from './views/User/Activate';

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

        <Route path={routeConstants.LOGIN_ROUTE} element={<Login/>}/>
        <Route path={routeConstants.SIGNUP_ROUTE} element={<Signup/>}/>
        <Route path={routeConstants.ACTIVATE_ROUTE} element={<Activate/>}/>


        <Route path={routeConstants.ADMIN_MOVIE_ROUTE} element={user.admin? <ManageMovie/>: <Home/>}/>
        <Route path={routeConstants.ADMIN_BRANCH_ROUTE} element={user.admin? <ManageBranch/>: <Home/>}/>
        <Route path={routeConstants.ADMIN_CONTACT_ROUTE} element={user.admin? <ManageContact/> : <Home/>}/>
        <Route path={routeConstants.ADMIN_ROOM_ROUTE} element={user.admin? <ManageRoom/> : <Home/>}/>
        <Route path={routeConstants.ADMIN_SCHEDULING_ROUTE} element={user.admin? <Scheduling/> : <Home/>}/>
        <Route path={routeConstants.ADMIN_SHOWTIME_ROUTE} element={<ManageShowtime/>}/>
        <Route path={routeConstants.ADMIN_NEWS_ROUTE} element={user.admin? <ManageNews/> : <Home/>}/>
        <Route path={routeConstants.ADMIN_TICKET_ROUTE} element={user.admin? <ManageTicket/> : <Home/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
