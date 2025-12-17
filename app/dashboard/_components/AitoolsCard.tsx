
import React from 'react'
import Link from 'next/link';

interface TOOL{
    name:string,
    description:string,
    button:string,
    path:string
}
type Props={
    tool:TOOL
}
function AitoolsCard({tool}:Props) {
  return (
    <div className="p-4 border rounded-lg shadow-sm hover:shadow-md transition-shadow">
        <h2 className='text-gray-400 rounded-lg'>{tool.name}</h2>
        <p className='text-gray-600 mt-2'>{tool.description}</p>
        <Link href={tool.path}>
            <button className='bg-gray-600 hover:bg-gray-300 rounded-lg mt-2 px-4 py-2 block w-full text-center'>{tool.button}</button>
        </Link>
    </div>
  )
}

export default AitoolsCard