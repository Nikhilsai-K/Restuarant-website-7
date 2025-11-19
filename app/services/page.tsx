"use client";

import { motion } from "framer-motion";
import { Code2, Cloud, Brain, Smartphone, Shield, Zap, Database, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "We build tailored software solutions that perfectly align with your business objectives. From web applications to enterprise systems, our expert developers create scalable, robust, and maintainable code.",
    features: ["Full-Stack Development", "API Integration", "Legacy System Modernization", "Agile Methodology"],
  },
  {
    icon: Cloud,
    title: "Cloud Services & Migration",
    description: "Transform your infrastructure with our comprehensive cloud solutions. We help businesses migrate to the cloud, optimize costs, and scale effortlessly.",
    features: ["AWS/Azure/GCP Migration", "Cloud Architecture Design", "DevOps & CI/CD", "Cost Optimization"],
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Harness the power of artificial intelligence to automate processes, gain insights, and make data-driven decisions. Our AI solutions are tailored to your industry.",
    features: ["Predictive Analytics", "Natural Language Processing", "Computer Vision", "Recommendation Systems"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Create stunning mobile experiences for iOS and Android. We build native and cross-platform apps that users love, with seamless performance and beautiful design.",
    features: ["iOS & Android Development", "React Native & Flutter", "UI/UX Design", "App Store Optimization"],
  },
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description: "Protect your business from cyber threats with our comprehensive security services. We provide penetration testing, security audits, and ongoing protection.",
    features: ["Security Audits", "Penetration Testing", "Compliance (SOC 2, GDPR)", "Incident Response"],
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "Navigate the digital landscape with confidence. We help organizations modernize processes, adopt new technologies, and stay competitive in the digital age.",
    features: ["Process Automation", "Change Management", "Technology Consulting", "Innovation Strategy"],
  },
  {
    icon: Database,
    title: "Data Analytics & BI",
    description: "Turn your data into actionable insights. Our data analytics services help you understand patterns, predict trends, and make informed business decisions.",
    features: ["Data Warehousing", "Business Intelligence", "Real-time Analytics", "Data Visualization"],
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Build powerful, responsive websites that convert visitors into customers. We create modern web experiences using the latest technologies and best practices.",
    features: ["Responsive Design", "E-commerce Solutions", "CMS Development", "Progressive Web Apps"],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-background">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/5 to-tech-purple/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="section-heading tech-gradient-text">Our Services</h1>
            <p className="subheading">
              Comprehensive technology solutions designed to accelerate your business growth and digital transformation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="service-card"
              >
                <service.icon className="w-14 h-14 text-tech-blue mb-6" />
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-tech-blue" />
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold mb-6">Let's Build Something Amazing Together</h2>
            <p className="text-xl text-white/90 mb-8">
              Ready to transform your business with our technology solutions? Get in touch today.
            </p>
            <a href="/contact" className="corporate-btn bg-white text-tech-blue hover:bg-white/90">
              Contact Us Today
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
