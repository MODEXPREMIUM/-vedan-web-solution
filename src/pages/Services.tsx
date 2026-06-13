import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const serviceDetails = [
  {
    title: 'Business Websites',
    description: 'Professional websites that establish credibility and drive growth for your business.',
    features: ['Custom Design', 'SEO Optimization', 'Contact Forms', 'Google Maps Integration', 'Social Media Links', 'Analytics Setup'],
  },
  {
    title: 'E-commerce Websites',
    description: 'Full-featured online stores with payment gateways and inventory management.',
    features: ['Product Catalog', 'Payment Gateway', 'Order Management', 'Inventory Tracking', 'Customer Accounts', 'Shipping Integration'],
  },
  {
    title: 'SaaS Development',
    description: 'Custom software-as-a-service platforms built for scalability and performance.',
    features: ['Custom Architecture', 'Subscription Billing', 'User Management', 'API Development', 'Cloud Deployment', 'Analytics Dashboard'],
  },
  {
    title: 'AI Integration',
    description: 'Integrate AI capabilities into your business processes and customer experiences.',
    features: ['Chatbots', 'Recommendation Engines', 'Predictive Analytics', 'Natural Language Processing', 'Image Recognition', 'Automation Workflows'],
  },
  {
    title: 'Landing Pages',
    description: 'High-converting landing pages designed to capture leads and drive sales.',
    features: ['Conversion Optimized', 'A/B Testing Ready', 'Lead Capture Forms', 'Fast Loading', 'Mobile Responsive', 'Analytics Integration'],
  },
  {
    title: 'Website Redesign',
    description: 'Modernize your existing website with contemporary design and improved UX.',
    features: ['UI/UX Audit', 'Modern Design', 'Performance Optimization', 'Mobile First', 'SEO Migration', 'Content Strategy'],
  },
  {
    title: 'SEO Services',
    description: 'Search engine optimization to boost your visibility and organic traffic.',
    features: ['Keyword Research', 'On-Page SEO', 'Technical SEO', 'Content Strategy', 'Link Building', 'Performance Reports'],
  },
  {
    title: 'Website Maintenance',
    description: 'Ongoing support, updates, and security for your web presence.',
    features: ['Regular Updates', 'Security Patches', 'Performance Monitoring', 'Backup Management', 'Content Updates', '24/7 Support'],
  },
  {
    title: 'Admin Dashboards',
    description: 'Custom admin panels for managing your business operations efficiently.',
    features: ['Real-time Data', 'User Management', 'Report Generation', 'Role-Based Access', 'Data Visualization', 'API Integration'],
  },
  {
    title: 'CRM Systems',
    description: 'Customer relationship management solutions to streamline your sales pipeline.',
    features: ['Lead Management', 'Contact Tracking', 'Sales Pipeline', 'Email Integration', 'Task Automation', 'Reporting'],
  },
  {
    title: 'Portfolio Websites',
    description: 'Stunning portfolio sites to showcase your work and attract clients.',
    features: ['Project Showcase', 'Gallery System', 'Client Testimonials', 'Contact Integration', 'SEO Optimized', 'Social Sharing'],
  },
  {
    title: 'School Websites',
    description: 'Complete web solutions for educational institutions and online learning.',
    features: ['Student Portal', 'Course Management', 'Attendance System', 'Online Classes', 'Parent Portal', 'Fee Management'],
  },
  {
    title: 'Gym Websites',
    description: 'Fitness websites with class scheduling, membership management, and more.',
    features: ['Class Scheduling', 'Membership Plans', 'Trainer Profiles', 'Online Booking', 'Payment Integration', 'Progress Tracking'],
  },
  {
    title: 'Clinic Websites',
    description: 'Healthcare websites with appointment booking and patient portals.',
    features: ['Appointment Booking', 'Doctor Profiles', 'Patient Portal', 'Service Listings', 'Insurance Info', 'Telemedicine'],
  },
  {
    title: 'Restaurant Websites',
    description: 'Restaurant sites with online menus, ordering, and reservation systems.',
    features: ['Online Menu', 'Order System', 'Table Reservations', 'Gallery', 'Reviews', 'Delivery Integration'],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services - Vedan Web Solution</title>
        <meta name="description" content="Explore our comprehensive web development services including business websites, e-commerce, SaaS, AI integration, and more." />
      </Helmet>

      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From simple websites to complex SaaS platforms, we deliver comprehensive web solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceDetails.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
            <p className="text-muted-foreground mb-8">
              We specialize in building custom web solutions tailored to your specific business needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Get in Touch
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
