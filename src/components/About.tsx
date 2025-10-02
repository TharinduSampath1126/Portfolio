import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import avatar from "../assets/user.jpg"

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-secondary/30 to-secondary/10 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary/5 rounded-full blur-xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl" />
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-16"
          >
            About Me
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <img
                  src={avatar}
                  alt={portfolioData.name}
                  className="w-full max-w-md mx-auto rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-lg blur-lg -z-10" />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {portfolioData.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {portfolioData.bio}
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                With years of experience in full-stack development, I specialize in creating 
                modern, responsive web applications that deliver exceptional user experiences. 
                I'm passionate about clean code, best practices, and staying up-to-date with 
                the latest technologies.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div>
                  <h4 className="font-semibold mb-2">Frontend</h4>
                  <p className="text-sm text-muted-foreground">
                    React, TypeScript, Next.js, Tailwind CSS
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Backend</h4>
                  <p className="text-sm text-muted-foreground">
                    Node.js, Express, MongoDB
                  </p>
                </div>
              </div>
              
              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Let's Work Together
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;