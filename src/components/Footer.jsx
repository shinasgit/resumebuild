import React from 'react'
import { MdOutlineEmail } from "react-icons/md";
import { CiPhone } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiFacebook } from "react-icons/fi";
import { FaReact } from "react-icons/fa";

function Footer() {
  return (
    <div id="footer" className='d-flex justify-content-center align-items-center text-light' >
      <div className='text-center text-light'>
        
      <h2>Contact Us</h2>
      <h4><MdOutlineEmail />rbuilder@gmail.com</h4>
      <h4><CiPhone />788945612</h4>
      <h4>Connect With Us</h4>
      <div className='d-flex justify-content-center fs-4 mt-3'>
        <FaInstagram className='me-3'/>
        <FaXTwitter  className='me-3'/>
        <FiFacebook  className='me-3'/>
      </div>
      <h5 className='mt-2'>Designed and built using react<FaReact /></h5>


      </div>
    </div>
  )
}

export default Footer