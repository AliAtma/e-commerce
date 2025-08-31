import React, { useEffect, useState } from 'react';
import '../Css/Login.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';


function Login(){
  const [mail, setMail] = useState()
  const [password, setPassword] = useState()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post('http://localhost:3001/login', {mail, password});
      console.log("Login Result", result);
      if(result.data === "success") {
          navigate('/admin')
        } else {
          alert(result.data)
        } 
  } catch(err){
    alert("server err" + err)
  }
}
  return (
    <div className='container'>
      <div className='login-box'>
        <h1>Login</h1>
        <div className='login-in'>
          <input className='mail-box' placeholder='Mail adresi giriniz.' onChange={(e) => setMail(e.target.value)}></input>
          <input className='pass-box' type='password' placeholder='Şifre giriniz.' onChange={(e) => setPassword(e.target.value)}></input>
          <button className='login-button' onClick={handleSubmit}>Giriş Yap</button>
          <Link to='/signup'><button className='signup-button'>Kayıt Ol</button></Link>
        </div>
      </div>
    </div>
  )
}


export default Login