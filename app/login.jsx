'use client';
import {useState} from 'react';
import {Layers,User,Lock,ArrowRight} from 'lucide-react';
export default function Login({onLogin}){
 const [username,setUsername]=useState(''),[password,setPassword]=useState('');
 function submit(e){e.preventDefault();onLogin(username.trim()||'Demo user');}
 return <div className="loginwrap"><form className="logincard" onSubmit={submit}>
  <div className="brand center"><div className="logo"><Layers size={23}/></div><div>MERIDIAN<small>DEMAND INTELLIGENCE</small></div></div>
  <h1>Welcome back</h1>
  <p>Sign in to your demo workspace to continue.</p>
  <label>Username</label>
  <div className="inputwrap"><User size={16}/><input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Enter any username" autoComplete="off"/></div>
  <label>Password</label>
  <div className="inputwrap"><Lock size={16}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter any password"/></div>
  <button className="primary wide" type="submit">Sign in <ArrowRight size={16}/></button>
  <small>Demo access — any username and password will work.</small>
 </form></div>
}
