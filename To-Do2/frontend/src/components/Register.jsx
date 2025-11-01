
import React, { useState } from 'react';
import { API_BASE } from '../utils/api';

export default function Register({ onRegister, onSwitch }) {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState('');
  const submit = async (e)=>{ e.preventDefault(); try{ const res=await fetch(`${API_BASE}/auth/register`,{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name,email,password}) }); const data=await res.json(); if(res.ok && data.token) onRegister(data.token); else alert(data.message||'Register failed'); }catch(err){console.error(err); alert('Error');}};
  return (<form className='card' onSubmit={submit}><h2>Register</h2><input value={name} onChange={e=>setName(e.target.value)} placeholder='Name' required /><input value={email} onChange={e=>setEmail(e.target.value)} type='email' placeholder='Email' required /><input value={password} onChange={e=>setPassword(e.target.value)} type='password' placeholder='Password' required /><button type='submit'>Register</button><p>Already have an account? <button type='button' onClick={onSwitch}>Login</button></p></form>);
}
