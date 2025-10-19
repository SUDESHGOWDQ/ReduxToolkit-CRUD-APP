import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Navbar from './Pages/Navbar/Navbar'
import Create from './Pages/Create/index'
import Edit from './Pages/Edit/index'
import Footer from './Pages/Footer/index'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
       return (
	       <div className='App'>
		       <BrowserRouter>
			       <Navbar/>
			       <Routes>
				       <Route path='/' element={<Home/>}/>
				       <Route path='/create' element={<Create/>}/>
				       <Route path='/edit/:id' element={<Edit/>}/>
				       <Route path='*' element={<h1>404 Not Found</h1>}/>
			       </Routes>
			       <Footer />
		       </BrowserRouter>
		       <ToastContainer position="top-right" autoClose={2000} />
	       </div>
       )
}

export default App