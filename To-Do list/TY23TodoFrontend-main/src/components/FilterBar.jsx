import React from 'react'

export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="filter-bar">
      <button className={filter === 'all' ? 'btn active' : 'btn'} onClick={() => setFilter('all')}>All</button>
      <button className={filter === 'completed' ? 'btn active' : 'btn'} onClick={() => setFilter('completed')}>Completed</button>
      <button className={filter === 'pending' ? 'btn active' : 'btn'} onClick={() => setFilter('pending')}>Pending</button>
    </div>
  )
}
