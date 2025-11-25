import React ,{useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navabar from './components/Navabar'
import Joblist from './pages/joblist'
import Cardlist  from './components/Cardlist'
import jobsdata from './data/jobs.json'
import { Routes, Route } from "react-router-dom";
import JobDetails from './components/JobDetails'


function App() {

  //create state...
const [search,setSearch] = useState('');

useEffect(()=>{
  console.log(search);
},[search])

//filter jobs based on search term

const filteredJobs = jobsdata.filter(job =>
  job.position.toLowerCase().includes(search.toLowerCase()) ||   // ✅ position instead of title
  job.company.toLowerCase().includes(search.toLowerCase()) ||   // ✅ company still correct
  job.role.toLowerCase().includes(search.toLowerCase()) ||      // ✅ role exists in JSON
  job.level.toLowerCase().includes(search.toLowerCase()) ||     // ✅ level exists in JSON
  job.languages.some(lang => lang.toLowerCase().includes(search.toLowerCase())) || // ✅ languages array
  job.tools.some(tool => tool.toLowerCase().includes(search.toLowerCase()))        // ✅ tools array
);





  return (
    <>
     <Navabar search={setSearch}/>
     {/* <Cardlist jobs={filteredJobs}/> */}
     <Routes>
        <Route path="/" element={<Cardlist jobs={filteredJobs} />} />
        <Route path="/job/:id" element={<JobDetails />} />
      </Routes>


     {/* <Cardlist/>
     <Cardlist/> */}
    </>
  )
}

export default App
