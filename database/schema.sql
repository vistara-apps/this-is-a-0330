-- IdeaSpark Database Schema for Supabase
-- Run this SQL in your Supabase SQL editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'pro', 'max')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table
CREATE TABLE IF NOT EXISTS public.projects (
  project_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  project_name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ideas table
CREATE TABLE IF NOT EXISTS public.ideas (
  idea_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES public.projects(project_id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  details TEXT,
  generated_by_ai BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Mockups table
CREATE TABLE IF NOT EXISTS public.mockups (
  mockup_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id UUID REFERENCES public.ideas(idea_id) ON DELETE CASCADE NOT NULL,
  image_url TEXT NOT NULL,
  description TEXT,
  type TEXT CHECK (type IN ('wireframe', 'ui-concept', 'product-mockup', 'user-flow', 'prototype')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Scenario simulations table
CREATE TABLE IF NOT EXISTS public.scenario_simulations (
  simulation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id UUID REFERENCES public.ideas(idea_id) ON DELETE CASCADE NOT NULL,
  flow_description TEXT NOT NULL,
  simulation_results JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON public.projects(user_id);
CREATE INDEX IF NOT EXISTS idx_ideas_project_id ON public.ideas(project_id);
CREATE INDEX IF NOT EXISTS idx_mockups_idea_id ON public.mockups(idea_id);
CREATE INDEX IF NOT EXISTS idx_simulations_idea_id ON public.scenario_simulations(idea_id);

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mockups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scenario_simulations ENABLE ROW LEVEL SECURITY;

-- Users can only see and modify their own data
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Projects policies
CREATE POLICY "Users can view own projects" ON public.projects
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own projects" ON public.projects
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects" ON public.projects
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects" ON public.projects
  FOR DELETE USING (auth.uid() = user_id);

-- Ideas policies
CREATE POLICY "Users can view ideas in own projects" ON public.ideas
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.project_id = ideas.project_id 
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create ideas in own projects" ON public.ideas
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.project_id = ideas.project_id 
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update ideas in own projects" ON public.ideas
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.project_id = ideas.project_id 
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete ideas in own projects" ON public.ideas
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.projects 
      WHERE projects.project_id = ideas.project_id 
      AND projects.user_id = auth.uid()
    )
  );

-- Mockups policies
CREATE POLICY "Users can view mockups for own ideas" ON public.mockups
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.ideas 
      JOIN public.projects ON ideas.project_id = projects.project_id
      WHERE ideas.idea_id = mockups.idea_id 
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create mockups for own ideas" ON public.mockups
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.ideas 
      JOIN public.projects ON ideas.project_id = projects.project_id
      WHERE ideas.idea_id = mockups.idea_id 
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete mockups for own ideas" ON public.mockups
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.ideas 
      JOIN public.projects ON ideas.project_id = projects.project_id
      WHERE ideas.idea_id = mockups.idea_id 
      AND projects.user_id = auth.uid()
    )
  );

-- Scenario simulations policies
CREATE POLICY "Users can view simulations for own ideas" ON public.scenario_simulations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.ideas 
      JOIN public.projects ON ideas.project_id = projects.project_id
      WHERE ideas.idea_id = scenario_simulations.idea_id 
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create simulations for own ideas" ON public.scenario_simulations
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.ideas 
      JOIN public.projects ON ideas.project_id = projects.project_id
      WHERE ideas.idea_id = scenario_simulations.idea_id 
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete simulations for own ideas" ON public.scenario_simulations
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.ideas 
      JOIN public.projects ON ideas.project_id = projects.project_id
      WHERE ideas.idea_id = scenario_simulations.idea_id 
      AND projects.user_id = auth.uid()
    )
  );

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile on signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to update updated_at timestamp
CREATE OR REPLACE TRIGGER update_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE OR REPLACE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
