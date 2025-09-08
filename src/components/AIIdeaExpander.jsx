import React, { useState } from 'react'
import { Send, Sparkles, Lightbulb, Plus } from 'lucide-react'
import { AIResponseBox } from './AIResponseBox'

export function AIIdeaExpander({ project, onUpdateProject }) {
  const [input, setInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [expandedIdeas, setExpandedIdeas] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    setIsGenerating(true)
    
    // Simulate AI response (replace with actual OpenAI call)
    setTimeout(() => {
      const mockExpansions = [
        {
          title: "Smart Home Energy Optimization",
          description: "What if your assistant could predict energy usage patterns and automatically adjust settings to minimize costs while maintaining comfort?",
          category: "Energy Efficiency"
        },
        {
          title: "Predictive Maintenance Assistant",
          description: "What if the system could detect potential appliance failures before they happen and schedule maintenance proactively?",
          category: "Predictive Analytics"
        },
        {
          title: "Voice-Controlled Everything",
          description: "What if every device in your home could be controlled through natural language, creating a seamless voice interface?",
          category: "User Interface"
        },
        {
          title: "Adaptive Learning Environment",
          description: "What if your home could learn your daily routines and automatically adjust lighting, temperature, and ambiance to optimize productivity?",
          category: "Personalization"
        }
      ]
      
      setExpandedIdeas(mockExpansions)
      setIsGenerating(false)
    }, 2000)
  }

  const addIdeaToProject = (idea) => {
    const newIdea = {
      id: Date.now().toString(),
      projectId: project.id,
      title: idea.title,
      details: idea.description,
      generatedByAI: true,
      createdAt: new Date()
    }
    
    const updatedProject = {
      ...project,
      ideas: [...(project.ideas || []), newIdea]
    }
    
    onUpdateProject(updatedProject)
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