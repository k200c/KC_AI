import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

export default function ServiceCard({ icon, title, description, delay }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="service-card group"
    >
      <div className="mb-4 text-primary">{icon}</div>
      <h3 className="text-xl font-heading mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <a href="#" className="inline-flex items-center text-primary group-hover:text-accent transition-colors duration-300">
        Learn more
        <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
      </a>
    </motion.div>
  );
}