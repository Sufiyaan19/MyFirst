
import React from 'react';
export default function Pagination({ total, page, limit, onPage }) {
  const pages = Math.ceil(total / limit) || 1;
  return (<div className='pagination'>{Array.from({length:pages},(_,i)=>i+1).map(p=> <button key={p} onClick={()=>onPage(p)} className={p===page?'active':''}>{p}</button>)}</div>);
}
