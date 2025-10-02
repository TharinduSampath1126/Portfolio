import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  
  return (
    <footer className="bg-gradient-to-br from-card to-secondary/20 border-t border-border/50 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 left-1/4 w-20 h-20 bg-blue-400/5 rounded-full blur-xl" />
        <div className="absolute bottom-10 right-1/4 w-24 h-24 bg-purple-400/5 rounded-full blur-2xl" />
      </div>
      
      <div className="container mx-auto px-4 py-12 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{portfolioData.name}</h3>
              <p className="text-muted-foreground">
                {portfolioData.title} passionate about creating amazing web experiences.
              </p>
            </motion.div>
            
            {/* Quick Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h4 className="font-semibold">Quick Links</h4>
              <div className="space-y-2">
                <motion.a 
                  whileHover={{ x: 5 }}
                  href="#about" 
                  className="block text-muted-foreground hover:text-blue-400 transition-colors"
                >
                  About
                </motion.a>
                <motion.a 
                  whileHover={{ x: 5 }}
                  href="#skills" 
                  className="block text-muted-foreground hover:text-blue-400 transition-colors"
                >
                  Skills
                </motion.a>
                <motion.a 
                  whileHover={{ x: 5 }}
                  href="#projects" 
                  className="block text-muted-foreground hover:text-blue-400 transition-colors"
                >
                  Projects
                </motion.a>
                <motion.a 
                  whileHover={{ x: 5 }}
                  href="#contact" 
                  className="block text-muted-foreground hover:text-blue-400 transition-colors"
                >
                  Contact
                </motion.a>
              </div>
            </motion.div>
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              <h4 className="font-semibold">Get In Touch</h4>
              <div className="space-y-2">
                <motion.a
                  whileHover={{ x: 5 }}
                  href={`mailto:${portfolioData.contact.email}`}
                  className="block text-muted-foreground hover:text-blue-400 transition-colors"
                >
                  {portfolioData.contact.email}
                </motion.a>
                <p className="text-muted-foreground">{portfolioData.contact.location}</p>
              </div>
              
              <div className="flex space-x-4 pt-2">
                {portfolioData.contact.github && (
                  <motion.a
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    href={portfolioData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gradient-to-r from-gray-400/20 to-gray-600/20 hover:from-gray-400/30 hover:to-gray-600/30 rounded-lg transition-all backdrop-blur-sm border border-border/50"
                  >
                    <Github size={18} />
                  </motion.a>
                )}
                {portfolioData.contact.linkedin && (
                  <motion.a
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    whileTap={{ scale: 0.95 }}
                    href={portfolioData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gradient-to-r from-blue-400/20 to-blue-600/20 hover:from-blue-400/30 hover:to-blue-600/30 rounded-lg transition-all backdrop-blur-sm border border-border/50"
                  >
                    <Linkedin size={18} />
                  </motion.a>
                )}
                <motion.a
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  href={`mailto:${portfolioData.contact.email}`}
                  className="p-2 bg-gradient-to-r from-purple-400/20 to-pink-400/20 hover:from-purple-400/30 hover:to-pink-400/30 rounded-lg transition-all backdrop-blur-sm border border-border/50"
                >
                  <Mail size={18} />
                </motion.a>
              </div>
            </motion.div>
          </div>
          
          <div className="border-t border-border/50 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-muted-foreground text-sm"
              >
                © {currentYear} {portfolioData.name}. All rights reserved.
              </motion.p>
              
              
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;