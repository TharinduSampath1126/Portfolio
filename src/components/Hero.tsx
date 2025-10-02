import {  Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import TypingAnimation from './TypingAnimation';
import AnimatedBackground from './AnimatedBackground';
import avatar from '../assets/user.jpg';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center pt-16 overflow-hidden"
    >
      <AnimatedBackground />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="mx-auto max-w-4xl">
          <img
            src={avatar}
            alt={portfolioData.name}
            className="border-primary/20 mx-auto mb-8 h-32 w-32 rounded-full border-4 object-cover"
          />

          <h1 className="mb-6 text-4xl font-bold whitespace-nowrap sm:text-5xl md:text-7xl">
            Hi, I'm{' '}
            <TypingAnimation
              text={portfolioData.name.split(' ')[0]}
              className="text-blue-400"
            />
          </h1>

          <h2 className="text-muted-foreground mb-8 text-2xl md:text-3xl">
            {portfolioData.title}
          </h2>

          <p className="text-muted-foreground mx-auto mb-12 max-w-2xl text-lg md:text-xl">
            {portfolioData.bio}
          </p>

          <div className="mb-12 flex justify-center space-x-6">
            <a
              href={portfolioData.contact.github}
              className="bg-secondary hover:bg-secondary/80 rounded-full p-3 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={24} />
            </a>
            <a
              href={portfolioData.contact.linkedin}
              className="bg-secondary hover:bg-secondary/80 rounded-full p-3 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={24} />
            </a>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="bg-secondary hover:bg-secondary/80 rounded-full p-3 transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
           
              <a
                href=""
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg px-8 py-3  transition-colors"
              >
                Download CV
              </a>
            
            <a
              href="#contact"
              className="border-border hover:bg-secondary rounded-lg border px-8 py-3 transition-colors"
            >
              Get In Touch
            </a>
            
          </div>
        </div>

        {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown size={24} className="text-muted-foreground" />
        </div> */}
      </div>
    </section>
  );
};

export default Hero;
