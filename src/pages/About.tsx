import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Target, Eye, Heart, Award, Users, TrendingUp, Shield, CheckCircle } from 'lucide-react'
import { stats } from '@/data/content'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const values = [
  { icon: Heart, title: 'Client First', description: 'Your success is our priority. We listen, understand, and deliver exactly what you need.' },
  { icon: Award, title: 'Quality Excellence', description: 'We never compromise on quality. Every pixel, every line of code is crafted with care.' },
  { icon: Shield, title: 'Trust & Transparency', description: 'Clear communication, honest pricing, and reliable delivery — every time.' },
  { icon: TrendingUp, title: 'Growth Focused', description: "We build websites that don't just look good — they drive measurable business results." },
]

const whyChooseUs = [
  'Professional team with 5+ years of experience',
  'Affordable pricing starting from just ₹8,000',
  '100% mobile responsive designs',
  'SEO optimized from day one',
  'Free domain for 6 months with all packages',
  'Ongoing support and maintenance',
  'Custom solutions tailored to your needs',
  'Fast delivery with quality assurance',
]

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us - Vedan Web Solution</title>
        <meta name="description" content="Learn about Vedan Web Solution - your trusted partner for professional web development, SaaS solutions, and AI automation." />
      </Helmet>

      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              About <span className="gradient-text">Vedan Web Solution</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your trusted partner for building a powerful online presence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp} className="space-y-6">
              <h2 className="text-3xl font-bold">Our <span className="gradient-text">Story</span></h2>
              <p className="text-muted-foreground leading-relaxed">
                Vedan Web Solution was founded with a simple mission: to help businesses of all sizes 
                establish a powerful online presence. We noticed that many small and medium businesses 
                struggled to find affordable, quality web development services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we've helped over 150 businesses transform their digital presence, from 
                local shops to growing startups. Our team combines technical expertise with creative 
                design to deliver websites that not only look stunning but drive real business results.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We specialize in modern web technologies, SaaS development, and AI integration, 
                ensuring our clients stay ahead of the competition in the digital landscape.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center p-4">
                      <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                      <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeUp} className="p-8 rounded-2xl bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower businesses with affordable, high-quality web solutions that drive growth 
                and establish a strong digital presence. We believe every business deserves a 
                professional website that works as hard as they do.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="p-8 rounded-2xl bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Our Vision</h3>
              <p className="text-muted-foreground">
                To become India's most trusted web development partner, known for delivering 
                innovative solutions that transform businesses. We envision a future where every 
                business, regardless of size, has access to world-class digital tools.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our <span className="gradient-text">Values</span></h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose <span className="gradient-text">Us</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Here's what sets us apart from the competition
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border"
              >
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                <span className="text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, value: '10+', label: 'Team Members' },
              { icon: Award, value: '200+', label: 'Projects Completed' },
              { icon: Heart, value: '150+', label: 'Happy Clients' },
              { icon: TrendingUp, value: '5+', label: 'Years Experience' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-card border border-border"
              >
                <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-3xl font-bold gradient-text mb-1">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
