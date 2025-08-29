import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import {Link} from 'react-router-dom'



function Header() {
  const about="A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews."
  return (
      <Box sx={{ flexGrow: 1  }}>
      <AppBar position="static">
        <Toolbar>
          
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}>
              
              <img src="https://img.freepik.com/premium-vector/simple-letter-r-logo-design-template_9850-6017.jpg?w=360" width="40px" alt="" />
          </IconButton>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1 ,fontFamily: "'Cormorant Garamond', serif"}}>
            <Link to={'/'} className='text-light text-decoration-none'>rBuilder</Link>
          </Typography>
          <Button color="inherit">
            
            <Tooltip title={about}>
               <IconButton sx={{ mr: 2 , color:'white' , size:"large" , fontFamily: "'Cormorant Garamond', serif"}}>
                   About
               </IconButton>
            </Tooltip>

          </Button>
        </Toolbar>
      </AppBar>
      </Box>
   )
}

export default Header