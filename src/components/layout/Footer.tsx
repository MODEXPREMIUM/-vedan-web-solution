import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Globe, MessageCircle, Camera, Briefcase, PlayCircle } from 'lucide-react'

const footerLinks = {
  services: [
    { name: 'Business Websites', path: '/services' },
    { name: 'E-commerce', path: '/services' },
    { name: 'SaaS Development', path: '/services' },
    { name: 'AI Integration', path: '/services' },
    { name: 'Landing Pages', path: '/services' },
  ],
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
    { name: 'Careers', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ],
  support: [
    { name: 'Help Center', path: '/contact' },
    { name: 'Documentation', path: '/blog' },
    { name: 'Privacy Policy', path: '/' },
    { name: 'Terms of Service', path: '/' },
    { name: 'Refund Policy', path: '/' },
  ],
}

const socialLinks = [
  { name: 'Facebook', icon: Globe, href: '#' },
  { name: 'Twitter', icon: MessageCircle, href: '#' },
  { name: 'Instagram', icon: Camera, href: '#' },
  { name: 'LinkedIn', icon: Briefcase, href: '#' },
  { name: 'YouTube', icon: PlayCircle, href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="font-bold text-lg">
                <span className="gradient-text">VEDAN</span>
                <span className="text-foreground/80"> WEB</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Grow your business online with professional websites, SaaS solutions & AI automation.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a href="mailto:info@vedanwebsolution.com" className="flex items-center space-x-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@vedanwebsolution.com</span>
              </a>
              <a href="tel:+919876543210" className="flex items-center space-x-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </a>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>India</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Vedan Web Solution. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-foreground/5 transition-colors text-muted-foreground hover:text-primary"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
