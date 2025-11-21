
import React from 'react';
import type { Project } from '../types';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { title, description, imageUrl, imageElement, links } = project;

  const LinkButton: React.FC<{ href?: string; text: string; children: React.ReactNode }> = ({ href, text, children }) => {
    if (!href || href === '#') return null;
    return (
        <a 
            href={href} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-sm font-medium text-brand-blue-dark hover:text-blue-700 transition-colors"
        >
            {children}
            <span>{text}</span>
        </a>
    );
  };
  
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col">
      {imageElement ? (
        imageElement
      ) : (
        <img className="w-full h-48 object-cover" src={imageUrl} alt={title} />
      )}
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-brand-dark mb-2">{title}</h3>
        <p className="text-brand-gray text-base flex-grow">{description}</p>
        <div className="mt-6 pt-4 border-t border-slate-200 flex justify-around items-center gap-4">
            <LinkButton href={links.demo} text="Demo">
                <ExternalLinkIcon className="h-4 w-4" />
            </LinkButton>
            <LinkButton href={links.paper} text="Paper">
                <ExternalLinkIcon className="h-4 w-4" />
            </LinkButton>
             <LinkButton href={links.github} text="Code">
                <GitHubIcon className="h-4 w-4" />
            </LinkButton>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
