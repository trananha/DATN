import './App.css';
import Home from './views/Home';



import { BrowserRouter, Route, Routes } from "react-router-dom";
import routeConstants from "./utils/routeConstants";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={routeConstants.HOME_ROUTE} element={<Home/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
