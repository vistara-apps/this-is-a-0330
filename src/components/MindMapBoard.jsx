import React, { useState } from 'react'
import { Plus, Map, Trash2, Edit3 } from 'lucide-react'

export function MindMapBoard({ project, onUpdateProject }) {
  const [nodes, setNodes] = useState([
    {
      id: '1',
      x: 400,
      y: 200,
      text: project.name,
      type: 'central',
      connections: ['2', '3', '4']
    },
    {
      id: '2',
      x: 200,
      y: 100,
      text: 'Core Features',
      type: 'branch',
      connections: []
    },
    {
      id: '3',
      x: 600,
      y: 100,
      text: 'User Benefits',
      type: 'branch',
      connections: []
    },
    {
      id: '4',
      x: 400,
      y: 350,
      text: 'Technical Requirements',
      type: 'branch',
      connections: []
    }
  ])
  const [isEditing, setIsEditing] = useState(null)
  const [editText, setEditText] = useState('')

  const addNode = (x, y) => {
    const newNode = {
      id: Date.now().toString(),
      x: x - 50,
      y: y - 15,
      text: 'New Idea',
      type: 'leaf',
      connections: []
    }
    setNodes(prev => [...prev, newNode])
  }

  const startEdit = (nodeId) => {
    const node = nodes.find(n => n.id === nodeId)
    setIsEditing(nodeId)
    setEditText(node.text)
  }

  const saveEdit = () => {
    setNodes(prev => prev.map(node => 
      node.id === isEditing 
        ? { ...node, text: editText }
        : node
    ))
    setIsEditing(null)
    setEditText('')
  }

  const deleteNode = (nodeId) => {
    setNodes(prev => prev.filter(node => node.id !== nodeId))
  }

  const getNodeStyle = (type) => {
    switch (type) {
      case 'central':
        return 'bg-gradient-to-r from-primary to-accent text-white border-0 text-lg font-semibold'
      case 'branch':
        return 'bg-accent text-white border-0 font-medium'
      case 'leaf':
        return 'bg-surface border-2 border-gray-300 text-text-primary'
      default:
        return 'bg-surface border border-gray-300 text-text-primary'
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Map className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-semibold">Mind Map & Ideation Board</h2>
          </div>
          <p className="text-text-secondary text-sm">
            Click anywhere on the canvas to add a new idea node
          </p>
        </div>
      </div>

      {/* Mind Map Canvas */}
      <div className="card p-0 overflow-hidden">
        <div 
          className="relative bg-gray-50 min-h-[600px] cursor-crosshair"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            addNode(x, y)
          }}
        >
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {nodes.map(node => 
              node.connections.map(connId => {
                const connNode = nodes.find(n => n.id === connId)
                if (!connNode) return null
                return (
                  <line
                    key={`${node.id}-${connId}`}
                    x1={node.x + 50}
                    y1={node.y + 15}
                    x2={connNode.x + 50}
                    y2={connNode.y + 15}
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                )
              })
            )}
          </svg>

          {/* Nodes */}
          {nodes.map(node => (
            <div
              key={node.id}
              className={`absolute px-3 py-2 rounded-lg shadow-sm cursor-pointer group ${getNodeStyle(node.type)}`}
              style={{ 
                left: `${node.x}px`, 
                top: `${node.y}px`,
                minWidth: '100px',
                maxWidth: '200px'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {isEditing === node.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={saveEdit}
                  onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                  className="w-full bg-transparent border-none outline-none text-sm"
                  autoFocus
                />
              ) : (
                <div className="flex items-center justify-between">
                  <span className="text-sm flex-1 mr-2">{node.text}</span>
                  <div className="opacity-0 group-hover:opacity-100 flex space-x-1 transition-opacity">
                    <button
                      onClick={() => startEdit(node.id)}
                      className="text-current hover:text-gray-600 transition-colors"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    {node.type !== 'central' && (
                      <button
                        onClick={() => deleteNode(node.id)}
                        className="text-current hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Helper Text */}
          {nodes.length <= 4 && (
            <div className="absolute top-4 left-4 text-text-secondary text-sm bg-white px-3 py-2 rounded-lg shadow-sm">
              💡 Click anywhere to add new ideas and connections
            </div>
          )}
        </div>
      </div>

      {/* Node Legend */}
      <div className="card">
        <h3 className="font-medium text-text-primary mb-3">Node Types</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-r from-primary to-accent rounded"></div>
            <span className="text-sm text-text-secondary">Central Concept</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-accent rounded"></div>
            <span className="text-sm text-text-secondary">Main Branch</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-surface border border-gray-300 rounded"></div>
            <span className="text-sm text-text-secondary">Sub-idea</span>
          </div>
        </div>
      </div>
    </div>
  )
}