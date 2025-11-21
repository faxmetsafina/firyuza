
import React from 'react';
import { EmailIcon, PhoneIcon, LinkedInIcon, GitHubIcon, YouTubeIcon, TelegramIcon } from '../components/Icons';

const ContactItem: React.FC<{ icon: React.ReactNode; href: string; text: string; }> = ({ icon, href, text }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-brand-gray group">
        <span className="text-brand-blue transition-colors duration-300 group-hover:text-brand-blue-dark">{icon}</span>
        <span className="transition-colors duration-300 group-hover:text-brand-blue-dark">{text}</span>
    </a>
);

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                    {/* 
                        IMPORTANT: 
                        1. Rename your photo to 'profile.jpg'
                        2. Place it inside the 'public' folder of your project.
                    */}
                    <img
                        src={`${import.meta.env.BASE_URL}profile.jpg`}
                        alt="Firyuza Akhmetsafina"
                        className="rounded-full w-48 h-48 mx-auto md:w-full md:h-auto md:rounded-lg shadow-md object-cover"
                        onError={(e) => {
                            // If profile.jpg is missing, this fallback prevents a broken image icon
                            e.currentTarget.src = "https://picsum.photos/seed/firiuza/500/500";
                        }}
                    />
                </div>
                <div className="md:col-span-2">
                    <h1 className="text-4xl font-bold text-brand-dark mb-4">About Me</h1>
                    <p className="text-brand-gray mb-4">
                        I’m Firyuza Akhmetsafina, an aspiring mechanical engineer from Kazan, Russia. I develop technologies that merge mechanics, AI, and social good.
                    </p>
                    <p className="text-brand-gray">
                        I aim to study Mechanical Engineering to continue building medical and educational technologies that improve lives and create a more equitable world.
                    </p>
                </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-slate-200">
                <h2 className="text-3xl font-bold text-brand-dark text-center mb-8">Get in Touch</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 max-w-lg mx-auto">
                    <ContactItem 
                        icon={<EmailIcon className="h-6 w-6" />}
                        href="mailto:firyuzauni@gmail.com"
                        text="firyuzauni@gmail.com"
                    />
                    <ContactItem 
                        icon={<PhoneIcon className="h-6 w-6" />}
                        href="tel:+79178973555"
                        text="+7 (917) 897-35-55"
                    />
                     <ContactItem 
                        icon={<LinkedInIcon className="h-6 w-6" />}
                        href="https://www.linkedin.com/in/firyuza-akhmetsafina-3821082b0"
                        text="LinkedIn Profile"
                    />
                    <ContactItem 
                        icon={<GitHubIcon className="h-6 w-6" />}
                        href="https://github.com/faxmetsafina"
                        text="GitHub Profile"
                    />
                     <ContactItem 
                        icon={<YouTubeIcon className="h-6 w-6" />}
                        href="#"
                        text="YouTube Channel"
                    />
                    <ContactItem 
                        icon={<TelegramIcon className="h-6 w-6" />}
                        href="https://t.me/top_tel_bot"
                        text="Telegram"
                    />
                </div>
            </div>
        </div>
    </div>
  );
};

export default AboutPage;
