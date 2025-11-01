
import React, { useEffect, useState } from 'react';
import { API_BASE, getAuthHeaders } from '../utils/api';

export default function Profile({ token, onLogout }) {
  const [profile, setProfile] = useState(null);
  useEffect(()=>{ (async ()=>{ try{ const res = await fetch(`${API_BASE}/auth/me`, { headers: getAuthHeaders(token) }); const data = await res.json(); if(res.ok) setProfile(data); }catch(err){console.error(err);} })(); }, []);
  return (<div className='profile card'><h3>Profile</h3>{profile ? (<div><div><strong>{profile.name||'User'}</strong></div><div>{profile.email}</div><div>{profile.bio}</div></div>) : <div>Loading...</div>}<button onClick={onLogout}>Logout</button></div>);
}
