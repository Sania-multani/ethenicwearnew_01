import logo from './logo.svg';
import './App.css';
import Home from './component/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LAyout from './component/LAyout';
import Shop from './component/Shop';
import About from './component/About';
import Blog from './component/Blog';
import Contact from './component/Contact';
import Login from './component/Login';
import Register from './component/Register';
import Profile from './component/Profile';
import Cart from './component/Cart';
import Checkout from './component/Checkout';

function App() {
  return (
    
  <>
  
  <BrowserRouter>
  <Routes>
<Route path="/" element={<LAyout/>}>
<Route index element={<Home/>}></Route>
<Route path="/shop" element={<Shop/>}></Route>
<Route path="/about" element={<About/>}></Route>
<Route path="/blog" element={<Blog/>}></Route>
<Route path="/contact" element={<Contact/>}></Route>
<Route path="/login" element={<Login/>}></Route>
<Route path="/register" element={<Register/>}></Route>
<Route path="/profile" element={<Profile/>}></Route>
<Route path="/cart" element={<Cart/>}></Route>
<Route path="/checkout" element={<Checkout/>}></Route>
</Route>

  </Routes>
  </BrowserRouter>
  </>
  );
}

export default App;
