import { Github, Twitter, Linkedin, Mail } from 'lucide-react'

const footerLinks = {
  Product: ['Features', 'Pricing', 'Integrations', 'API', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Resources: ['Documentation', 'Guides', 'Webinars', 'Case Studies', 'Support'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
}

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8">
      {/* Top Line */}
      <div className="absolute top-0 left-0 right-0 section-line" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Logo & Description */}
          <div className="col-span-2">
            <a href="#hero" className="flex flex-col leading-none mb-4">
              <span className="font-serif text-2xl font-medium text-ink">
                Rapid
              </span>
              <span className="font-serif text-2xl font-medium text-ink">
                Risk Review
              </span>
            </a>
            <p className="text-sm text-ink/60 mb-6 max-w-xs">
              Automated risk assessment for SaaS and AI tools. End shadow IT
              before it spreads.
            </p>

            {/* Social Links */}
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 border border-ink/30 flex items-center justify-center hover:border-ink hover:bg-ink hover:text-cream transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="label-mono mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-ink/60 hover:text-ink transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-ink/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-ink/50">
              © {new Date().getFullYear()} Rapid Risk Review. All rights
              reserved.
            </p>

            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-ink/50 hover:text-ink transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-ink/50 hover:text-ink transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-sm text-ink/50 hover:text-ink transition-colors"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
