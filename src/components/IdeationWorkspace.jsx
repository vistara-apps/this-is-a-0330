import React, { useState } from 'react'
import { ArrowLeft, Lightbulb, Image, GitBranch, Map } from 'lucide-react'
import { AIIdeaExpander } from './AIIdeaExpander'
import { ConceptVisualizer } from './ConceptVisualizer'
import { ScenarioSimulator } from './ScenarioSimulator'
import { MindMapBoard } from './MindMapBoard'

export function IdeationWorkspace({ project, onUpdateProject, onBack }) {
  const [activeTab, setActiveTab] = useState('expander')

  const tabs = [
    { id: 'expander', label: 'AI Idea Expander', icon: Lightbulb },
    { id: 'visualizer', label: 'Concept Visualizer', icon: Image },
    { id: 'simulator', label: 'Scenario Simulator', icon: GitBranch },
    { id: 'mindmap', label: 'Mind Map', icon: Map },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="btn-outline flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">{project.name}</h1>
            <p className="text-text-secondary">{project.description}</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-1 py-4 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'expander' && (
          <AIIdeaExpander project={project} onUpdateProject={onUpdateProject} />
        )}
        {activeTab === 'visualizer' && (
          <ConceptVisualizer project={project} onUpdateProject={onUpdateProject} />
        )}
        {activeTab === 'simulator' && (
          <ScenarioSimulator project={project} onUpdateProject={onUpdateProject} />
        )}
        {activeTab === 'mindmap' && (
          <MindMapBoard project={project} onUpdateProject={onUpdateProject} />
        )}
      </div>
    </div>
  )
}