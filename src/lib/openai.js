import OpenAI from 'openai'

const apiKey = import.meta.env.VITE_OPENAI_API_KEY

if (!apiKey) {
  console.warn('OpenAI API key not found. AI features will use mock data.')
}

export const openai = apiKey ? new OpenAI({
  apiKey,
  dangerouslyAllowBrowser: true // Note: In production, API calls should go through your backend
}) : null

// AI Service functions
export const aiService = {
  async expandIdea(coreIdea, context = '') {
    if (!openai) {
      // Return mock data if no API key
      return getMockIdeaExpansions()
    }

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are an expert innovation consultant. Help users expand their ideas by generating creative "what if" scenarios and related concepts. Respond with a JSON array of 4-6 idea expansions, each with: title, description, category, and potential_applications.`
          },
          {
            role: 'user',
            content: `Core idea: ${coreIdea}\nContext: ${context}\n\nGenerate creative expansions and "what if" scenarios for this idea.`
          }
        ],
        temperature: 0.8,
        max_tokens: 1500
      })

      const content = response.choices[0].message.content
      return JSON.parse(content)
    } catch (error) {
      console.error('OpenAI API error:', error)
      return getMockIdeaExpansions()
    }
  },

  async generateMockup(ideaDescription, mockupType = 'wireframe') {
    if (!openai) {
      return getMockMockups()
    }

    try {
      const response = await openai.images.generate({
        model: 'dall-e-3',
        prompt: `Create a ${mockupType} for: ${ideaDescription}. Style: clean, modern, professional design mockup`,
        size: '1024x1024',
        quality: 'standard',
        n: 1
      })

      return [{
        id: Date.now().toString(),
        type: mockupType,
        imageUrl: response.data[0].url,
        description: `AI-generated ${mockupType} for: ${ideaDescription}`
      }]
    } catch (error) {
      console.error('DALL-E API error:', error)
      return getMockMockups()
    }
  },

  async simulateScenario(ideaDescription, userJourney) {
    if (!openai) {
      return getMockScenarioResults()
    }

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a UX expert. Analyze user scenarios and provide insights about user experience, potential friction points, and recommendations. Respond with JSON containing: steps, friction_points, recommendations, and success_metrics.'
          },
          {
            role: 'user',
            content: `Idea: ${ideaDescription}\nUser Journey: ${userJourney}\n\nAnalyze this scenario and provide UX insights.`
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })

      const content = response.choices[0].message.content
      return JSON.parse(content)
    } catch (error) {
      console.error('OpenAI API error:', error)
      return getMockScenarioResults()
    }
  }
}

// Mock data functions
function getMockIdeaExpansions() {
  return [
    {
      title: "Smart Home Energy Optimization",
      description: "What if your assistant could predict energy usage patterns and automatically adjust settings to minimize costs while maintaining comfort?",
      category: "Energy Efficiency",
      potential_applications: ["Smart thermostats", "Automated lighting", "Appliance scheduling"]
    },
    {
      title: "Predictive Maintenance Assistant", 
      description: "What if the system could detect potential appliance failures before they happen and schedule maintenance proactively?",
      category: "Predictive Analytics",
      potential_applications: ["HVAC monitoring", "Appliance diagnostics", "Service scheduling"]
    },
    {
      title: "Voice-Controlled Everything",
      description: "What if every device in your home could be controlled through natural language, creating a seamless voice interface?",
      category: "User Interface",
      potential_applications: ["Universal voice control", "Natural language processing", "Device integration"]
    },
    {
      title: "Adaptive Learning Environment",
      description: "What if your home could learn your daily routines and automatically adjust lighting, temperature, and ambiance to optimize productivity?",
      category: "Personalization", 
      potential_applications: ["Circadian lighting", "Productivity zones", "Mood optimization"]
    }
  ]
}

function getMockMockups() {
  return [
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
    }
  ]
}

function getMockScenarioResults() {
  return {
    steps: [
      "User opens app and sees dashboard",
      "User navigates to device control",
      "User issues voice command",
      "System processes and executes command",
      "User receives confirmation feedback"
    ],
    friction_points: [
      "Voice recognition accuracy in noisy environments",
      "Learning curve for natural language commands",
      "Potential delays in device response"
    ],
    recommendations: [
      "Implement visual feedback for voice commands",
      "Provide command suggestions and examples",
      "Add manual backup controls for critical functions"
    ],
    success_metrics: [
      "Voice command accuracy > 95%",
      "Average response time < 2 seconds", 
      "User satisfaction score > 4.5/5"
    ]
  }
}
