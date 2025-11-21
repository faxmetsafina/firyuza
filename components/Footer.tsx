
import React from 'react';
import { GitHubIcon, LinkedInIcon, YouTubeIcon, TelegramIcon } from './Icons';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-100 border-t border-slate-200">
            <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-gray">
                <p>&copy; {new Date().getFullYear()} Firyuza Akhmetsafina. All Rights Reserved.</p>
                <div className="flex space-x-4 mt-4 md:mt-0">
                    <a href="https://www.linkedin.com/in/firyuza-akhmetsafina-3821082b0" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-dark transition-colors">
                        <LinkedInIcon className="h-5 w-5" />
                    </a>
                    <a href="https://github.com/faxmetsafina" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-dark transition-colors">
                        <GitHubIcon className="h-5 w-5" />
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-dark transition-colors">
                        <YouTubeIcon className="h-5 w-5" />
                    </a>
                    <a href="https://t.me/top_tel_bot" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-dark transition-colors">
                        <TelegramIcon className="h-5 w-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
