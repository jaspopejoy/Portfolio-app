import culinairyLogo from "../assets/projects/culinairy/logo.png";
import culinairyWordmark from "../assets/projects/culinairy/wordmark.png";

export type ProjectStatus = "In Development" | "Live" | "Archived";

export type FeatureStatus = "Implemented" | "In Progress" | "Planned";

export interface ProjectFeature {
  title: string;
  description: string;
  status: FeatureStatus;
}

export interface ProjectTechnologyLayer {
  name: string;
  technologies: string[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  logo?: string;
  wordmark?: string;
  status: ProjectStatus;
  featured: boolean;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  caseStudy?: {
    overview: string; 
    context?: string;
    problem: string;
    features: ProjectFeature[];
    architecture: string;
    developmentProgress: string;
    architectureLayers: ProjectTechnologyLayer[];
  };
}

export const projects: Project[] = [
{
    slug: "culinairy",
    title: "CulinAIry",
    logo: culinairyLogo,
    wordmark: culinairyWordmark,
    summary:
      "An intelligent culinary platform designed to bring recipe discovery, meal planning, and food organization together.",
    status: "In Development",
    featured: true,
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "C#",
      "ASP.NET Core 10",
      "PostgreSQL",
      "Entity Framework Core",
    ],
    githubUrl: "https://github.com/jaspopejoy/CulinAIry",
    caseStudy: {
      overview:
        "CulinAIry is an intelligent culinary platform designed to bring recipe creation, kitchen organization, and meal planning together in one cohesive experience. It combines modern application development with AI-assisted culinary creativity.",

      problem:
        "Cooking often involves juggling disconnected tools for recipes, ingredients, pantry tracking, and meal planning. CulinAIry aims to simplify that experience by bringing these activities together in one organized platform.",
      
      features: [
        {
          title: "AI-Assisted Recipe Creation",
          description: 
            "Explore culinary ideas and develop recipes with intelligent assistance.",
          status: "Planned",
        },
        {
          title: "Kitchen and Pantry Management",
          description: 
            "Manage ingredients and kitchen resources in a centralized workspace.",
          status: "Planned",
        },
        {
          title: "Meal Planning",
          description:
            "Plan meals and organize recipes around everyday cooking needs.",
          status: "Planned",
      },
    ],

    architecture:
      "The planned architecture combines a React and TypeScript frontend with Tailwind CSS, a C# ASP.NET Core 10 backend, PostgreSQL, and Entity Framework Core.",
    
    architectureLayers: [
      {
        name: "Frontend",
        technologies: ["React", "TypeScript", "Tailwind CSS"],
      },
      {
        name: "Backend",
        technologies: ["C#", "ASP.NET Core 10", "Web API"],
      },
      {
        name: "Data Layer",
        technologies: ["PostgreSQL", "Entity Framework Core"],
      },
    ],

          developmentProgress:
            "culinAIry is in active development. The platform's product direction and technical architecture are being established, with individual features implemented incrementally.",
          },
  },
  {
    slug: "agentguard",
    title: "AgentGuard",
    summary:
      "An organization-focused access management platform with role-based permissions, approval workflows, and activity auditing.",
    status: "In Development",
    featured: true,
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Supabase",
      "PostgreSQL",
    ], 
    githubUrl: "https://github.com/jaspopejoy/AgentGuard",
    liveUrl: "https://jasagentguard.vercel.app/",
    caseStudy: {
      overview:
        "AgentGuard is an organization-focused platform for managing AI agent access, credentials, permissions, and operational oversight. It provides teams with centralized controls to manage agents throughout their lifecycle while maintaining visibility into important security-related activities.",

      context:
        "Developed as part of a software development bounty through Codyza, AgentGuard addresses organizational security and access-management challenges associated with AI agents.",

      problem:
        "As organizations adopt AI agents, they need reliable ways to control what those agents can access and do. Without centralized identity management, scoped permissions, credential controls, approval workflows, and audit history, organizations can struggle to maintain security and accountability across their AI agent ecosystem.",

      features: [
        {
          title: "Organization and Team Management",
          description:
            "Create and manage organizations, control team membership, and organize access through role-based permissions.",
          status: "Implemented",
        },
        {
          title: "Role-Based Access Control",
          description:
            "Manage organizational access through Owner, Admin, Security Manager, Developer, and Viewer roles, with permission-based authorization.",
          status: "Implemented",
        },
        {
          title: "AI Agent Lifecycle Management",
          description:
            "Register agents and manage their operational states, including activation, suspension, reactivation, and revocation.",
          status: "Implemented",
        },
        {
          title: "Credential Management",
          description:
            "Create, rotate, and revoke agent credentials while maintaining credential history and protecting stored secrets.",
          status: "Implemented",
        },
        {
          title: "Scoped Agent Permissions",
          description:
            "Assign and manage granular permissions that define which operations an AI agent is authorized to perform.",
          status: "Implemented",
        },
        {
          title: "Approval Workflows",
          description:
            "Allow agents to submit requests for organizational review, with authorized users able to approve or reject requests.",
          status: "Implemented",
        },
        {
          title: "Organization Audit History",
          description:
            "Maintain an organization-wide history of security-related activities to support visibility and accountability.",
          status: "Implemented",
        },
        {
          title: "Credential Verification and Rate Limiting",
          description:
            "Verify agent credentials through a protected API endpoint with rate limiting to help prevent credential abuse.",
          status: "Implemented",
        },
      ],
      architecture:
        "AgentGuard uses a modern full-stack architecture built around Next.js, React, TypeScript, and Supabase. The application combines a responsive web interface with server-side API routes, PostgreSQL data storage, and database-level security controls. Authentication, authorization, and organization-scoped data access work together to protect sensitive operations.",

      developmentProgress:
        "AgentGuard has progressed from its initial application foundation to a functional AI agent access-management platform. Core capabilities include organization management, role-based permissions, agent lifecycle controls, credential management, scoped permissions, approval workflows, and organization-wide audit history. The application is deployed to Vercel and continues to undergo development and refinement, including improvements to the organization management experience.",

      architectureLayers: [
        {
          name: "Frontend",
          technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
        },
        {
            name: "Application Layer",
            technologies: ["Next.js API Routes", "Supabase Auth", "Supabase SSR"],
        },
        {
            name: "Data and Security Layer",
            technologies: ["PostgreSQL", "Supabase", "Row Level Security", "Database RPC Functions"],
        },
      ],
        },
        },

  {
    slug: "portfolio",
    title: "Portfolio Website",
    summary:
      "A responsive professional portfolio showcasing software development projects, technical skills, and experience.",
    status: "In Development",
    featured: true,
    technologies: [
      "React 19",
      "TypeScript 6",
      "Vite 8",
      "React Router 8",
      "HTML / JSX",
      "CSS",
      "Lucide React",
    ],
  },
];