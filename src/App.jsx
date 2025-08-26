import './App.css'
import LoginPage from './components/LoginPage'
import Profile from './components/Profile'
import Home from './components/Home'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import PageNotFound from './components/PageNotFound'

function App() {


  return (
   
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<LoginPage/>}/>
        
        <Route path='/' element={
          <ProtectedRoute>
            <Home/>
          </ProtectedRoute>
        }/>
        
        <Route path='/profile/:id?' element={
          <ProtectedRoute>
            <Profile></Profile>
          </ProtectedRoute>
        }/>

        <Route path='/*' element={
          <ProtectedRoute>
            <PageNotFound></PageNotFound>
          </ProtectedRoute>
        }/>
      </Routes>
    </BrowserRouter>
      
  
  )
}

export default App
