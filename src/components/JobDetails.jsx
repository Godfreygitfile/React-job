import React from 'react'
import { useParams,Link } from 'react-router-dom'
import jobs from '../data/jobs.json'

function JobDetails() {
   const {id} =useParams();

   const job =jobs.find(j => j.id === Number(id));

   if(!job){
    return <h2 className='text-center mt-10'>
        Job not found
    </h2>
   }

   return (
    <div className="max-w-3xl mx-auto p-6 my-10 bg-white shadow rounded-lg">
      <div className="flex items-center gap-4">
        {/* <img src="/react.svg" className="w-16 h-16" /> */}
        <div>
          <h1 className="text-2xl font-bold">{job.position}</h1>
          <p className="text-gray-600">{job.company}</p>
        </div>
      </div>

      <div className="mt-6 text-gray-700">
        <p><strong>Posted:</strong> {job.postedAt}</p>
        <p><strong>Contract:</strong> {job.contract}</p>
        <p><strong>Location:</strong> {job.location}</p>
      </div>

      <div className="mt-6">
        <h2 className="font-bold mb-2 text-lg">Job Description</h2>
        <p>{job.description}</p>
      </div>

      <div className="mt-6">
        <h2 className="font-bold mb-2 text-lg">Skills Required</h2>
        <div className="flex gap-2 flex-wrap">
          {job.languages.map((lang, i) => (
            <span key={i} className="bg-green-100 px-2 py-1 rounded">
              {lang}
            </span>
          ))}
        </div>
      </div>
    </div>
  );





}

export default JobDetails