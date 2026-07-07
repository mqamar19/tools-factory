'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Waves, Search, Sparkles, ChevronRight, Zap, Shield, Eye,
  Type, Lock, FileText, DollarSign, Calculator, Globe, Cpu, Heart,
  Briefcase, GraduationCap, Music, ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { categories, getAllTools } from '@/lib/tools';

const iconMap: Record<string, any> = {
  Type, Lock, FileText, DollarSign, Calculator, Globe, Cpu, Heart,
  Briefcase, GraduationCap, Music, Waves
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const allTools = getAllTools();

  const filteredTools = searchQuery
    ? allTools.filter(tool =>
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const stats = [
    { label: 'Free Tools', value: '100+' },
    { label: 'Categories', value: '11' },
    { label: 'No Sign-up', value: '100%' },
    { label: 'Privacy First', value: 'On-device' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-cyan-950">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-teal-400/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-emerald-400/20 via-teal-500/20 to-cyan-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        {/* Wave Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
          <svg className="absolute bottom-0 w-[200%] h-full animate-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,60 C300,120 600,0 900,60 C1200,120 1500,0 1800,60 L1800,120 L0,120 Z" fill="url(#wave-gradient)" opacity="0.1" />
            <defs>
              <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#0891b2" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="relative">
                <Waves className="h-12 w-12 text-cyan-500" />
                <Sparkles className="h-5 w-5 text-amber-400 absolute -top-1 -right-1" />
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-teal-500 bg-clip-text text-transparent">
                Ocean of Tools
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
              A premium collection of <span className="text-foreground font-medium">100+ free</span>, fast, and secure online tools.
              No sign-ups. No downloads. Just pure utility.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-12">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-teal-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
                <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-xl shadow-xl border">
                  <Search className="h-5 w-5 ml-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search for any tool..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="border-0 focus-visible:ring-0 text-lg py-6"
                  />
                </div>
              </div>

              {/* Search Results */}
              {searchQuery && filteredTools.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border max-h-96 overflow-auto z-50"
                >
                  {filteredTools.slice(0, 10).map((tool) => {
                    const category = categories.find(c => c.id === tool.category);
                    return (
                      <Link
                        key={tool.id}
                        href={`/tools/${tool.category}/${tool.id}`}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors"
                      >
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category?.color} flex items-center justify-center`}>
                          <Waves className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{tool.name}</p>
                          <p className="text-sm text-muted-foreground">{tool.description}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 ml-auto text-muted-foreground" />
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-500 to-teal-500 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 bg-gradient-to-b from-transparent to-slate-50/50 dark:to-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Lightning Fast', description: 'All processing happens in your browser. No server delays.', color: 'text-amber-500' },
              { icon: Shield, title: 'Privacy First', description: 'Your data never leaves your device. 100% secure.', color: 'text-emerald-500' },
              { icon: Eye, title: 'No Sign-ups', description: 'Start using any tool instantly. No registration required.', color: 'text-blue-500' },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="h-full bg-white/80 dark:bg-slate-900/80 backdrop-blur border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <feature.icon className={`h-10 w-10 mb-4 ${feature.color}`} />
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Explore by Category
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find exactly what you need from our organized collection of tools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const IconComponent = iconMap[category.icon.name] || Waves;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link href={`/category/${category.id}`}>
                    <Card className="h-full group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 dark:bg-slate-900/80 backdrop-blur overflow-hidden">
                      <div className={`h-1 bg-gradient-to-r ${category.color}`} />
                      <CardContent className="pt-6">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold mb-1 group-hover:text-cyan-500 transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {category.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-xs">
                            {category.tools.length} tools
                          </Badge>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-cyan-500 group-hover:translate-x-1 transition-all" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Tools */}
      <section className="py-16 bg-gradient-to-b from-slate-50/50 to-white dark:from-slate-900/50 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Popular Tools
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start with the most used tools from our collection.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'JSON Formatter', id: 'json-formatter', category: 'text-data' },
              { name: 'Password Generator', id: 'password-generator', category: 'security' },
              { name: 'QR Code', id: 'qr-code', category: 'web-dev' },
              { name: 'Image Resizer', id: 'image-resizer', category: 'file-media' },
              { name: 'Calculator', id: 'calculator', category: 'math-science' },
              { name: 'Unit Converter', id: 'unit-converter', category: 'math-science' },
              { name: 'Base64 Encoder', id: 'base64', category: 'security' },
              { name: 'Hash Generator', id: 'hash-generator', category: 'security' },
              { name: 'Color Picker', id: 'color-converter', category: 'web-dev' },
              { name: 'CSS Gradient', id: 'css-gradient', category: 'web-dev' },
              { name: 'BMI Calculator', id: 'bmi-calculator', category: 'health' },
              { name: 'Word Counter', id: 'word-counter', category: 'text-data' },
            ].map((tool) => {
              const cat = categories.find(c => c.id === tool.category);
              return (
                <Link key={tool.id} href={`/tools/${tool.category}/${tool.id}`}>
                  <div className={`group p-4 rounded-xl bg-gradient-to-br ${cat?.color || 'from-cyan-500 to-blue-500'} hover:shadow-xl transition-all duration-300 cursor-pointer`}>
                    <p className="text-sm font-medium text-white truncate">{tool.name}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80 dark:bg-slate-900/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Waves className="h-6 w-6 text-cyan-500" />
              <span className="font-bold text-lg">Ocean of Tools</span>
            </div>
            <p className="text-sm text-muted-foreground">
              100% Free • No Sign-up • Privacy First
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
