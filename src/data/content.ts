import {
  Globe, ShoppingCart, Cpu, Sparkles, Layout, RotateCcw,
  Search, Settings, LayoutDashboard, Users, Palette,
  GraduationCap, Dumbbell, Stethoscope, UtensilsCrossed
} from 'lucide-react'

export const services = [
  { icon: Globe, title: 'Business Websites', description: 'Professional websites that establish credibility and drive growth for your business.' },
  { icon: ShoppingCart, title: 'E-commerce Websites', description: 'Full-featured online stores with payment gateways and inventory management.' },
  { icon: Cpu, title: 'SaaS Development', description: 'Custom software-as-a-service platforms built for scalability and performance.' },
  { icon: Sparkles, title: 'AI Integration', description: 'Integrate AI capabilities into your business processes and customer experiences.' },
  { icon: Layout, title: 'Landing Pages', description: 'High-converting landing pages designed to capture leads and drive sales.' },
  { icon: RotateCcw, title: 'Website Redesign', description: 'Modernize your existing website with contemporary design and improved UX.' },
  { icon: Search, title: 'SEO Services', description: 'Search engine optimization to boost your visibility and organic traffic.' },
  { icon: Settings, title: 'Website Maintenance', description: 'Ongoing support, updates, and security for your web presence.' },
  { icon: LayoutDashboard, title: 'Admin Dashboards', description: 'Custom admin panels for managing your business operations efficiently.' },
  { icon: Users, title: 'CRM Systems', description: 'Customer relationship management solutions to streamline your sales pipeline.' },
  { icon: Palette, title: 'Portfolio Websites', description: 'Stunning portfolio sites to showcase your work and attract clients.' },
  { icon: GraduationCap, title: 'School Websites', description: 'Complete web solutions for educational institutions and online learning.' },
  { icon: Dumbbell, title: 'Gym Websites', description: 'Fitness websites with class scheduling, membership management, and more.' },
  { icon: Stethoscope, title: 'Clinic Websites', description: 'Healthcare websites with appointment booking and patient portals.' },
  { icon: UtensilsCrossed, title: 'Restaurant Websites', description: 'Restaurant sites with online menus, ordering, and reservation systems.' },
]

export const pricingPlans = [
  {
    name: 'Beginner',
    price: 8000,
    type: 'one-time' as const,
    popular: false,
    features: [
      '5 Pages Website', 'Mobile Responsive', 'WhatsApp Integration',
      'Contact Form', 'Google Maps', 'Social Media Integration',
      'Basic SEO', 'SSL Security', 'Fast Loading', 'Professional Design',
      '6 Months Free Domain', '1 Month Support',
    ],
  },
  {
    name: 'Advanced',
    price: 15000,
    type: 'one-time' as const,
    popular: true,
    features: [
      '10 Pages Website', 'Premium Design', 'Blog System',
      'Lead Generation Forms', 'Google Analytics', 'Search Console Setup',
      'Advanced SEO', 'Email Setup', 'Speed Optimization',
      '6 Months Free Domain', '3 Months Support',
    ],
  },
  {
    name: 'Super Advanced',
    price: 30000,
    type: 'one-time' as const,
    popular: false,
    features: [
      'Custom Design', 'E-commerce System', 'Payment Gateway',
      'Admin Dashboard', 'Customer Login', 'AI Chat Support',
      'Multi Language Support', 'Advanced Security', 'Order Management',
      'Analytics Dashboard', '6 Months Free Domain', '6 Months Priority Support',
    ],
  },
]

export const monthlyPlans = [
  {
    name: 'Starter Care',
    price: 999,
    features: ['Hosting', 'Updates', 'Security', 'Backups', 'Technical Support'],
  },
  {
    name: 'Business Growth',
    price: 1999,
    popular: true,
    features: ['Everything in Starter', 'SEO Maintenance', 'Monthly Reports', 'Content Updates'],
  },
  {
    name: 'Enterprise Care',
    price: 3999,
    features: ['Everything in Business Growth', 'Priority Support', 'Advanced Monitoring', 'Performance Optimization'],
  },
]

export const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'CEO, TechStart India',
    content: 'Vedan Web Solution transformed our online presence completely. The website they built for us increased our leads by 300% in just 3 months!',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Founder, StyleHub',
    content: 'The e-commerce website they developed is phenomenal. Our online sales have doubled since launch. Highly recommend their services!',
    rating: 5,
  },
  {
    name: 'Amit Kumar',
    role: 'Director, HealthFirst Clinics',
    content: 'Professional, responsive, and incredibly talented team. They delivered our clinic website ahead of schedule with features we never expected.',
    rating: 5,
  },
  {
    name: 'Sneha Reddy',
    role: 'Owner, FitLife Gym',
    content: 'The membership management system they built saves us hours every week. Our members love the new booking feature!',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'CTO, EduTech Solutions',
    content: 'Their SaaS development expertise is unmatched. They built a complex learning platform that handles thousands of concurrent users flawlessly.',
    rating: 5,
  },
  {
    name: 'Neha Gupta',
    role: 'Marketing Head, FoodieHub',
    content: 'From restaurant website to online ordering system - they handled everything perfectly. Our customer orders increased by 200%!',
    rating: 5,
  },
]

export const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '150+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
  { value: '99%', label: 'Client Satisfaction' },
]

export const faqs = [
  {
    question: 'How long does it take to build a website?',
    answer: 'A basic website takes 5-7 business days. Advanced projects with custom features typically take 2-4 weeks depending on complexity.',
  },
  {
    question: 'Do you provide hosting and domain?',
    answer: 'Yes! All our packages include 6 months of free domain registration. We also help you set up reliable hosting at competitive prices.',
  },
  {
    question: 'Will my website be mobile responsive?',
    answer: 'Absolutely! All our websites are fully responsive and optimized for all devices including smartphones, tablets, and desktops.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept UPI, bank transfers, and all major credit/debit cards. For larger projects, we offer flexible payment plans.',
  },
  {
    question: 'Do you provide ongoing support?',
    answer: 'Yes! Each package includes a support period. We also offer monthly maintenance plans for continued support and updates.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer: 'Yes! We offer website redesign services to modernize your existing site with better design, improved performance, and updated features.',
  },
]

export const portfolioItems = [
  {
    title: 'TechStart India',
    category: 'Business Website',
    description: 'Corporate website with lead generation and CRM integration',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
  },
  {
    title: 'StyleHub E-commerce',
    category: 'E-commerce',
    description: 'Full-featured fashion e-commerce store with payment gateway',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
  },
  {
    title: 'HealthFirst Clinics',
    category: 'Healthcare',
    description: 'Healthcare platform with appointment booking system',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop',
  },
  {
    title: 'FitLife Gym',
    category: 'Fitness',
    description: 'Fitness center website with membership management',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
  },
  {
    title: 'EduTech Learning',
    category: 'SaaS',
    description: 'Custom learning management system with AI recommendations',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop',
  },
  {
    title: 'FoodieHub Ordering',
    category: 'Restaurant',
    description: 'Restaurant chain website with online ordering system',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
  },
]

export const blogPosts = [
  {
    id: '1',
    slug: 'top-web-design-trends-2024',
    title: 'Top Web Design Trends for 2024',
    excerpt: 'Discover the latest web design trends that are shaping the digital landscape and how your business can benefit.',
    category: 'Design',
    author: 'Vedan Web Solution',
    date: '2024-01-15',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop',
    content: 'The web design landscape is constantly evolving. In 2024, we see a strong focus on immersive experiences, AI-driven personalization, and accessibility-first design. Key trends include variable fonts, 3D elements, glassmorphism, and scroll-triggered animations.',
  },
  {
    id: '2',
    slug: 'why-every-business-needs-a-website',
    title: 'Why Every Business Needs a Professional Website',
    excerpt: 'In today\'s digital age, having a professional website is not optional — it\'s essential for business growth.',
    category: 'Business',
    author: 'Vedan Web Solution',
    date: '2024-01-10',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    content: 'A professional website serves as your digital storefront. It builds credibility, captures leads, and provides 24/7 visibility for your brand. Studies show that 75% of consumers judge a company\'s credibility based on their website design.',
  },
  {
    id: '3',
    slug: 'ai-in-web-development',
    title: 'How AI is Transforming Web Development',
    excerpt: 'Explore how artificial intelligence is revolutionizing the way websites are built, designed, and optimized.',
    category: 'Technology',
    author: 'Vedan Web Solution',
    date: '2024-01-05',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    content: 'AI is transforming web development in profound ways. From AI-powered code generation and automated testing to personalized user experiences and intelligent chatbots, the future of web development is deeply intertwined with artificial intelligence.',
  },
]
