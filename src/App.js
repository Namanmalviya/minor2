import Home from './Home';
import Signup from './Signup';
import Login from './Login';
import Collageinfo from './Collageinfo'
import Register from './Register'
import Profile from './Profile'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './App.css';

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
   <Route path='/' element={<Login />}></Route>
    <Route path='/Signup' element={<Signup />}></Route>
    <Route path ='/Login' element={<Login />}></Route>
    <Route path='/Home' element={<Home />}></Route>
    <Route path='/Collageinfo' element={<Collageinfo />}></Route>
    <Route path='/Register' element={<Register />}></Route>
    <Route path ='/Profile' element={<Profile/>}></Route>
    </Routes>

    </BrowserRouter>
    </>
  );
}

export default App;
