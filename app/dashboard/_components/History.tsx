import React, { useState } from 'react'

function History() {
    const [History, setHistory] = useState([]);
  return (
    <div>
        <h2 className='font-bold text-lg'>Recent History</h2>
        
            {History.length === 0 && <p className="text-gray-500">No history available</p>}
            
    </div>
  )
}

export default History