import React, { useState } from 'react'
import { Plus, Lightbulb, Calendar, ArrowRight } from 'lucide-react'
import { Modal } from './Modal'

export function ProjectDashboard({ projects, onCreateProject, onSelectProject }) {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [projectForm, setProjectForm] = useState({ name: '', description: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (projectForm.name.trim()) {
      onCreateProject(projectForm)
      setProjectForm({ name: '', description: '' })
      setShowCreateModal(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-text-primary">
          Ignite your imagination,<br />
          <span className="text-primary">manifest your ideas</span>
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Transform vague concepts into tangible prototypes with AI-powered ideation tools
        </p>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary text-lg px-8 py-3 rounded-lg"
        >
          Start New Project
        </button>
      </div>

      {/* Projects Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Your Projects</h2>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-outline flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="card text-center py-12">
            <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-text-primary mb-2">No projects yet</h3>
            <p className="text-text-secondary mb-6">Create your first project to start ideating</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary"
            >
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="card hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => onSelectProject(project)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                </div>
                
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {project.name}
                </h3>
                <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{project.createdAt.toLocaleDateString()}</span>
                  </div>
                  <span>{project.ideas?.length || 0} ideas</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Project Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Project"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Project Name
            </label>
            <input
              type="text"
              value={projectForm.name}
              onChange={(e) => setProjectForm(prev => ({ ...prev, name: e.target.value }))}
              className="input-field"
              placeholder="Enter project name..."
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              value={projectForm.description}
              onChange={(e) => setProjectForm(prev => ({ ...prev, description: e.target.value }))}
              className="input-field"
              rows={3}
              placeholder="Describe your project idea..."
            />
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Project
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}