import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import AddEdit from './pages/AddEdit'


function App() {
 

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/add' element={<AddEdit/>}/>
        <Route path='/:id/edit' element={<AddEdit/>}/>
      </Routes>
      <Footer/>
      
    </>
  )
}

export default App
