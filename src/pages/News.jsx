import React, { useState } from 'react'
import { motion } from 'framer-motion'

const newsCategories = ['All', 'Air Freight', 'Ocean Freight', 'Land Transport', 'Technology', 'Regulations']

const newsArticles = [
  {
    id: 1,
    category: 'Air Freight',
    title: 'Global Air Cargo Demand Surges 15% in Q4 2025',
    excerpt: 'International air cargo volumes reached record highs as e-commerce demand continues to drive growth across major trade routes.',
    date: 'Oct 24, 2025',
    source: 'Cargo Aviation News',
    image: '✈️',
    readTime: '5 min read',
    trending: true
  },
  {
    id: 2,
    category: 'Ocean Freight',
    title: 'New Suez Canal Expansion Project Announced',
    excerpt: 'Egypt reveals plans for major expansion to accommodate larger vessels and reduce transit times by 30%.',
    date: 'Oct 23, 2025',
    source: 'Maritime Weekly',
    image: '🚢',
    readTime: '4 min read',
    trending: true
  },
  {
    id: 3,
    category: 'Technology',
    title: 'AI-Powered Route Optimization Saves Companies Millions',
    excerpt: 'Major logistics firms report 25% cost reduction using advanced AI algorithms for shipment routing and fuel efficiency.',
    date: 'Oct 22, 2025',
    source: 'Tech Logistics Today',
    image: '🤖',
    readTime: '6 min read',
    trending: true
  },
  {
    id: 4,
    category: 'Land Transport',
    title: 'Electric Truck Fleet Deployment Accelerates in Europe',
    excerpt: 'European logistics companies commit to 50% electric vehicle adoption by 2027, leading global sustainability efforts.',
    date: 'Oct 21, 2025',
    source: 'Green Transport Journal',
    image: '🚛',
    readTime: '4 min read',
    trending: false
  },
  {
    id: 5,
    category: 'Regulations',
    title: 'New International Trade Agreement Simplifies Customs',
    excerpt: 'G20 nations sign landmark agreement to standardize documentation and reduce cross-border delays by 40%.',
    date: 'Oct 20, 2025',
    source: 'Global Trade Report',
    image: '📋',
    readTime: '7 min read',
    trending: false
  },
  {
    id: 6,
    category: 'Ocean Freight',
    title: 'Autonomous Ships Begin Commercial Operations',
    excerpt: 'First fully autonomous cargo vessel completes maiden voyage across Pacific, marking new era in maritime shipping.',
    date: 'Oct 19, 2025',
    source: 'Maritime Innovation',
    image: '🚢',
    readTime: '5 min read',
    trending: false
  },
  {
    id: 7,
    category: 'Technology',
    title: 'Blockchain Revolutionizes Supply Chain Transparency',
    excerpt: 'Major retailers adopt blockchain tracking, providing end-to-end visibility and reducing fraud by 90%.',
    date: 'Oct 18, 2025',
    source: 'Supply Chain Tech',
    image: '⛓️',
    readTime: '6 min read',
    trending: false
  },
  {
    id: 8,
    category: 'Air Freight',
    title: 'Drone Delivery Networks Expand to 100 Cities',
    excerpt: 'Urban logistics companies deploy drone fleets for last-mile delivery, cutting delivery times to under 30 minutes.',
    date: 'Oct 17, 2025',
    source: 'Drone Logistics Daily',
    image: '🚁',
    readTime: '4 min read',
    trending: false
  },
  {
    id: 9,
    category: 'Regulations',
    title: 'Carbon Tax Implementation Affects Global Shipping',
    excerpt: 'New environmental regulations require all carriers to offset emissions, driving green technology investments.',
    date: 'Oct 16, 2025',
    source: 'Environmental Logistics',
    image: '🌍',
    readTime: '8 min read',
    trending: false
  },
  {
    id: 10,
    category: 'Land Transport',
    title: 'Hyperloop Cargo Testing Shows 700mph Success',
    excerpt: 'Revolutionary transport system completes successful cargo trials, promising to transform intercity logistics.',
    date: 'Oct 15, 2025',
    source: 'Future Transport News',
    image: '🚄',
    readTime: '5 min read',
    trending: false
  },
  {
    id: 11,
    category: 'Technology',
    title: 'IoT Sensors Reduce Cold Chain Losses by 60%',
    excerpt: 'Real-time temperature monitoring and predictive maintenance save billions in pharmaceutical and food logistics.',
    date: 'Oct 14, 2025',
    source: 'IoT Logistics Magazine',
    image: '📡',
    readTime: '5 min read',
    trending: false
  },
  {
    id: 12,
    category: 'Ocean Freight',
    title: 'Port Automation Doubles Container Processing Speed',
    excerpt: 'Smart ports leverage robotics and AI to handle record volumes, reducing ship turnaround time by 50%.',
    date: 'Oct 13, 2025',
    source: 'Port Technology Review',
    image: '🏗️',
    readTime: '6 min read',
    trending: false
  }
]

export default function News() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredNews = newsArticles.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#02040a] to-[#05060a]">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-400/10 to-orange-500/10"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold neon-glow mb-4">
              📰 Logistics News Hub
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Stay updated with the latest developments in global logistics, shipping, and supply chain management
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="max-w-2xl mx-auto mb-8"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search news articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
            </div>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {newsCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-cyan-500/30'
                    : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trending News Banner */}
      <section className="py-8 bg-gradient-to-r from-orange-500/10 to-cyan-400/10">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="text-orange-400">🔥</span>
            <span className="neon-glow">Trending Now</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {newsArticles.filter(article => article.trending).map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-[#0a0e1a] to-[#0d1320] p-6 rounded-xl border-2 border-orange-400/30 hover:border-orange-400/60 transition-all cursor-pointer"
              >
                <div className="text-5xl mb-3">{article.image}</div>
                <div className="text-xs text-orange-400 font-semibold mb-2">{article.category}</div>
                <h3 className="text-lg font-bold mb-2 text-white">{article.title}</h3>
                <p className="text-sm text-gray-400 mb-3 line-clamp-2">{article.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All News Articles */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 neon-glow">
            Latest Articles ({filteredNews.length})
          </h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredNews.map((article) => (
              <motion.div
                key={article.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-[#0a0e1a] rounded-xl border border-gray-800 hover:border-neon-cyan/40 transition-all overflow-hidden cursor-pointer"
              >
                {/* Article Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-5xl">{article.image}</div>
                    {article.trending && (
                      <span className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs font-bold rounded">
                        🔥 Trending
                      </span>
                    )}
                  </div>
                  
                  <div className="text-xs text-cyan-400 font-semibold mb-2">
                    {article.category}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-white hover:text-neon-cyan transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                {/* Article Footer */}
                <div className="px-6 py-4 bg-gray-900/50 border-t border-gray-800">
                  <div className="flex items-center justify-between text-xs">
                    <div className="text-gray-500">
                      <span className="font-semibold text-gray-400">{article.source}</span>
                      <span className="mx-2">•</span>
                      <span>{article.date}</span>
                    </div>
                    <span className="text-gray-500">{article.readTime}</span>
                  </div>
                </div>

                {/* Read More Button */}
                <div className="px-6 pb-4">
                  <button className="w-full py-2 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 hover:from-blue-500/30 hover:to-cyan-400/30 border border-cyan-400/30 rounded-lg text-sm font-semibold text-cyan-400 transition-all">
                    Read Full Article →
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* No Results Message */}
          {filteredNews.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-2xl font-bold mb-2 text-gray-400">No articles found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-blue-500/10 via-cyan-400/10 to-orange-500/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4 neon-glow">
              📬 Subscribe to Our Newsletter
            </h2>
            <p className="text-gray-300 mb-8">
              Get weekly logistics news and industry insights delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
