
import React, { useEffect, useState } from 'react';
import { API_BASE, getAuthHeaders } from '../utils/api';
import AddTodo from './AddTodo.jsx';
import TodoItem from './TodoItem.jsx';
import SearchBar from './SearchBar.jsx';
import Pagination from './Pagination.jsx';

export default function TodoList({ token }) {
  const [todos,setTodos]=useState([]);
  const [page,setPage]=useState(1);
  const [total,setTotal]=useState(0);
  const [query,setQuery]=useState('');
  const [loading,setLoading]=useState(false);

  const fetchTodos = async (p=1,q='')=>{
    try{
      setLoading(true);
      const res = await fetch(`${API_BASE}/todos?page=${p}&limit=8&search=${encodeURIComponent(q)}`, { headers: getAuthHeaders(token) });
      const data = await res.json();
      if(res.ok){ setTodos(data.todos); setTotal(data.total); setPage(data.page); } else console.error(data);
    }catch(err){ console.error(err); } finally { setLoading(false); }
  };

  useEffect(()=>{ fetchTodos(); }, []);

  const handleAdd = (todo)=> setTodos(prev=>[todo,...prev]);
  const handleUpdate = (updated)=> setTodos(prev=>prev.map(t=>t._id===updated._id?updated:t));
  const handleDelete = (id)=> setTodos(prev=>prev.filter(t=>t._id!==id));

  return (<div>
    <div className='toolbar'><SearchBar onSearch={(q)=>{ setQuery(q); fetchTodos(1,q); }} /></div>
    <AddTodo token={token} onAdd={handleAdd} />
    {loading ? <div>Loading...</div> : todos.length===0 ? <div>No todos</div> : todos.map(t=> <TodoItem key={t._1d} token={token} todo={t} onUpdate={handleUpdate} onDelete={handleDelete} />)}
    <Pagination total={total} page={page} limit={8} onPage={(p)=>fetchTodos(p,query)} />
  </div>);
}
