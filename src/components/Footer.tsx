
'use client'; 

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Linkedin, Github } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-label="WhatsApp Icon"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

const initialQuickLinks = [
  { href: "/", label: "Home" },
  { href: "/plans", label: "Plans" },
  { href: "/health-renewal", label: "Renew" },
];

const initialResourceLinks = [
  { href: "/about", label: "About Us" },
  { href: "/login", label: "Login" },
  { href: "/faq", label: "FAQ" },
  { href: "#", label: "Terms of Service" },
  { href: "#", label: "Privacy Policy" },
];

export default function Footer() {
  const { logoSrc, isLogoLoading } = useAuth();
  const [quickLinks, setQuickLinks] = useState(initialQuickLinks);
  const [resourceLinks, setResourceLinks] = useState(initialResourceLinks);

  useEffect(() => {
    setQuickLinks(initialQuickLinks);
    setResourceLinks(initialResourceLinks);
  }, []);

  return (
    <footer className="border-t bg-black border-gray-800 text-gray-400">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center group mb-4">
                <Image
                  src={isLogoLoading ? 'https://placehold.co/120x30.png' : logoSrc || 'https://placehold.co/120x30/777/ccc.png?text=Logo'}
                  alt="MediCare Finder Logo"
                  width={120}
                  height={30}
                  className="mr-2 rounded-sm"
                  data-ai-hint="company logo health dark"
                  unoptimized={!!logoSrc && logoSrc.startsWith('data:')}
                />
                <VisuallyHidden>
                  <span className="font-bold text-lg text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))]">
                    MediCare Finder
                  </span>
                </VisuallyHidden>
             </Link>
            <p className="text-sm">
              Your trusted partner in healthcare coverage.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gray-200">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map(link => (
                 <li key={link.href}><Link href={link.href} className="hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </div>
           <div>
            <h4 className="font-semibold mb-3 text-gray-200">Resources</h4>
            <ul className="space-y-2 text-sm">
              {resourceLinks.map(link => (
                 <li key={`${link.href}-${link.label}`}><Link href={link.href} className="hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div id="contact-us">
            <h4 className="font-semibold mb-3 text-gray-200">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li>MEDICARE +230 52525 063</li>
              <li>support@medicare-finder.com</li>
               <li>Ave Dr Ferriere Trefles Rose Hill, Mauritius</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col items-center">
          <div className="flex space-x-6 mb-4">
            <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 hover:text-accent transition-colors">
              <Facebook className="h-6 w-6" />
            </Link>
            <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-accent transition-colors">
              <Linkedin className="h-6 w-6" />
            </Link>
             <Link href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-accent transition-colors">
              <Github className="h-6 w-6" />
            </Link>
            <Link href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-400 hover:text-accent transition-colors">
              <WhatsAppIcon className="h-6 w-6" />
            </Link>
          </div>
          <div className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} MediCare Finder. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
