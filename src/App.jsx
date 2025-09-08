import React, { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { AuthPage } from './components/Auth/AuthPage'
import { AppShell } from './components/AppShell'
import { ProjectDashboard } from './components/ProjectDashboard'
import { IdeationWorkspace } from './components/IdeationWorkspace'
import { projectService, dbUtils } from './services/database'
import { Toaster } from 'react-hot-toast'
import toast from 'react-hot-toast'

function AppContent() {
  const { user, loading: authLoading } = useAuth()
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)

  // Load user projects when authenticated
  useEffect(() => {
    if (user) {
      loadProjects()
    } else {
      setProjects([])
      setSelectedProject(null)
      setCurrentView('dashboard')
    }
  }, [user])

  const loadProjects = async () => {
    if (!user) return
    
    try {
      setLoading(true)
      const userProjects = await projectService.getProjects(user.id)
      setProjects(userProjects)
    } catch (error) {
      console.error('Error loading projects:', error)
      toast.error('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProject = async (projectData) => {
    if (!user) return

    try {
      const newProject = {
        projectId: dbUtils.generateId(),
        userId: user.id,
        ...projectData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      const createdProject = await projectService.createProject(newProject)
      setProjects(prev => [createdProject, ...prev])
      toast.success('Project created successfully!')
      return createdProject
    } catch (error) {
      console.error('Error creating project:', error)
      toast.error('Failed to create project')
      throw error
    }
  }

  const handleSelectProject = (project) => {
    setSelectedProject(project)
    setCurrentView('workspace')
  }

  const handleUpdateProject = async (updatedProject) => {
    try {
      const updated = await projectService.updateProject(
        updatedProject.projectId, 
        {
          ...updatedProject,
          updatedAt: new Date().toISOString()
        }
      )
      
      setProjects(prev => prev.map(p => 
        p.projectId === updated.projectId ? updated : p
      ))
      setSelectedProject(updated)
      toast.success('Project updated successfully!')
    } catch (error) {
      console.error('Error updating project:', error)
      toast.error('Failed to update project')
    }
  }

  // Show loading spinner during auth check
  if (authLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading...</p>
        </div>
      </div>
    )
  }

  // Show auth page if not authenticated
  if (!user) {
    return <AuthPage />
  }

  // Show main app if authenticated
  return (
    <AppShell 
      currentView={currentView} 
      onNavigate={setCurrentView}
      selectedProject={selectedProject}
    >
      {currentView === 'dashboard' && (
        <ProjectDashboard
          projects={projects}
          loading={loading}
          onCreateProject={handleCreateProject}
          onSelectProject={handleSelectProject}
          onRefresh={loadProjects}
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

function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'hsl(210 20% 100%)',
            color: 'hsl(210 20% 15%)',
            border: '1px solid hsl(210 20% 90%)',
            borderRadius: '8px',
          },
        }}
      />
    </AuthProvider>
  )
}

export default App
