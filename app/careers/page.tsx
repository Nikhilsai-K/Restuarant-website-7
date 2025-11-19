"use client";

import { motion } from "framer-motion";
import { MapPin, DollarSign, Briefcase, Clock, Users, Heart, Trophy, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jobs = [
  {
    title: "Senior Full-Stack Developer",
    department: "Engineering",
    location: "San Francisco, CA / Remote",
    type: "Full-time",
    salary: "$140k - $180k",
    description: "We're looking for an experienced full-stack developer to join our engineering team and help build the next generation of cloud-native applications.",
  },
  {
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Remote",
    type: "Full-time",
    salary: "$130k - $160k",
    description: "Join our infrastructure team to design, implement, and maintain scalable CI/CD pipelines and cloud infrastructure.",
  },
  {
    title: "AI/ML Engineer",
    department: "Data Science",
    location: "New York, NY / Remote",
    type: "Full-time",
    salary: "$150k - $200k",
    description: "Build cutting-edge AI and machine learning solutions that power our intelligent automation products.",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k - $150k",
    description: "Create beautiful, intuitive user experiences for our suite of enterprise software products.",
  },
  {
    title: "Cloud Solutions Architect",
    department: "Consulting",
    location: "Remote",
    type: "Full-time",
    salary: "$160k - $210k",
    description: "Design and implement cloud architecture solutions for our enterprise clients across various industries.",
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Chicago, IL / Remote",
    type: "Full-time",
    salary: "$90k - $120k",
    description: "Help our clients succeed by providing exceptional support and driving product adoption.",
  },
];

const benefits = [
  { icon: Users, title: "Great Team", description: "Work with talented people who love what they do" },
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive health insurance and wellness programs" },
  { icon: Trophy, title: "Career Growth", description: "Continuous learning and professional development" },
  { icon: Zap, title: "Flexible Work", description: "Remote-friendly with flexible schedules" },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-background">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/5 to-tech-purple/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="section-heading tech-gradient-text">Join Our Team</h1>
            <p className="subheading">
              Build the future of technology with talented people who share your passion for innovation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Work With Us?</h2>
            <p className="text-xl text-slate-600">More than just a job - it's a career you'll love</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="feature-card text-center"
              >
                <benefit.icon className="w-12 h-12 mx-auto mb-4 text-tech-blue" />
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 tech-gradient-text">Open Positions</h2>
            <p className="text-xl text-slate-600">Find your next opportunity with us</p>
          </div>
          <div className="space-y-6">
            {jobs.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="job-card"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
                    <p className="text-slate-600 mb-4">{job.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4" />
                        {job.department}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4" />
                        {job.salary}
                      </div>
                    </div>
                  </div>
                  <div>
                    <button className="corporate-btn whitespace-nowrap">Apply Now</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold mb-6">Don't See a Perfect Fit?</h2>
            <p className="text-xl text-white/90 mb-8">
              We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <a href="/contact" className="corporate-btn bg-white text-tech-blue hover:bg-white/90">
              Send Your Resume
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
