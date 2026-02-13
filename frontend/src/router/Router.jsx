import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedLayout from './ProtectedLayout'
import Dashboard from '../pages/Dashboard'
import Project from '../pages/Project'
import ProjectDetail from '../pages/ProjectDetail'
import Login from '../pages/Login'
import Register from '../pages/Register'

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProtectedLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Project />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Router