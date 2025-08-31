import './App.css';
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './Layout/Navbar';
import Footer from './Layout/Footer';
import Banner from './Layout/Banner';
import Login from './Pages/Login';
import Shop from './Pages/Shop';
import Signup from './Pages/Signup';
import Admin from './Pages/Admin';
import ShopCategory from './Pages/ShopCategory';
import Cart from './Pages/Cart';
import Product from './Pages/Product';

function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Shop/>}></Route>
        <Route path='/:category' element={<ShopCategory/>} />
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/admin' element={<Admin/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/product' element={<Product/>}>
          <Route path=':productId' element={<Product/>}></Route>
        </Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
