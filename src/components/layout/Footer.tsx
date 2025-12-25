'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'StreamlineFlow',
  companyDescription:
    'Powerful SaaS solutions that streamline your business operations and accelerate growth.',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Pricing', href: '/pricing' },
  ],
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  supportEmail: 'support@streamlineflow.com',
  supportHref: 'mailto:support@streamlineflow.com',
  socialLinks: [
    { platform: 'Twitter', href: 'https://twitter.com/streamlineflow', icon: 'twitter' },
    { platform: 'LinkedIn', href: 'https://linkedin.com/company/streamlineflow', icon: 'linkedin' },
  ],
  copyrightText: '© 2025 StreamlineFlow. All rights reserved.',
  copyrightSubtext: 'Empowering businesses to achieve effortless growth.',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('mailto:') || href.startsWith('http')) {
      window.open(href, href.startsWith('mailto:') ? '_self' : '_blank');
    } else {
      navigate(href);
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-sm mb-6 max-w-md leading-relaxed">
              <span data-editable="companyDescription">{config.companyDescription}</span>
            </p>

            {/* Company Links */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground mb-3">Company</h4>
              <nav className="flex flex-col space-y-2">
                {config.companyLinks.map((link, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="justify-start h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => handleNavigation(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                ))}
              </nav>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-4">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              {config.quickLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="sm"
                  className="justify-start h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`quickLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`quickLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>
          </div>

          {/* Support & Social */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-4">Support</h4>
            <div className="space-y-4">
              <Button
                variant="ghost"
                size="sm"
                className="justify-start h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                onClick={() => handleNavigation(config.supportHref)}
                data-editable-href="supportHref"
                data-href={config.supportHref}
              >
                <span data-editable="supportEmail">{config.supportEmail}</span>
              </Button>

              {/* Social Links */}
              <div>
                <h5 className="text-xs font-medium text-foreground mb-2">Follow Us</h5>
                <div className="flex space-x-3">
                  {config.socialLinks.map((social, idx) => (
                    <Button
                      key={idx}
                      variant="ghost"
                      size="sm"
                      className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground hover:bg-accent"
                      onClick={() => handleNavigation(social.href)}
                      data-editable-href={`socialLinks[${idx}].href`}
                      data-href={social.href}
                      aria-label={social.platform}
                    >
                      {renderIcon(social.icon)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="text-center sm:text-left">
            <p className="text-xs">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>
            <p className="text-xs mt-1 opacity-75">
              <span data-editable="copyrightSubtext">{config.copyrightSubtext}</span>
            </p>
          </div>

          {/* Legal Links */}
          <nav className="flex space-x-6">
            {config.legalLinks.map((link, idx) => (
              <Button
                key={idx}
                variant="ghost"
                size="sm"
                className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                onClick={() => handleNavigation(link.href)}
                data-editable-href={`legalLinks[${idx}].href`}
                data-href={link.href}
              >
                <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
