import React, { useState } from 'react'
import './login.css'
import logo from '../../assets/logo.png'
import {Logiin,signup} from '../../Firebase'
import netflix_spinner from '../../assets/netflix_spinner.gif'

export default function Login() {
  const[login,setlogin]=useState("Sign Up")
  const[name,setname]=useState("")
  const[email,setemail]=useState("")
  const[Password,setPassword]=useState("")
  const[loading,setloading]=useState(false);

  const user_auth=async (e)=>{
    e.preventDefault();
    setloading(true)
    if(login==="Sign In"){
      await Logiin(email,Password)
    }
    else{
      await signup(name,email,Password)
    }
    setloading(false)
  }
  return (
    loading ? <div className="spinner">
      <img src={netflix_spinner} alt="" />
    </div> :
    <div className='login'>
      <img src={logo} alt="" className='login-logo'/>
      <div className="login-form">
        <h1>{login}</h1>
      <form>
        {login==="Sign Up" ? <input type="text" placeholder='Enter Your name'
          value={name} onChange={(e)=>setname(e.target.value)}/> : ""}
      
      <input type="email" value={email} 
      placeholder='Enter Your email' onChange={(e)=>setemail(e.target.value)}/>

      <input type="password" placeholder='Enter Your password'
       value={Password} onChange={(e)=>setPassword(e.target.value)}/>

      <button onClick={user_auth} type='submit'>{login}</button>
      <div className="form-help">
        <div className="remember">
          <input type="checkbox" />
          <label htmlFor="">Remember Me</label>
        </div>
        <p>Need Help?</p>
      </div>
      
      </form>
      <div className="switch">
        {login==='Sign In' ?
        <p>New to Netflix <span onClick={()=>setlogin("Sign Up")}>Sign up Now</span></p>
        :<p>Already have account?<span onClick={()=>setlogin("Sign In")}>Sign In Now</span></p>}
      </div>
      </div>
    </div>
  )
}
