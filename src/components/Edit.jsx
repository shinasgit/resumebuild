import { FaEdit } from "react-icons/fa";
import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import { CgOverflow } from "react-icons/cg";
import { editResumeAPI, getAResumeAPI } from "../services/allAPI";
import swal from 'sweetalert';


const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: "background.paper",
  border: "2px solid #116ffdc1",
  boxShadow: 24,
  p: 4,
};

function Edit({ resumeId ,setUpdateUserInput}) {

  const [userSkill,setUserSkill] = React.useState("")

  const [userInput, setUserInput] = React.useState({});

  const [open, setOpen] = React.useState(false);
  // console.log(resumeId);
  console.log(userInput);

  React.useEffect(() => {
    resumeId && getEditResumeDetails();
  }, [resumeId]);

  const getEditResumeDetails = async () => {
    try {
      const result = await getAResumeAPI(resumeId);
      setUserInput(result?.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const addSkill = ()=>{
    if(userSkill){
      if(userInput.skills.includes(userSkill)){
      alert('Given Skill is already existing!!! add another..')
      }
      else{
      // userInput.skills.push(inputSkill)
      setUserInput({...userInput,skills:[...userInput.skills,userSkill]})
      }
      //to clear add skill textbox
      setUserSkill('')
    }
  }

  const removeSkill = (skill)=>{
    setUserInput({...userInput,skills:userInput.skills.filter(item=>item!=skill)})
  }

  const handleResumeUpdate = async ()=>{
    try{
      const result = await editResumeAPI(userInput?.id,userInput)
      setUpdateUserInput(result?.data)
      swal("Success!","Resume Updated Successfully!","success")
      handleClose()
    }
    catch(err){
      console.log(err);
      
    }
  }

  return (
    <>
      <button onClick={handleOpen} className="btn fs-3">
        <FaEdit />
      </button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            {/* personal details */}
            <h3>Personal Details</h3>
            <div className="d-flex row p-3">
              <TextField
                id="standard-basic-name"
                label="Full Name"
                variant="standard"
                onChange={(e) =>
                  setUserInput({...userInput,
                    personalData: {
                      ...userInput.personalData,
                      name: e.target.value,
                    },
                  })
                }
                value={userInput?.personalData?.name}
              />
              <TextField
                id="standard-basic-job"
                label="Job Title"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personalData: {
                      ...userInput.personalData,
                      jobTitle: e.target.value,
                    },
                  })
                }
                value={userInput?.personalData?.jobTitle}
              />
              <TextField id="standard-basic-location" label="Location" variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personalData: {
                      ...userInput.personalData,
                      location: e.target.value,
                    },
                  })
                }
                value={userInput?.personalData?.location}
              />
            </div>

            {/* >Contact Details */}
            <h3>Contact Details</h3>
            <div className="d-flex row p-3">
              <TextField id="standard-basic-email" label="Email" variant="standard" onChange={e=>setUserInput({...userInput,personalData:{...userInput.personalData,email:e.target.value}})} value={userInput?.personalData?.email}/>
              <TextField id="standard-basic-phone" label="Phone Number" variant="standard" onChange={e=>setUserInput({...userInput,personalData:{...userInput.personalData,phone:e.target.value}})} value={userInput?.personalData?.phone}/>
              <TextField id="standard-basic-github" label="Github Profile link" variant="standard" onChange={e=>setUserInput({...userInput,personalData:{...userInput.personalData,github:e.target.value}})} value={userInput?.personalData?.github}/>
              <TextField id="standard-basic-linkedin" label="Linkedin Profile link" variant="standard" onChange={e=>setUserInput({...userInput,personalData:{...userInput.personalData,linkedin:e.target.value}})} value={userInput?.personalData?.linkedin}/>
              <TextField id="standard-basic-portfolio" label="Portfolio link" variant="standard" onChange={e=>setUserInput({...userInput,personalData:{...userInput.personalData,portfolio:e.target.value}})} value={userInput?.personalData?.portfolio}/>
            </div>

            {/* Education Details */}
            <h3>Education Details</h3>
            <div className="d-flex row p-3">
              <TextField id="standard-basic-course" label="Course Name" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,course:e.target.value}})} value={userInput?.education?.course}/>
              <TextField id="standard-basic-college" label="College Name" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,college:e.target.value}})} value={userInput?.education?.college}/>
              <TextField id="standard-basic-university" label="University" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,university:e.target.value}})} value={userInput?.education?.university}/>
              <TextField id="standard-basic-year" label="Year of Passout" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,year:e.target.value}})} value={userInput?.education?.year}/>
            </div>

            {/* Professional Detail */}
            <h3>Professional Details</h3>
            <div className="d-flex row p-3">
              <TextField id="standard-basic-role" label="Job or Internship" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience,jobRole:e.target.value}})} value={userInput?.experience?.jobRole}/>
              <TextField id="standard-basic-company" label="Company Name" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience,company:e.target.value}})} value={userInput?.experience?.company}/>
              <TextField id="standard-basic-clocation" label="Company Location" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience,jobLocation:e.target.value}})} value={userInput?.experience?.jobLocation}/>
              <TextField id="standard-basic-duration" label="Duration" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience,duration:e.target.value}})} value={userInput?.experience?.duration}/>
            </div>

            {/* Skills */}
            <h3>Skills</h3>
            <div className="d-flex align-items-center justify-content-between p-3">
              <TextField onChange={e=>setUserSkill(e.target.value)} value={userSkill} sx={{ width: "1100px" }} id="standard-basic-skill" label="Add Skills" variant="standard" />
              <Button onClick={addSkill} variant="text">Add</Button>
            </div>
            <h6>Selected Skills</h6>
            {/*span mnust duplicate according to user to the user added skill*/ }
            <div className="d-flex my-4">
              {
                userInput?.skills?.length>0 &&
                userInput?.skills?.map(item=>(
                  <span key={item} className="btn btn-outline-primary d-flex align-items-center justify-content-center me-2"> {item} <button onClick={()=>removeSkill(item)} className="text-light btn">X</button> </span>
                ))
              }
            </div>

            {/* Professional Summary */}
            <h3>Professional Summary</h3>
            <div className="d-flex row p-3">
              <TextField id="standard-basic-summary" label="Write a short summary of yourself" multilinerows={4} defaultValue={"Enthusiastic and detail-oriented Computer Science Engineering graduate with strong skills in web development, programming (Python, Java, C), and problem-solving. Passionate about building efficient software solutions and eager to contribute to innovative projects while continuously learning new technologies."} variant="standard" onChange={e=>setUserInput({...userInput,summary:e.target.value})} value={userInput?.summary}/>
            </div>
          </Typography>
          <Button onClick={handleResumeUpdate} variant="contained">UPDATE</Button>
        </Box>
      </Modal>
    </>
  );
}

export default Edit;
