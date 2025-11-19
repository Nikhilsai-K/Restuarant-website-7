"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Code2,
  Cloud,
  Brain,
  Smartphone,
  Shield,
  Zap,
  Award,
  Users,
  TrendingUp,
  ChevronRight,
  CheckCircle2,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Tailored software solutions built to meet your unique business needs and drive growth.",
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description: "Scalable cloud infrastructure and migration services for modern businesses.",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent automation and data-driven insights powered by cutting-edge AI.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile apps that deliver exceptional user experiences.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your digital assets and data.",
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "End-to-end digital transformation strategies to modernize your business.",
  },
];

const stats = [
  { number: "500+", label: "Projects Delivered", icon: Award },
  { number: "200+", label: "Happy Clients", icon: Users },
  { number: "98%", label: "Client Satisfaction", icon: Star },
  { number: "15+", label: "Years Experience", icon: TrendingUp },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CTO, TechCorp",
    content: "NexaTech transformed our entire infrastructure. Their cloud migration service was seamless and the team was incredibly professional.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "CEO, InnovateNow",
    content: "The AI solution they built for us increased our efficiency by 300%. Best investment we've made this year.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Director, DataFlow Inc",
    content: "Outstanding custom software development. They understood our needs perfectly and delivered beyond expectations.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-background">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/5 to-tech-purple/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="section-heading">
                Transform Your Business with <span className="tech-gradient-text">Innovative Technology</span>
              </h1>
              <p className="subheading">
                We deliver cutting-edge software solutions, cloud services, and AI-powered innovations that drive growth and success.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="corporate-btn">
                  Get Started <ChevronRight className="inline w-5 h-5 ml-2" />
                </Link>
                <Link href="/services" className="secondary-btn">
                  Our Services
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full bg-gradient-primary border-4 border-white" />
                  ))}
                </div>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">Trusted by 200+ companies</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800"
                  alt="Team collaboration"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-tech-blue/20 to-tech-purple/20" />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card p-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                  <div>
                    <p className="font-bold text-lg">500+ Projects</p>
                    <p className="text-sm text-slate-600">Successfully Delivered</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-heading tech-gradient-text">Our Services</h2>
            <p className="subheading">Comprehensive technology solutions for modern businesses</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="feature-card"
              >
                <feature.icon className="feature-card-icon" />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-600 mb-4">{feature.description}</p>
                <Link href="/services" className="text-tech-blue font-semibold hover:underline flex items-center gap-2">
                  Learn More <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="stats-card"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-tech-cyan" />
                <p className="stats-number text-white">{stat.number}</p>
                <p className="stats-label text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-heading tech-gradient-text">What Our Clients Say</h2>
            <p className="subheading">Trusted by industry leaders worldwide</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="modern-card p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Business?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Let's discuss how our technology solutions can help you achieve your goals.
            </p>
            <Link href="/contact" className="corporate-btn bg-tech-cyan hover:bg-tech-cyan/90">
              Start Your Project Today <ChevronRight className="inline w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
