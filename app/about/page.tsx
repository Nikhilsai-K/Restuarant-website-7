"use client";

import { motion } from "framer-motion";
import { Target, Users, Award, Globe, TrendingUp, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.",
  },
  {
    icon: Users,
    title: "Customer Success",
    description: "Our clients' success is our success. We're committed to delivering value and exceeding expectations.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in everything we do, from code quality to customer service.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "Building solutions that make a positive difference in businesses and communities worldwide.",
  },
];

const team = [
  {
    name: "David Martinez",
    role: "CEO & Founder",
    bio: "15+ years in enterprise software. Previously led engineering at Google Cloud.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  },
  {
    name: "Sarah Thompson",
    role: "CTO",
    bio: "Former Principal Engineer at Amazon. Expert in distributed systems and cloud architecture.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    name: "Michael Chen",
    role: "VP of Product",
    bio: "Product leader with experience at Microsoft and Salesforce. Passionate about user experience.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
  },
  {
    name: "Emily Rodriguez",
    role: "Head of AI/ML",
    bio: "PhD in Machine Learning from Stanford. Published researcher with 20+ patents.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
  },
];

const milestones = [
  { year: "2010", title: "Company Founded", description: "Started with a vision to transform business through technology" },
  { year: "2013", title: "First Enterprise Client", description: "Secured partnership with Fortune 500 company" },
  { year: "2016", title: "Cloud Platform Launch", description: "Released our flagship cloud management platform" },
  { year: "2019", title: "Global Expansion", description: "Opened offices in Europe and Asia" },
  { year: "2022", title: "AI Innovation", description: "Launched AI-powered automation suite" },
  { year: "2025", title: "500+ Clients", description: "Serving businesses across 40+ countries" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-background">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/5 to-tech-purple/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="section-heading tech-gradient-text">About NexaTech</h1>
            <p className="subheading">
              Building the future of technology since 2010. We're a team of innovators, problem-solvers, and technology enthusiasts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                Founded in 2010, NexaTech Solutions began with a simple mission: to help businesses harness the power of technology to achieve their goals. What started as a small team of passionate developers has grown into a global technology company serving 500+ clients across 40+ countries.
              </p>
              <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                Today, we're proud to be at the forefront of innovation in cloud computing, artificial intelligence, and enterprise software development. Our solutions power some of the world's leading companies, helping them transform their operations and stay competitive in an ever-evolving digital landscape.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                We believe that technology should empower people and businesses, not complicate things. That's why we focus on creating solutions that are powerful yet intuitive, scalable yet cost-effective, and innovative yet reliable.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                alt="Team collaboration"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tech-gradient-text">Our Values</h2>
            <p className="text-xl text-slate-600">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="feature-card text-center"
              >
                <value.icon className="w-12 h-12 mx-auto mb-4 text-tech-blue" />
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-xl text-slate-600">Meet the visionaries behind NexaTech</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="team-card"
              >
                <img src={member.image} alt={member.name} className="team-image" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-tech-blue font-semibold mb-3">{member.role}</p>
                  <p className="text-slate-600 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tech-gradient-text">Our Journey</h2>
            <p className="text-xl text-slate-600">15 years of innovation and growth</p>
          </div>
          <div>
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="timeline-item"
              >
                <div className="timeline-dot" />
                {index < milestones.length - 1 && <div className="timeline-line" />}
                <div className="ml-6">
                  <p className="text-tech-blue font-bold text-lg mb-1">{milestone.year}</p>
                  <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-slate-600">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-6xl font-bold mb-2">500+</p>
              <p className="text-xl text-white/80">Clients Worldwide</p>
            </div>
            <div>
              <p className="text-6xl font-bold mb-2">40+</p>
              <p className="text-xl text-white/80">Countries Served</p>
            </div>
            <div>
              <p className="text-6xl font-bold mb-2">98%</p>
              <p className="text-xl text-white/80">Client Satisfaction</p>
            </div>
            <div>
              <p className="text-6xl font-bold mb-2">15+</p>
              <p className="text-xl text-white/80">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
