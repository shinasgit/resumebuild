import React from 'react'
import { SiGooglesheets } from "react-icons/si";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom'

function ResumeGenerator() {
  return (
    <div>
      <h1 className='text-center mt-5'>Create a Job winning Resumes in minutes</h1>
      <div className="row">
        <div className="col-12 col-md-1"></div>
        <div className="col-12 col-md-4 shadow box border py-5 rounded my-5  text-center">
          <SiGooglesheets className='fs-1 mb-4' />
          <h3>Add your Information</h3>
          <p>Add pre-written examples to each section</p>
          <h3>Step 1</h3>
        </div>
        <div className="col-12 col-md-2"></div>
        <div className="col-12 col-md-4 shadow box border py-5 rounded my-5  text-center">
          <FaFileDownload className='fs-1 mb-4'/>
          <h3>Download Your Resume</h3>
          <p>Download and start applying</p>
          <h3>Step 2</h3>
        </div>
        <div className="col-12 col-md-1"></div>
      </div>

      <div className='d-flex justify-content-center align-items-center my-5'>
        <Link to={'/form'}>
             <button className='btn btn-danger'>Let's Start</button>
        </Link>
      </div>

    </div>
  )
}

export default ResumeGenerator