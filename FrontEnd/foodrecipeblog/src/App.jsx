import { useState } from 'react'
import router from './router'
import {RouterProvider} from 'react-router-dom'
import { Home } from './pages/home'
import './App.css'

function App() {

  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    
    </>
  )
}

export default App
