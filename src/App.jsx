import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { ProjectDashboard } from './components/ProjectDashboard'
import { IdeationWorkspace } from './components/IdeationWorkspace'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)
  const [projects, setProjects] = useState([
    {
      id: '1',
      name: 'Smart Home Assistant',
      description: 'AI-powered home automation system',
      createdAt: new Date('2024-01-15'),
      ideas: []
    }
  ])

  const handleCreateProject = (projectData) => {
    const newProject = {
      id: Date.now().toString(),
      ...projectData,
      createdAt: new Date(),
      ideas: []
    }
    setProjects(prev => [...prev, newProject])
  }

  const handleSelectProject = (project) => {
    setSelectedProject(project)
    setCurrentView('workspace')
  }

  const handleUpdateProject = (updatedProject) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p))
    setSelectedProject(updatedProject)
  }

  return (
    <AppShell 
      currentView={currentView} 
      onNavigate={setCurrentView}
      selectedProject={selectedProject}
    >
      {currentView === 'dashboard' && (
        <ProjectDashboard
          projects={projects}
          onCreateProject={handleCreateProject}
          onSelectProject={handleSelectProject}
        />
      )}
      {currentView === 'workspace' && selectedProject && (
        <IdeationWorkspace
          project={selectedProject}
          onUpdateProject={handleUpdateProject}
          onBack={() => setCurrentView('dashboard')}
        />
      )}
    </AppShell>
  )
}

export default App