import React, { useState } from 'react'
import { Send, Sparkles, Lightbulb, Plus } from 'lucide-react'
import { AIResponseBox } from './AIResponseBox'
import { aiService } from '../lib/openai'
import { ideaService, dbUtils } from '../services/database'
import toast from 'react-hot-toast'

export function AIIdeaExpander({ project, onUpdateProject }) {
  const [input, setInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [expandedIdeas, setExpandedIdeas] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    setIsGenerating(true)
    
    try {
      const context = `Project: ${project.projectName}\nDescription: ${project.description}`
      const expansions = await aiService.expandIdea(input, context)
      setExpandedIdeas(expansions)
    } catch (error) {
      console.error('Error expanding idea:', error)
      toast.error('Failed to expand idea. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const addIdeaToProject = async (idea) => {
    try {
      const newIdea = {
        ideaId: dbUtils.generateId(),
        projectId: project.projectId,
        title: idea.title,
        details: idea.description,
        generatedByAI: true,
        createdAt: new Date().toISOString()
      }
      
      // Save to database
      const savedIdea = await ideaService.createIdea(newIdea)
      
      // Update project with new idea
      const updatedProject = {
        ...project,
        ideas: [...(project.ideas || []), savedIdea]
      }
      
      onUpdateProject(updatedProject)
      toast.success('Idea added to project!')
    } catch (error) {
      console.error('Error adding idea:', error)
      toast.error('Failed to add idea to project')
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-xl font-semibold">AI Idea Expander</h2>
        </div>
        
        <p className="text-text-secondary mb-6">
          Describe your core idea or pain point, and AI will generate diverse "what if" scenarios and potential applications.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Your Core Idea or Pain Point
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="input-field"
              rows={4}
              placeholder="Describe your idea, problem, or concept that you'd like to explore..."
              disabled={isGenerating}
            />
          </div>
          
          <button
            type="submit"
            disabled={!input.trim() || isGenerating}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isGenerating ? 'Generating Ideas...' : 'Expand My Idea'}</span>
          </button>
        </form>
      </div>

      {/* AI Response */}
      <AIResponseBox
        isLoading={isGenerating}
        title="Expanded Ideas & Scenarios"
      >
        {expandedIdeas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {expandedIdeas.map((idea, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <Lightbulb className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <h3 className="font-medium text-text-primary">{idea.title}</h3>
                  </div>
                  <button
                    onClick={() => addIdeaToProject(idea)}
                    className="text-primary hover:text-primary/80 transition-colors"
                    title="Add to project"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-text-secondary">{idea.description}</p>
                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  {idea.category}
                </span>
              </div>
            ))}
          </div>
        )}
      </AIResponseBox>

      {/* Project Ideas */}
      {project.ideas && project.ideas.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Saved Ideas ({project.ideas.length})</h3>
          <div className="space-y-3">
            {project.ideas.map((idea) => (
              <div key={idea.id} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-accent" />
                  <h4 className="font-medium text-text-primary">{idea.title}</h4>
                  {idea.generatedByAI && (
                    <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">AI</span>
                  )}
                </div>
                <p className="text-sm text-text-secondary">{idea.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
