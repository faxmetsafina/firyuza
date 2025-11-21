import React from 'react';

export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  imageElement?: React.ReactNode;
  links: {
    demo?: string;
    paper?: string;
    github?: string;
  };
}