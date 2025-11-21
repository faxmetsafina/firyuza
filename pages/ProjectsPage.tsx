
import React from 'react';
import type { Project } from '../types';
import ProjectCard from '../components/ProjectCard';

const TrackPostureLogo = () => (
  <div className="w-full h-48 bg-black flex items-center justify-center">
    <svg viewBox="0 0 100 100" className="h-40 w-40">
      <defs>
        <linearGradient id="spineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M 42 88 Q 50 95 58 88 Q 50 90 42 88" fill="url(#spineGradient)" opacity="0.6" />
      <path d="M 40 78 Q 50 85 60 78 Q 50 80 40 78" fill="url(#spineGradient)" opacity="0.65" />
      <path d="M 38 68 Q 50 75 62 68 Q 50 70 38 68" fill="url(#spineGradient)" opacity="0.7" />
      <path d="M 36 58 Q 50 65 64 58 Q 50 60 36 58" fill="url(#spineGradient)" opacity="0.8" />
      <path d="M 34 48 Q 50 55 66 48 Q 50 50 34 48" fill="url(#spineGradient)" opacity="0.9" />
      <path d="M 36 38 Q 50 45 64 38 Q 50 40 36 38" fill="url(#spineGradient)" />
      <path d="M 38 28 Q 50 35 62 28 Q 50 30 38 28" fill="url(#spineGradient)" />
      <path d="M 42 18 Q 50 23 58 18 Q 50 20 42 18" fill="url(#spineGradient)" />
    </svg>
  </div>
);

const projectsData: Project[] = [
  {
    id: 1,
    title: 'TrackPosture',
    description: 'An AI-powered posture tracking tool that uses a phone\'s camera to prevent scoliosis in adolescents by providing real-time feedback.',
    imageElement: <TrackPostureLogo />,
    imageUrl: undefined,
    links: {
      github: 'https://github.com/faxmetsafina',
    }
  },
  {
    id: 2,
    title: 'Polycycle',
    description: 'A custom-built 3D filament recycling machine that transforms plastic bottles into high-quality filament for 3D printers.',
    imageUrl: 'https://picsum.photos/seed/polycycle/600/400',
    links: {
      github: 'https://github.com/faxmetsafina',
    }
  },
  {
    id: 3,
    title: 'Töp Tel',
    description: 'A friendly Telegram chatbot designed to help foreigners and enthusiasts learn the basics of the Tatar language.',
    imageUrl: 'https://i.postimg.cc/CLNYfMNH/Snimok-ekrana-2025-11-21-v-23-16-49.png',
    links: {
      demo: 'https://t.me/top_tel_bot',
      github: 'https://github.com/faxmetsafina',
    }
  },
  {
    id: 4,
    title: 'MHost',
    description: 'An AI-driven mental health application that analyzes user thought patterns using Cognitive Behavioral Therapy (CBT) methods.',
    imageUrl: 'https://picsum.photos/seed/mhost/600/400',
    links: {
      demo: 'https://mhost-app.vercel.app',
      github: 'https://github.com/faxmetsafina',
    }
  },
  {
    id: 5,
    title: 'Medical Waste Sorting Robot',
    description: 'A robotic arm system designed to autonomously sort medical waste, improving safety and efficiency in hospital environments.',
    imageUrl: 'https://picsum.photos/seed/robot/600/400',
    links: {
      github: 'https://github.com/faxmetsafina',
    }
  },
  {
    id: 6,
    title: 'Posture Research Project',
    description: 'A collaborative study with physiotherapists to analyze data and improve spinal health among adolescents through technology.',
    imageUrl: 'https://picsum.photos/seed/research/600/400',
    links: {
      paper: '#',
      github: 'https://github.com/faxmetsafina',
    }
  },
];

const ProjectsPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-dark">My Projects</h1>
        <p className="text-lg text-brand-gray mt-2">A selection of my work in AI, robotics, and social innovation.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
