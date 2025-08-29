import React from 'react'
import { Link } from 'react-router-dom'

function Landingpage() {
  return (
    
    <>
    <section className='container-fluid' style={{width:'100%' , overflowX:'hidden' , height:'450px',backgroundImage:"url('https://cdn.vysokeskoly.cz/czech-universities/uploads/2020/10/77.jpg')" , backgroundAttachment:"fixed" , backgroundPosition:"top" , backgroundSize:"cover"}} id="part1">
      <div className="row pt-5">
        <div className="col-12 col-md-4"></div>
        <div className="col-12 col-md-4 shadow box border py-5 rounded my-5  text-center ">
          <h3>Designed to get hired</h3>
          <h4>Your skills,your story ,your next job - all in one.</h4>
          <Link to={'/resume'}>
             <button className='btn btn-primary'>Make your Resume</button>
          </Link>
        </div>
        <div className="col-12 col-md-4"></div>
        </div>               
    </section>

    {/* Tools */}

    <section className='tools p-5'>
      <h1 className='text-center'>Tools</h1>
      <div className="row align-items-center">
        <div className="col-12 col-md-6 tool-content p-5">
          <h4>Resume</h4>
          <p>Createb unlimited new Resumes and easily edit them afterwards.</p>

          <h4>Cover letters</h4>
          <p>Easily write professional cover letters.               </p>

          <h4>Jobs</h4>
          <p>Automatically recieve new and relevant job postings.</p>

          <h4>Applications</h4>
          <p>Effortlessly manage and track your job applications in an organized manner.</p>
        </div>
      <div className="col-12 col-md-6 tool-img">
        <img src="https://img.freepik.com/free-photo/closeup-candidate-giving-his-cv-while-applying-job-office_637285-6571.jpg" alt="" />
      </div>
      </div>
    </section>

    {/*  */}

    <section className='container-fluid' style={{width:'100%' , overflowX:'hidden' , height:'450px',backgroundImage:"url('https://cdn.vysokeskoly.cz/czech-universities/uploads/2020/10/77.jpg')" , backgroundAttachment:"fixed" , backgroundPosition:"top" , backgroundSize:"cover"}} id="part1">           
    </section>

    {/* testimony */}

    <section className='tools p-5'>
      <h1 className='text-center'>Tools</h1>
      <div className="row align-items-center">
        <div className="col-12 col-md-6 tool-content p-5">
          <h4>Trusted by professionals</h4>
          <p>At LiveCareer, we dont just help to create resumes.</p>

          
        </div>
      <div className="col-12 col-md-6 tool-img">
        <div className="row pt-3">
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/originals/16/95/fb/1695fbfdba812d53ae8ba601c7b99939.webp" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://e1.pxfuel.com/desktop-wallpaper/923/279/desktop-wallpaper-brazilian-footballer-n-e-y-m-a-r-11-neymar-black-and-white-thumbnail.jpg" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/564x/b1/f0/5d/b1f05d656517223fb81c0eb1ca7758d9.jpg" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/736x/71/18/aa/7118aacdca17a001a562f59ab56de647.jpg" alt="" />
          </div>
        </div>

        <div className="row pt-3">
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/originals/16/95/fb/1695fbfdba812d53ae8ba601c7b99939.webp" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://e1.pxfuel.com/desktop-wallpaper/923/279/desktop-wallpaper-brazilian-footballer-n-e-y-m-a-r-11-neymar-black-and-white-thumbnail.jpg" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/564x/b1/f0/5d/b1f05d656517223fb81c0eb1ca7758d9.jpg" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/736x/71/18/aa/7118aacdca17a001a562f59ab56de647.jpg" alt="" />
          </div>
        </div>

        <div className="row pt-3">
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/originals/16/95/fb/1695fbfdba812d53ae8ba601c7b99939.webp" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://e1.pxfuel.com/desktop-wallpaper/923/279/desktop-wallpaper-brazilian-footballer-n-e-y-m-a-r-11-neymar-black-and-white-thumbnail.jpg" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/564x/b1/f0/5d/b1f05d656517223fb81c0eb1ca7758d9.jpg" alt="" />
          </div>
          <div className="col-md-3">
            <img className='w-75' style={{height:"150px"}} src="https://i.pinimg.com/736x/71/18/aa/7118aacdca17a001a562f59ab56de647.jpg" alt="" />
          </div>
        </div>
      </div>
      </div>
    </section>

    {/*  */}

    


    </>
  )
}

export default Landingpage