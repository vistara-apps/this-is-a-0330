import React, { useState } from 'react'
import { Play, GitBranch, User, ArrowRight } from 'lucide-react'
import { AIResponseBox } from './AIResponseBox'
import { aiService } from '../lib/openai'
import { scenarioService, dbUtils } from '../services/database'
import toast from 'react-hot-toast'

export function ScenarioSimulator({ project, onUpdateProject }) {
  const [scenario, setScenario] = useState('')
  const [userJourney, setUserJourney] = useState('')
  const [selectedIdea, setSelectedIdea] = useState('')
  const [isSimulating, setIsSimulating] = useState(false)
  const [simulationResults, setSimulationResults] = useState(null)

  const handleSimulate = async (e) => {
    e.preventDefault()
    if (!scenario.trim() || !userJourney.trim()) return

    setIsSimulating(true)
    
    try {
      const ideaDescription = selectedIdea ? 
        project.ideas?.find(i => i.ideaId === selectedIdea)?.details || scenario :
        scenario
        
      const results = await aiService.simulateScenario(ideaDescription, userJourney)
      
      // Save simulation to database if we have a selected idea
      if (selectedIdea) {
        const simulationData = {
          simulationId: dbUtils.generateId(),
          ideaId: selectedIdea,
          flowDescription: userJourney,
          simulationResults: JSON.stringify(results),
          createdAt: new Date().toISOString()
        }
        await scenarioService.createSimulation(simulationData)
      }
      
      setSimulationResults(results)
      toast.success('Scenario simulation completed!')
    } catch (error) {
      console.error('Error simulating scenario:', error)
      toast.error('Failed to simulate scenario. Please try again.')
    } finally {
      setIsSimulating(false)
    }
  }

  const getFrictionColor = (friction) => {
    switch (friction) {
      case 'low': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'high': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <GitBranch className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-xl font-semibold">Interactive Scenario Simulator</h2>
        </div>
        
        <p className="text-text-secondary mb-6">
          Define user journeys and interaction flows to simulate user experience and identify potential friction points.
        </p>

        <form onSubmit={handleSimulate} className="space-y-4">
          {project.ideas && project.ideas.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Select Idea to Test (Optional)
              </label>
              <select
                value={selectedIdea}
                onChange={(e) => setSelectedIdea(e.target.value)}
                className="input-field"
                disabled={isSimulating}
              >
                <option value="">Choose an idea or describe custom scenario below...</option>
                {project.ideas.map((idea) => (
                  <option key={idea.ideaId} value={idea.ideaId}>
                    {idea.title}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Scenario Description
            </label>
            <textarea
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="input-field"
              rows={3}
              placeholder="Describe the scenario you want to test (e.g., 'First-time user setting up smart home automation')"
              disabled={isSimulating}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              User Journey Steps
            </label>
            <textarea
              value={userJourney}
              onChange={(e) => setUserJourney(e.target.value)}
              className="input-field"
              rows={4}
              placeholder="List the key steps in the user journey, one per line:&#10;1. User opens the app&#10;2. User connects a device&#10;3. User creates automation rule&#10;4. User tests the automation"
              disabled={isSimulating}
            />
          </div>
          
          <button
            type="submit"
            disabled={!scenario.trim() || !userJourney.trim() || isSimulating}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            <span>{isSimulating ? 'Simulating...' : 'Run Simulation'}</span>
          </button>
        </form>
      </div>

      {/* Simulation Results */}
      <AIResponseBox
        isLoading={isSimulating}
        title="Simulation Results"
      >
        {simulationResults && (
          <div className="space-y-6">
            {/* User Journey Steps */}
            <div>
              <h4 className="font-medium text-text-primary mb-4">User Journey Flow</h4>
              <div className="space-y-3">
                {simulationResults.steps?.map((step, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-2 min-w-0 flex-1">
                      <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-text-primary">{step}</p>
                      </div>
                    </div>
                    {index < simulationResults.steps.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Friction Points */}
            {simulationResults.friction_points && simulationResults.friction_points.length > 0 && (
              <div>
                <h4 className="font-medium text-text-primary mb-3">Potential Friction Points</h4>
                <ul className="space-y-2">
                  {simulationResults.friction_points.map((friction, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-text-secondary text-sm">{friction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommendations */}
            {simulationResults.recommendations && simulationResults.recommendations.length > 0 && (
              <div>
                <h4 className="font-medium text-text-primary mb-3">Recommendations</h4>
                <ul className="space-y-2">
                  {simulationResults.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-text-secondary text-sm">{rec}</span>
                    </li>
                ))}
              </ul>
              </div>
            )}

            {/* Success Metrics */}
            {simulationResults.success_metrics && simulationResults.success_metrics.length > 0 && (
              <div>
                <h4 className="font-medium text-text-primary mb-3">Success Metrics</h4>
                <ul className="space-y-2">
                  {simulationResults.success_metrics.map((metric, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-text-secondary text-sm">{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </AIResponseBox>
    </div>
  )
}
