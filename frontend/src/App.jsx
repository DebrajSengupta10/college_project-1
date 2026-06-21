import './App.css'
import Footer from './component/Footer'
import Header from './component/Header'
import TripPlanner from './pages/TripPlanner'
import TripResult  from './pages/TripResult'
import Hero from './component/Hero'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import { BrowserRouter, Routes, Route, } from 'react-router-dom';



function App() {
 

  return (
    <>
    <BrowserRouter>
      <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trip-planner" element={<TripPlanner/>} />
          <Route path="/trip-result" element={<TripResult />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<h1>404 Page Not Found</h1>} />
        </Routes>
      </BrowserRouter>
     <Footer />
      
    </>
  )
}

export default App
