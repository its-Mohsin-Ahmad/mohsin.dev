import React, { createContext, useContext, useEffect, useState } from 'react';
import { projectsData } from '../data/projects';
import { skillsData } from '../data/skills';
import { subscribePublishedProjects } from '../services/projectsService';
import { subscribeEnabledSkills } from '../services/skillsService';
import { DEFAULT_PROFILE, subscribeProfile } from '../services/profileService';
import type { PortfolioProfile, PortfolioProject, PortfolioSkill } from '../types/portfolio';

interface PortfolioDataContextType {
  projects: PortfolioProject[];
  skills: PortfolioSkill[];
  profile: PortfolioProfile;
  projectsLoading: boolean;
  skillsLoading: boolean;
  profileLoading: boolean;
}

const FALLBACK_PROJECTS: PortfolioProject[] = projectsData.map((p, idx) => ({
  id: p.id,
  number: p.number,
  title: p.title,
  subtitle: p.subtitle,
  category: p.category,
  description: p.description,
  liveUrl: p.liveUrl,
  githubUrl: '',
  image: p.image,
  galleryImages: [],
  tags: p.tags,
  featured: Boolean(p.featured),
  published: true,
  order: idx + 1,
}));

const FALLBACK_SKILLS: PortfolioSkill[] = skillsData.map((s, idx) => ({
  ...s,
  order: idx + 1,
  enabled: true,
}));

const PortfolioDataContext = createContext<PortfolioDataContextType>({
  projects: FALLBACK_PROJECTS,
  skills: FALLBACK_SKILLS,
  profile: DEFAULT_PROFILE,
  projectsLoading: false,
  skillsLoading: false,
  profileLoading: false,
});

export const usePortfolioData = () => useContext(PortfolioDataContext);

export const PortfolioDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<PortfolioProject[]>(FALLBACK_PROJECTS);
  const [skills, setSkills] = useState<PortfolioSkill[]>(FALLBACK_SKILLS);
  const [profile, setProfile] = useState<PortfolioProfile>(DEFAULT_PROFILE);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    const unsubProjects = subscribePublishedProjects(
      (items) => {
        if (items.length > 0) {
          setProjects(items);
        }
        setProjectsLoading(false);
      },
      () => setProjectsLoading(false)
    );

    const unsubSkills = subscribeEnabledSkills(
      (items) => {
        if (items.length > 0) {
          setSkills(items);
        }
        setSkillsLoading(false);
      },
      () => setSkillsLoading(false)
    );

    const unsubProfile = subscribeProfile(
      (prof) => {
        setProfile(prof);
        setProfileLoading(false);
      },
      () => setProfileLoading(false)
    );

    return () => {
      unsubProjects();
      unsubSkills();
      unsubProfile();
    };
  }, []);

  return (
    <PortfolioDataContext.Provider
      value={{
        projects,
        skills,
        profile,
        projectsLoading,
        skillsLoading,
        profileLoading,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};
