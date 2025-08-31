import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Signup = () => {
  const[name, setName] = useState();
  const[mail, setMail] = useState();
  const[password, setPassword] = useState();

  const handleAdd = () => {
    axios.post('http://localhost:3001/add', {name, mail, password})
    .then(result => console.log(result))
    .catch(err => console.log(err))
  }

  return (
    <div className='container'>
      <div className='login-box'>
        <h1>Sign up</h1>
        <div className='login-in'>
          <input className='name-box' placeholder='Adınızı giriniz.' onChange={(e) => setName(e.target.value)}></input>
          <input className='mail-box' placeholder='Mail adresi giriniz.' onChange={(e) => setMail(e.target.value)}></input>
          <input type='password' className='pass-box' placeholder='Şifre giriniz.' onChange={(e) => setPassword(e.target.value)}></input>
          <Link to='/login'><button className='signup-button' onClick={handleAdd}>Kayıt Ol</button></Link>
        </div>
      </div>
    </div>
  )
}

export default Signup