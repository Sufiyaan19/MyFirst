
import React, { useState } from 'react';
import { API_BASE } from '../utils/api';

export default function Login({ onLogin, onSwitch }) {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const submit = async (e)=>{ e.preventDefault(); try{ const res=await fetch(`${API_BASE}/auth/login`,{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email,password}) }); const data=await res.json(); if(res.ok && data.token) onLogin(data.token); else alert(data.message||'Login failed'); }catch(err){console.error(err); alert('Error');}};
  return (<form className='card' onSubmit={submit}><h2>Login</h2><input value={email} onChange={e=>setEmail(e.target.value)} type='email' placeholder='Email' required /><input value={password} onChange={e=>setPassword(e.target.value)} type='password' placeholder='Password' required /><button type='submit'>Login</button><p>Don't have an account? <button type='button' onClick={onSwitch}>Register</button></p></form>);
}
