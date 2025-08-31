import React, { use, useEffect, useState } from 'react'
import axios from 'axios'
import '../Css/Cart.css'

const Cart = () => {
    const[carts, setCarts] = useState([])
    
    useEffect(() => {
    fetchCartData()
    }, [])

    const fetchCartData = () => {
    axios.get('http://localhost:3001/getCart')
      .then(response => setCarts(response.data))
      .catch(error => console.log(error))
    }

    const handleDelete = (_id) => {
    axios.delete(`http://localhost:3001/deleteCart/${_id}`)
    .then(() => {
      setCarts(prevCarts => prevCarts.filter(cart => cart._id !== _id));
    })
      .catch(err => console.log(err));
    }

    const handlePlus = (_id, currentPiece) => {
      const updatePiece = currentPiece + 1;
      axios.put(`http://localhost:3001/updateCart/${_id}`, {piece: updatePiece})
      .then(res => {
        const updatedCart = res.data
        setCarts(carts.map(cart => cart._id === _id ? updatedCart : cart))
      })
      .catch(err => console.log(err))
    }

    const handleMinus = (_id, currentPiece) => {
      if(currentPiece <= 1) return;
      const updatePiece = currentPiece - 1;
      axios.put(`http://localhost:3001/updateCart/${_id}`, {piece: updatePiece})
      .then(res => {
        const updatedCart = res.data
        setCarts(carts.map(cart => cart._id === _id ? updatedCart : cart))
      })
      .catch(err => console.log(err))
    }

    const total = carts.reduce((acc, cart) => acc + (cart.price * cart.piece), 0)
  
  return (
    <div>
      <h2 className='sepet'>Sepetim</h2>
      <div className='cart-container'>
        {carts.map((cart) => (
          <React.Fragment key={cart._id}>
          <div className='cart-line'>
            <div className='cart-card'>
              <img src={cart.image} alt={cart.name} className='cart-image'></img>
              <h3>{cart.name}</h3>
              <p>{cart.size}</p>
              <p> <button onClick={() => handleMinus(cart._id, cart.piece)}> - </button> {cart.piece} <button onClick={() => handlePlus(cart._id, cart.piece)}> + </button></p>
              <p>{cart.price} TL</p>
              <button onClick={() => handleDelete(cart._id)}>Sil</button>
            </div>
          </div>
          </React.Fragment>
          
        ))}
        <h2 className='total-pay'>Toplam: {total}</h2>
      </div>
    </div>
  )
}

export default Cart