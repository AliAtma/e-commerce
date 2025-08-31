import React, { useContext, useState, useEffect } from 'react'
import '../Css/Navbar.css'
import shopcart from '../Assets/shopping-cart.png'
import { Link } from 'react-router-dom';
import axios from 'axios'
const Navbar = () => {

  const [menu,setMenu] = useState("main");
  const[carts, setCarts] = useState([])
  

  useEffect(() => {
    fetchCartData()
  }, [])

  const fetchCartData = () => {
    axios.get('http://localhost:3001/getCart')
    .then(response => setCarts(response.data))
    .catch(error => console.log(error))
  }

  const totala = carts.reduce((acc, cart) => acc + (cart.piece), 0)
  return (
    <div className='navbar'>
        <div className='nav-logo'>
            <p>Ashop</p>
        </div>
        <ul className='nav-menu'>
            <li onChange={() => {setMenu("shop")}}><Link to='/' style={{textDecoration: 'none'}}>Main Page</Link>{menu==="shop"?<hr/>:<></>}</li>
            <li onChange={() => {setMenu("men")}}><Link to='/men' style={{textDecoration: 'none'}}>Men</Link>{menu==="men"?<hr/>:<></>}</li>
            <li onChange={() => {setMenu("women")}}><Link to='/women' style={{textDecoration: 'none'}}>Women</Link>{menu==='women'?<hr/>:<></>}</li>
            <li onChange={() => {setMenu("kid")}}><Link to='/kid' style={{textDecoration: 'none'}}>Kid</Link>{menu==='kid'?<hr/>:<></>}</li>
        </ul>
        <div className='nav-login-cart'>
            <Link to='/login'><button>Login/Sign Up</button></Link>
            <Link to='/cart'><img src={shopcart}></img></Link>
            <div className='nav-cart-count'>{totala}</div>
        </div>
    </div>
  )
}

export default Navbar