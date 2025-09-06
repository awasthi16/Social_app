import React from 'react'
import Sidebar from './Sidebar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Message from './Pages/Message'

const App = () => {
  return (
    <div>



<BrowserRouter>
<Sidebar/>

<Routes>
<Route  path='/' element={<Home/>}/>
<Route  path='/message' element={<Message/>}/>

</Routes>



</BrowserRouter>


    </div>
  )
}

export default App