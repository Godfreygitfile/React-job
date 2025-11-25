import React,{useState}from 'react'

function Navabar({search}) {
    const [isOpen, setIsOpen] = useState(false);

  return (
    <>
    <nav className='bg-blue-600  text-white px-6 py-4'>
        <div className='container flex flex-wrap items-center justify-between'>
          <h1 className='text-4xl  font-bold'>JobFinder</h1>
      
       {/**/}
       <div className="max-w-md mx-auto mt-6 pb-2 mb-2">
      <div className="flex items-center border border-gray-300 rounded-lg shadow-sm">
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-white text-black  px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onKeyUp={(e)=>search(e.target.value)}
        />
        <button className="bg-white-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700">
          Search
        </button>
      </div>
    </div>

    {/**/}
      <ul className='flex md:flex space-x-6 items-center'>
      <li><a href="#" className="hover:text-gray-200">Home</a></li>
          <li><a href="#" className="hover:text-gray-200">jobs</a></li>
          <li><a href="#" className="hover:text-gray-200">post a job</a></li>
      </ul>
  </div>
 </nav>
    
    </>
  )
}

export default Navabar