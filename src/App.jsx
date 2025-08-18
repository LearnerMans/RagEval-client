import ProjectsDashboard from './components/ProjectsDashboard'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ProjectPage } from './pages'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProjectsDashboard />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
