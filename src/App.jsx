import './App.css'
import Header from "./components/Header"
import Footer from './components/Footer';
import { Route , Routes } from 'react-router-dom';
import History from './pages/History';
import Landingpage from './pages/Landingpage';
import PageNotFound from './pages/PageNotFound';
import ResumeGenerator from './pages/ResumeGenerator';
import Userform from './pages/Userform';


function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Landingpage/>}/>
      <Route path='/resume' element={<ResumeGenerator/>} />
      <Route path='/form' element={<Userform/>} />
      <Route path='/history' element={<History/>} />
      <Route path='/*' element={<PageNotFound/>} />
    </Routes>
    <Footer/>
    </>
  )
}

export default App
