import React, { useState } from 'react'
import { Image, Download, Wand2 } from 'lucide-react'
import { AIResponseBox } from './AIResponseBox'

export function ConceptVisualizer({ project, onUpdateProject }) {
  const [selectedIdea, setSelectedIdea] = useState('')
  const [customPrompt, setCustomPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedMockups, setGeneratedMockups] = useState([])

  const handleGenerate = async (e) => {
    e.preventDefault()
    if (!selectedIdea && !customPrompt.trim()) return

    setIsGenerating(true)
    
    // Simulate AI image generation (replace with actual DALL-E call)
    setTimeout(() => {
      const mockMockups = [
        {
          id: '1',
          type: 'wireframe',
          imageUrl: 'https://via.placeholder.com/400x300/6366f1/ffffff?text=App+Wireframe',
          description: 'Mobile app wireframe showing main dashboard'
        },
        {
          id: '2',
          type: 'ui-concept',
          imageUrl: 'https://via.placeholder.com/400x300/06b6d4/ffffff?text=UI+Concept',
          description: 'High-fidelity UI concept with modern design'
        },
        {
          id: '3',
          type: 'product-mockup',
          imageUrl: 'https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Product+Mockup',
          description: 'Physical product mockup visualization'
        }
      ]
      
      setGeneratedMockups(mockMockups)
      setIsGenerating(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
            <Image className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-xl font-semibold">AI Concept Visualizer</h2>
        </div>
        
        <p className="text-text-secondary mb-6">
          Generate visual mockups, wireframes, or product concepts based on your ideas.
        </p>

        <form onSubmit={handleGenerate} className="space-y-4">
          {project.ideas && project.ideas.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Select an Idea to Visualize
              </label>
              <select
                value={selectedIdea}
                onChange={(e) => setSelectedIdea(e.target.value)}
                className="input-field"
              >
                <option value="">Choose an idea...</option>
                {project.ideas.map((idea) => (
                  <option key={idea.id} value={idea.id}>
                    {idea.title}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Custom Visualization Prompt
            </label>
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="input-field"
              rows={3}
              placeholder="Describe what you want to visualize (e.g., 'mobile app interface for smart home control', 'product packaging design', 'user journey wireframe')"
              disabled={isGenerating}
            />
          </div>
          
          <button
            type="submit"
            disabled={(!selectedIdea && !customPrompt.trim()) || isGenerating}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50"
          >
            <Wand2 className="w-4 h-4" />
            <span>{isGenerating ? 'Generating Visuals...' : 'Generate Mockups'}</span>
          </button>
        </form>
      </div>

      {/* Generated Mockups */}
      <AIResponseBox
        isLoading={isGenerating}
        title="Generated Visual Concepts"
      >
        {generatedMockups.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {generatedMockups.map((mockup) => (
              <div key={mockup.id} className="border border-gray-200 rounded-lg overflow-hidden">
                <img
                  src={mockup.imageUrl}
                  alt={mockup.description}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 space-y-3">
                  <p className="text-sm text-text-secondary">{mockup.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {mockup.type}
                    </span>
                    <button className="text-primary hover:text-primary/80 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </AIResponseBox>
    </div>
  )
}