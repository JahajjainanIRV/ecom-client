import { useState } from 'react'

import './App.css'
import { Route, Routes } from "react-router-dom";
import AuthLayout from './Component/auth/layout';
import AuthLogin from './Pages/auth/login';
import AuthRegister from './Pages/auth/register';
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      
     
      <Routes>
        <Route path='/auth' element={<AuthLayout />}>
          <Route path='login' element={<AuthLogin />} />
          <Route path='register' element={<AuthRegister />} />
        </Route>
      </Routes>
     

   </div>
  )
}

export default App
