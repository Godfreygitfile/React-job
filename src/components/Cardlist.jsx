import React from "react";
import { Link } from "react-router-dom"; // ✅ make sure this is imported
import logo from "../assets/react.svg";

function Card({ jobs }) {
  return (
    <div className="max-w-4xl mx-auto my-6 space-y-6">
      {jobs.length > 0 ? (
        jobs.map((job) => (
          <Link to={`/job/${job.id}`} key={job.id}>
            <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer hover:shadow-lg transition mb-6">
              
              {/* Left Side - Logo + Job Info */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img src={logo} alt="Logo" className="w-16 h-16 object-contain" />

                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-gray-800">{job.company}</span>

                    {job.new && (
                      <span className="bg-green-400 text-white px-2 py-1 text-xs rounded-full uppercase">
                        New
                      </span>
                    )}

                    {job.featured && (
                      <span className="bg-black text-white px-2 py-1 text-xs rounded-full uppercase">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="mb-2 font-bold text-lg">{job.position}</h3>

                  <div className="text-sm text-gray-600 flex flex-wrap gap-4">
                    <span>{job.postedAt}</span>
                    <span>{job.contract}</span>
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>

              {/* Right Side - Skills */}
              <section className="flex flex-wrap gap-2">
                {job.languages.map((skill, index) => (
                  <span key={index} className="bg-green-100 rounded-md px-2 py-1">
                    {skill}
                  </span>
                ))}
              </section>

            </div>
          </Link>
        ))
      ) : (
        <p className="text-center text-gray-500">No jobs found</p>
      )}
    </div>
  );
}

export default Card;
