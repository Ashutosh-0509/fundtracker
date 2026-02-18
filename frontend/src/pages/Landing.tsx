import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  ShieldCheck,
  Map,
  AlertCircle,
  ChevronRight,
  Eye,
  TrendingUp,
  Users,
  Globe
} from 'lucide-react';
import { IMAGES } from '@/assets/images';
import { ROUTE_PATHS } from '@/lib/index';

const springPresets = {
  gentle: { stiffness: 300, damping: 35 },
  snappy: { stiffness: 400, damping: 30 },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight font-sans">
              PETMS
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#statistics" className="hover:text-primary transition-colors">Statistics</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
          </div>

          <Link to={ROUTE_PATHS.DASHBOARD}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/25"
            >
              Access Dashboard
            </motion.button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="hero-background absolute inset-0 z-0 opacity-20">
          <img 
            src={IMAGES.GOVERNMENT_BUILDING_1} 
            alt="Government Building" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={springPresets.gentle}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold mb-6 border border-accent/20">
              <TrendingUp className="w-3 h-3" />
              OFFICIAL GOVERNMENT EXPENDITURE TRACKER
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Ensuring Every Rupee <br />
              <span className="text-primary">Counts for India</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              The Public Expenditure Transparency & Monitoring System (PETMS) provides citizens with real-time insight into infrastructure projects, budget allocations, and spending efficiency.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={ROUTE_PATHS.DASHBOARD}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-primary/30"
                >
                  Explore Live Projects <ChevronRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link to={ROUTE_PATHS.COMPLAINTS}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-8 py-4 bg-secondary text-secondary-foreground rounded-xl font-bold text-lg border border-border"
                >
                  Submit Grievance
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="statistics" className="py-12 border-y border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[ 
              { label: 'Total Budget Managed', value: '₹4.2T', icon: Globe },
              { label: 'Active Projects', value: '12,480+', icon: BarChart3 },
              { label: 'States Covered', value: '28', icon: Map },
              { label: 'Public Grievances Resolved', value: '94%', icon: ShieldCheck }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex justify-center mb-2">
                  <stat.icon className="w-5 h-5 text-accent" />
                </div>
                <div className="text-3xl font-bold font-mono text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Institutional Transparency</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our platform leverages advanced data visualization to make complex government spending accessible to every citizen.
            </p>
          </div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[ 
              {
                title: 'Real-time Monitoring',
                desc: 'Track the physical and financial progress of national infrastructure projects as they happen.',
                icon: Eye,
                color: 'var(--chart-3)'
              },
              {
                title: 'Geospatial Insights',
                desc: 'Interactive map interface showing project locations, status, and high-risk zones across India.',
                icon: Map,
                color: 'var(--chart-2)'
              },
              {
                title: 'Risk Assessment',
                desc: 'Advanced AI-driven alerts for projects that are delayed or exceeding estimated budgets.',
                icon: AlertCircle,
                color: 'var(--destructive)'
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-card border border-border/50 shadow-sm relative overflow-hidden group"
              >
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
                  style={{ backgroundColor: `color-mix(in srgb, ${feature.color} 15%, transparent)`, color: feature.color }}
                >
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Visual Demo Section */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Data-Driven Accountability</h2>
              <p className="text-lg text-muted-foreground mb-8">
                View complex budget utilization and department spending through intuitive charts. Our dashboard simplifies big data into actionable insights for policymakers and public oversight.
              </p>
              
              <div className="space-y-6">
                {[ 
                  { text: 'Integrated Departmental Spending Analytics', icon: Users },
                  { text: 'Monthly Trend Analysis & Forecasting', icon: TrendingUp },
                  { text: 'Public Complaint Submission & Tracking', icon: ShieldCheck }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-border">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden border border-border shadow-2xl">
                <img 
                  src={IMAGES.DASHBOARD_CHARTS_1} 
                  alt="Dashboard Preview" 
                  className="w-full h-auto"
                />
              </div>
              {/* Decorative glass elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 blur-3xl rounded-full z-0" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 blur-3xl rounded-full z-0" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="bg-primary rounded-[2rem] p-12 md:p-20 text-center text-primary-foreground relative overflow-hidden"
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.95 }}
          >
            <div className="absolute inset-0 z-0 opacity-10 grayscale">
              <img src={IMAGES.TEAM_MEETING_1} alt="Team Collaboration" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Build a Transparent India?</h2>
              <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-10 text-lg">
                Join thousands of citizens and officials using PETMS to monitor public spending and ensure efficient project delivery across the nation.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to={ROUTE_PATHS.DASHBOARD}>
                  <button className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all">
                    Launch System Dashboard
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <ShieldCheck className="text-primary-foreground w-4 h-4" />
              </div>
              <span className="font-bold tracking-tight">
                PETMS INDIA
              </span>
            </div>

            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              <a href="#" className="hover:text-foreground">Terms of Service</a>
              <a href="#" className="hover:text-foreground">RTI Information</a>
              <a href="#" className="hover:text-foreground">Contact Us</a>
            </div>

            <p className="text-sm text-muted-foreground">
              © 2026 Public Expenditure Transparency & Monitoring System. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
