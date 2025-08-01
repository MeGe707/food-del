import React, { use, useEffect, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../frontend_assets/assets.js'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext.jsx'
import axios from 'axios'


const LoginPopup = ({setShowLogin}) => {

    const [data, setData] = useState({
        name:"",
        email:"",
        password:""
    })

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setData(data=>( {...data, [name]: value}))
    }

   const {url, setToken} = useContext(StoreContext);

   const onLogin = async (e) => {
        e.preventDefault();
        let newurl = url;
    

        if (currentState === "Login") {
            newurl += "/api/user/login";
        }
        else {
            newurl += "/api/user/register";
        }

        const response = await axios.post(newurl, data);

        if (response.data.success) {
            setToken(response.data.token);
            localStorage.setItem("token", response.data.token);
            setShowLogin(false);     
               
        } else {
            alert(response.data.message);
        }
   }

    const [currentState, setCurrentState] = useState("Login")
  return (
    <div className='login-popup'>
        <form onSubmit={onLogin} className="login-popup-container">
            <div className="login-popup-title">
                <h2>{currentState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
            </div>
            <div className='login-popup-inputs'>
                {currentState==="Login"?<></>:
                 <input name='name' onChange={handleChange} value={data.name} type="text" placeholder='Your Name' required/>}
               
                <input  name='email' onChange={handleChange} value={data.email} type="email" placeholder='Your email' required/>
                <input  name='password' onChange={handleChange} value={data.password} type="password" placeholder='Password' required />
            </div>
            <button type='submit'>{currentState==="Sign Up"?"Create account":"Login"}</button>
            <div className="login-popup-condition">
                <input type="checkbox" required />
                <p>By contuniuing, i agree to the terms of use & privacy policy.</p>
            </div>
            {currentState==="Login"?
            <p>Create a new account? <span onClick={()=>setCurrentState("Sign Up")}>Click here</span></p>:
            <p>Already have an account? <span onClick={()=>setCurrentState("Login")}>Login here</span></p>
            }
            
            
        </form>
    </div>
  )
}

export default LoginPopup