import React from 'react'
import { Link } from 'react-router-dom'



function PageNotFound() {
  return (
    <div style={{height:'80vh'}} className='d-flex flex-column justify-content-center align-items-center'>
      <img src="https://assets.dochipo.com/editor/animations/404-error/3acd113a-bcf3-4aae-9785-1dbbe6a2cb7c.gif" alt="" height={'400px'} width={'400px'} />
      <h1>Page Not Found</h1>
      <h3>Sorry ,we couldn't Find the page</h3>
      <Link to={'/'}><button className='btn btn-primary'>Go To Home</button></Link>
    </div>
  )
}

export default PageNotFound