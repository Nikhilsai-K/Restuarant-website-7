"use client";

import { motion } from "framer-motion";
import { Layers, Workflow, BarChart3, MessageSquare, Shield, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
  {
    icon: Layers,
    name: "NexaCloud Platform",
    tagline: "Enterprise Cloud Management",
    description: "Unified cloud management platform for multi-cloud environments. Monitor, optimize, and control all your cloud resources from a single dashboard.",
    price: "Starting at $299/month",
    features: ["Multi-cloud support (AWS, Azure, GCP)", "Cost optimization AI", "Real-time monitoring", "Automated backups", "99.99% SLA"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
    badge: "Most Popular",
  },
  {
    icon: Workflow,
    name: "FlowAutomation Pro",
    tagline: "Intelligent Process Automation",
    description: "Automate your business workflows with AI-powered automation. Save time, reduce errors, and increase productivity across your organization.",
    price: "Starting at $199/month",
    features: ["Visual workflow builder", "AI task automation", "Integration with 500+ apps", "Analytics dashboard", "Custom triggers"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    badge: "New",
  },
  {
    icon: BarChart3,
    name: "DataInsight Analytics",
    tagline: "Business Intelligence & Analytics",
    description: "Transform your data into actionable insights with our powerful BI platform. Real-time dashboards, predictive analytics, and automated reporting.",
    price: "Starting at $399/month",
    features: ["Real-time dashboards", "Predictive analytics", "Custom reports", "Data visualization", "API access"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
    badge: null,
  },
  {
    icon: MessageSquare,
    name: "ChatNexa AI",
    tagline: "AI-Powered Customer Support",
    description: "Intelligent chatbot platform that provides 24/7 customer support. Powered by advanced NLP and machine learning for natural conversations.",
    price: "Starting at $149/month",
    features: ["Natural language processing", "Multi-language support", "CRM integration", "Analytics & insights", "Customizable responses"],
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600",
    badge: null,
  },
  {
    icon: Shield,
    name: "SecureVault Enterprise",
    tagline: "Enterprise Security & Compliance",
    description: "Comprehensive security platform for protecting sensitive data. Includes encryption, access control, audit logs, and compliance management.",
    price: "Starting at $499/month",
    features: ["256-bit encryption", "Role-based access control", "Compliance reporting", "Threat detection", "SOC 2 certified"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600",
    badge: "Enterprise",
  },
  {
    icon: Zap,
    name: "DevOps Accelerator",
    tagline: "Complete DevOps Toolkit",
    description: "End-to-end DevOps platform for modern development teams. CI/CD pipelines, container orchestration, and infrastructure as code.",
    price: "Starting at $249/month",
    features: ["CI/CD automation", "Container orchestration", "Infrastructure as Code", "Monitoring & logging", "Git integration"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600",
    badge: null,
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-background">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/5 to-tech-purple/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="section-heading tech-gradient-text">Our Products</h1>
            <p className="subheading">
              Powerful, cloud-based solutions designed to streamline your operations and drive growth
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="modern-card overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  {product.badge && (
                    <div className="absolute top-4 right-4 badge-primary">{product.badge}</div>
                  )}
                </div>
                <div className="p-6">
                  <product.icon className="w-10 h-10 text-tech-blue mb-4" />
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-sm text-tech-blue font-semibold mb-3">{product.tagline}</p>
                  <p className="text-slate-600 mb-4">{product.description}</p>
                  <div className="mb-4">
                    <p className="text-lg font-bold text-slate-900">{product.price}</p>
                  </div>
                  <div className="space-y-2 mb-6">
                    {product.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-tech-blue" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button className="corporate-btn w-full">Learn More</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold mb-6 tech-gradient-text">Need a Custom Solution?</h2>
            <p className="text-xl text-slate-600 mb-8">
              We can build a tailored product specifically for your business needs.
            </p>
            <a href="/contact" className="corporate-btn">
              Request Custom Solution
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
