import React from 'react'
import { Card } from '@/components/ui/card'
import AitoolsCard from './AitoolsCard'

   const AitoolsList=[
         {
             name:"AI Chat Q&A Chatbot",
             description:"Chat with an AI chatbot to get answers to your questions.",
             button:'Chat Now',
             path:'/ai-tools/ai-chat'
         },
         {
             name:"Career Resume Analyzer",
             description:"Check the Score of your Resume",
             button:'Analyze Now',
             path:'/ai-tools/career-resume-analyzer'
         },
         {
             name:"Career Roadmap Analyzer",
             description:"Get the Perfect Career Roadmap",
             button:'Build Your Roadmap',
             path:'/ai-tools/career-roadmap-generator'
         },
         {
             name:"Cover Letter Generator",
             description:"Get your CoverLetter Ready",
             button:'Get it',
             path:'/ai-tools/cover-letter-generator'
         }

     ]

function Aitools() {
 
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
        {AitoolsList.map((tool,index)=>(
            <AitoolsCard tool={tool} key={index}/>
        ))}


    </div>
  )
}

export default Aitools