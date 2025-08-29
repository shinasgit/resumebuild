import React ,{useEffect, useState} from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import { Link } from 'react-router-dom'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { IoMdArrowRoundBack } from "react-icons/io";
import Edit from './Edit'
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { addResumeDownloadAPI } from '../services/allAPI';



function Preview({setUserInput,userInput,finish,resumeId}) {
  // console.log(userInput);

const [downloadStatus,setDownloadStatus] = useState(false)



  
const downloadCV = async ()=>{
      const input = document.getElementById('previewResult')
      const canva = await html2canvas(input,{scale:2})
      const imgURL = canva.toDataURL('image/png')
      console.log(imgURL);

      const pdf = new jsPDF()
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()

      pdf.addImage(imgURL,'PNG',0,0,pdfWidth,pdfHeight)
      pdf.save('resume.pdf')

      // get date 

      const localTimeDAte = new Date()
      const timeStamp = `${localTimeDAte.toLocaleDateString()}, ${localTimeDAte.toLocaleTimeString()}`
      console.log(timeStamp);

      //add dwld  cv to json using api call
      try {
        const result = await addResumeDownloadAPI({...userInput,imgURL,timeStamp})
        console.log(result);
        setDownloadStatus(true)
        
        
      } catch (error) {
        console.log(error);
        
      }
      
  }

  return (
    <>
    
    {userInput.personalData.name!="" &&
    <>
    <div>
      <Stack direction={'row'} sx={{ margin: '40px', justifyContent: 'flex-end' }}>
  
        { 
        finish &&  <Stack direction={'row'} className='d-flex align-items-center ' >
            {/* download */}
            <button className='btn fs-3 text-primary' onClick={downloadCV} ><FaFileDownload /></button>

            {/* edit */}
            <div><Edit resumeId={resumeId} setUpdateUserInput={setUserInput} /></div>

            {
              downloadStatus && 
              <>
              
  
            {/* history */}
            <Link to={'/History'} className='btn fs-3 text-primary' ><FaHistory /></Link>
              </>
            }
            
            <div className='d-flex align-items-center  ' >
              <Link to={'/resume'} className='btn  text-primary fw-bold ' >BACK</Link>
            </div>
          </Stack>
           }
  
        </Stack>

    <Box component="section">
      
      <Paper id={"previewResult"} elevation={3} sx={{my:5, p: 2,textAlign:"center" }}>
        <h2>{userInput.personalData.name}</h2>
        <h5>{userInput.personalData.jobTitle}</h5>
        <p><span>{userInput.personalData.location}</span> | <span>{userInput.personalData.email}</span> | <span>{userInput.personalData.phone}</span></p>
        <p>
            <Link href={userInput.personalData.github}>GITHUB</Link> |  
            <Link href={userInput.personalData.linkedin}>LINKEDIN</Link> |  
            <Link href={userInput.personalData.portfolio}>PORTFOLIO</Link>
        </p>
        <Divider sx={{fontSize:'25px'}}>Summary</Divider>
        <p className='fs-5 text-start'>{userInput.summary}</p>

        <Divider sx={{fontSize:'25px',marginBottom:'10px'}}>Education</Divider>
        <h5>{userInput.education.course}</h5>
        <p><span>{userInput.education.college}</span> | <span>{userInput.education.university}</span> | <span>{userInput.education.year}</span></p>
        
        <Divider sx={{fontSize:'25px',marginBottom:'10px'}}>Professional Experience</Divider>
        <h5>{userInput.experience.jobRole}</h5>
        <p><span>{userInput.experience.company}</span> | <span>{userInput.experience.jobLocation}</span> | <span>{userInput.experience.duration}</span></p>

        <Divider sx={{fontSize:'25px',marginBottom:'10px'}}>Skills</Divider>
        <Stack justifyContent={'space-evenly'} direction="row" sx={{flexWrap:'wrap',gap:'10px'}}>
           { userInput.skills?.map(skill=>(
            <Button className='' variant="contained">{skill}</Button>
           ))}
      
        </Stack>

      </Paper>
    </Box>
    </div>
    </>}
    </>
  )
}

export default Preview
