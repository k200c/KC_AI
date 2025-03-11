import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Bot, Database, Network, Ship as ChipSet, LineChart } from 'lucide-react';
import ParticlesBackground from './components/ParticlesBackground';
import ServiceCard from './components/ServiceCard';

function App() {
  const services = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Strategy Consulting",
      description: "Custom AI solutions tailored to your business needs and goals",
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "Machine Learning",
      description: "Advanced ML models for complex problem-solving",
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Big Data Analytics",
      description: "Transform raw data into actionable insights",
    },
    {
      icon: <Network className="w-8 h-8" />,
      title: "Neural Networks",
      description: "Deep learning solutions for pattern recognition",
    },
    {
      icon: <ChipSet className="w-8 h-8" />,
      title: "AI Infrastructure",
      description: "Scalable AI infrastructure deployment and management",
    },
    {
      icon: <LineChart className="w-8 h-8" />,
      title: "Predictive Analytics",
      description: "Future-proof decisions with AI-powered predictions",
    },
  ];

  return (
    <div className="min-h-screen bg-dark text-white">
      <ParticlesBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden neural-bg">
        <div className="container mx-auto px-4 py-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
          >
            Transforming Business Through Artificial Intelligence
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto"
          >
            Harness the power of AI to revolutionize your business and stay ahead of the competition
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glow-button"
          >
            Get Started
          </motion.button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
          >
            Our Services
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;