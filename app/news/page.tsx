"use client";

import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const articles = [
  {
    title: "The Future of AI in Enterprise Software",
    excerpt: "Exploring how artificial intelligence is revolutionizing business operations and decision-making processes in 2025.",
    category: "AI & Technology",
    author: "Dr. Sarah Mitchell",
    date: "Jan 15, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600",
  },
  {
    title: "Cloud Migration Best Practices for 2025",
    excerpt: "A comprehensive guide to successfully migrating your infrastructure to the cloud without disrupting business operations.",
    category: "Cloud Computing",
    author: "Michael Chen",
    date: "Jan 10, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
  },
  {
    title: "Cybersecurity Trends to Watch This Year",
    excerpt: "Stay ahead of emerging threats with these critical cybersecurity trends and how to protect your organization.",
    category: "Security",
    author: "Emily Rodriguez",
    date: "Jan 5, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
  },
  {
    title: "Building Scalable Mobile Applications",
    excerpt: "Learn the architecture patterns and best practices for developing mobile apps that can handle millions of users.",
    category: "Mobile Development",
    author: "James Wilson",
    date: "Dec 28, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600",
  },
  {
    title: "The Rise of Low-Code Development Platforms",
    excerpt: "How low-code platforms are empowering businesses to build applications faster and more efficiently than ever before.",
    category: "Software Development",
    author: "Lisa Anderson",
    date: "Dec 20, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
  },
  {
    title: "Data Analytics: From Insights to Action",
    excerpt: "Transform your data into competitive advantages with modern analytics tools and data-driven decision making.",
    category: "Data Science",
    author: "David Kumar",
    date: "Dec 15, 2024",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
  },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-background">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/5 to-tech-purple/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="section-heading tech-gradient-text">Latest News & Insights</h1>
            <p className="subheading">
              Stay updated with the latest technology trends, industry insights, and company news
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="news-card grid lg:grid-cols-2 gap-0"
          >
            <div className="relative h-96 lg:h-auto overflow-hidden">
              <img src={articles[0].image} alt={articles[0].title} className="news-image h-full" />
              <div className="absolute top-4 left-4 badge-primary">{articles[0].category}</div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-4 hover:text-tech-blue transition-colors">
                {articles[0].title}
              </h2>
              <p className="text-slate-600 mb-6 text-lg">{articles[0].excerpt}</p>
              <div className="flex items-center gap-6 text-sm text-slate-500 mb-6">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {articles[0].author}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {articles[0].date}
                </div>
                <span>{articles[0].readTime}</span>
              </div>
              <button className="corporate-btn flex items-center gap-2 w-fit">
                Read Full Article <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article, index) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="news-card"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={article.image} alt={article.title} className="news-image" />
                  <div className="absolute top-4 left-4 badge-primary">{article.category}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 hover:text-tech-blue transition-colors cursor-pointer">
                    {article.title}
                  </h3>
                  <p className="text-slate-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {article.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </div>
                  </div>
                  <button className="text-tech-blue font-semibold hover:underline flex items-center gap-2">
                    Read More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
