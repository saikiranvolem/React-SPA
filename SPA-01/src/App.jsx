import React from 'react';
import {Link,Routes,Route} from 'react-router-dom';
import Home from './home';
import About from './about';
import Contact  from './contact';
import Login from './login';
import Register  from './register';

const App=()=>{
  return(<>
  <div>
    <Link to="/" style={{margin:100}}>Home</Link>
    <Link to="/contact" style={{margin:100}}>Contact</Link>
    <Link to="/about" style={{margin:100}}>About</Link>
    <Link to="/login" style={{margin:100}}>Login</Link>
    <Link to="/register" style={{margin:100}}>Register</Link>

  </div>
  <hr></hr>
  <div>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/register' element={<Register/>}></Route>
    </Routes>
  </div>
  <hr></hr>
  </>)
}
export default App;