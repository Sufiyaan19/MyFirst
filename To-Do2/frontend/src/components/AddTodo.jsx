
import React, { useState } from 'react';
import { API_BASE, getAuthHeaders } from '../utils/api';

export default function AddTodo({ token, onAdd }) {
  const [title,setTitle]=useState(''); const [tags,setTags]=useState(''); const [due,setDue]=useState(''); const [priority,setPriority]=useState('low');
  const submit = async (e)=>{ e.preventDefault(); if(!title.trim()) return alert('Title required'); try{ const res = await fetch(`${API_BASE}/todos`, { method:'POST', headers:getAuthHeaders(token), body: JSON.stringify({ title, tags: tags.split(',').map(s=>s.trim()).filter(Boolean), dueDate: due||null, priority }) }); const data = await res.json(); if(res.ok){ onAdd(data); setTitle(''); setTags(''); setDue(''); setPriority('low'); } else alert(data.message||'Error'); }catch(err){console.error(err);} };
  return (<form className='card' onSubmit={submit}><h3>Add Todo</h3><input value={title} onChange={e=>setTitle(e.target.value)} placeholder='Title' required /><input value={tags} onChange={e=>setTags(e.target.value)} placeholder='tags (comma separated)' /><input value={due} onChange={e=>setDue(e.target.value)} type='date' /><select value={priority} onChange={e=>setPriority(e.target.value)}><option value='low'>Low</option><option value='medium'>Medium</option><option value='high'>High</option></select><button type='submit'>Add</button></form>);
}
