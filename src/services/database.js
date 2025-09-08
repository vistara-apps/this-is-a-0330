import { supabase, TABLES } from '../lib/supabase'

// User service
export const userService = {
  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  },

  async signUp(email, password) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password
    })
    if (error) throw error
    return data
  },

  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    if (error) throw error
    return data
  },

  async signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }
}

// Project service
export const projectService = {
  async getProjects(userId) {
    const { data, error } = await supabase
      .from(TABLES.PROJECTS)
      .select(`
        *,
        ideas:${TABLES.IDEAS}(*)
      `)
      .eq('userId', userId)
      .order('createdAt', { ascending: false })

    if (error) throw error
    return data || []
  },

  async createProject(projectData) {
    const { data, error } = await supabase
      .from(TABLES.PROJECTS)
      .insert([projectData])
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateProject(projectId, updates) {
    const { data, error } = await supabase
      .from(TABLES.PROJECTS)
      .update(updates)
      .eq('projectId', projectId)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async deleteProject(projectId) {
    const { error } = await supabase
      .from(TABLES.PROJECTS)
      .delete()
      .eq('projectId', projectId)

    if (error) throw error
  }
}

// Idea service
export const ideaService = {
  async getIdeas(projectId) {
    const { data, error } = await supabase
      .from(TABLES.IDEAS)
      .select('*')
      .eq('projectId', projectId)
      .order('createdAt', { ascending: false })

    if (error) throw error
    return data || []
  },

  async createIdea(ideaData) {
    const { data, error } = await supabase
      .from(TABLES.IDEAS)
      .insert([ideaData])
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateIdea(ideaId, updates) {
    const { data, error } = await supabase
      .from(TABLES.IDEAS)
      .update(updates)
      .eq('ideaId', ideaId)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async deleteIdea(ideaId) {
    const { error } = await supabase
      .from(TABLES.IDEAS)
      .delete()
      .eq('ideaId', ideaId)

    if (error) throw error
  }
}

// Mockup service
export const mockupService = {
  async getMockups(ideaId) {
    const { data, error } = await supabase
      .from(TABLES.MOCKUPS)
      .select('*')
      .eq('ideaId', ideaId)
      .order('createdAt', { ascending: false })

    if (error) throw error
    return data || []
  },

  async createMockup(mockupData) {
    const { data, error } = await supabase
      .from(TABLES.MOCKUPS)
      .insert([mockupData])
      .select()
      .single()

    if (error) throw error
    return data
  },

  async deleteMockup(mockupId) {
    const { error } = await supabase
      .from(TABLES.MOCKUPS)
      .delete()
      .eq('mockupId', mockupId)

    if (error) throw error
  }
}

// Scenario simulation service
export const scenarioService = {
  async getSimulations(ideaId) {
    const { data, error } = await supabase
      .from(TABLES.SCENARIO_SIMULATIONS)
      .select('*')
      .eq('ideaId', ideaId)
      .order('createdAt', { ascending: false })

    if (error) throw error
    return data || []
  },

  async createSimulation(simulationData) {
    const { data, error } = await supabase
      .from(TABLES.SCENARIO_SIMULATIONS)
      .insert([simulationData])
      .select()
      .single()

    if (error) throw error
    return data
  },

  async deleteSimulation(simulationId) {
    const { error } = await supabase
      .from(TABLES.SCENARIO_SIMULATIONS)
      .delete()
      .eq('simulationId', simulationId)

    if (error) throw error
  }
}

// Utility functions
export const dbUtils = {
  // Handle database errors consistently
  handleError(error) {
    console.error('Database error:', error)
    
    if (error.code === 'PGRST116') {
      return 'No data found'
    }
    
    if (error.code === '23505') {
      return 'This item already exists'
    }
    
    return error.message || 'An unexpected error occurred'
  },

  // Generate UUID for new records
  generateId() {
    return crypto.randomUUID()
  }
}
