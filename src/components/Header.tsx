
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu, LayoutDashboard, Phone } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const initialNavLinks = [
  { href: '/plans', label: 'Plans' },
  { href: '/health-renewal', label: 'Renew' },
  { href: '/claim-initiation', label: 'Claims' },
  { href: '/about', label: 'About Us' },
];

export default function Header() {
  const { user, logout, isLogoLoading, logoSrc } = useAuth();
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLoginClick = () => {
    router.push('/login');
  };

  const renderAuthButtons = () => {
    if (!isClient) {
      return null;
    }

    if (user) {
        return null;
    } else {
        return (
            <Button onClick={handleLoginClick} size="sm">
              Login
            </Button>
        );
    }
  };

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b bg-black border-gray-800">
      <div className="container mx-auto px-4 flex h-14 items-center">
        <Link href="/" className="flex items-center group mr-auto">
           <Image
            src={isLogoLoading ? 'https://placehold.co/30x30.png' : logoSrc || 'https://placehold.co/30x30/777/ccc.png?text=MF'}
            alt="MediCare Finder Logo"
            width={30}
            height={30}
            className="mr-2 rounded-sm"
            data-ai-hint="company logo health"
            unoptimized={!!logoSrc && logoSrc.startsWith('data:')}
          />
           <span className="font-bold sm:inline-block text-white transition-colors group-hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
              MediCare Finder
           </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-4 text-sm font-medium">
          {initialNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
            >
              {link.label}
            </Link>
          ))}
          <Link href="#contact-us" className="transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] flex items-center">
             <Phone className="mr-2 h-4 w-4" />
             Contact Us
          </Link>
          {isClient && user?.role === 'admin' && (
            <Link href="/dashboard" className="transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] flex items-center">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Dashboard
            </Link>
          )}
          <div className="flex items-center space-x-2">
            {renderAuthButtons()}
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div className="flex items-center md:hidden ml-auto">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle Menu"
                className="text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] hover:bg-accent/10"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0 w-[250px] sm:w-[300px] bg-black text-white border-gray-800">
              <SheetHeader className="mb-6 text-left pl-6 pt-6">
                <SheetTitle>
                  <Link href="/" className="flex items-center group">
                     <Image
                        src={isLogoLoading ? 'https://placehold.co/30x30.png' : logoSrc || 'https://placehold.co/30x30/777/ccc.png?text=MF'}
                        alt="MediCare Finder Logo"
                        width={30}
                        height={30}
                        className="mr-2 rounded-sm"
                        data-ai-hint="company logo health"
                        unoptimized={!!logoSrc && logoSrc.startsWith('data:')}
                      />
                      <span className="font-bold text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
                        MediCare Finder
                      </span>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-3 pl-6">
                {initialNavLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
                  >
                    {link.label}
                  </Link>
                ))}
                 <Link
                    href="#contact-us"
                    className="text-lg transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] flex items-center"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Contact Us
                  </Link>
                 {isClient && user?.role === 'admin' && (
                    <Link
                      href="/dashboard"
                      className="text-lg transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] flex items-center"
                    >
                      <LayoutDashboard className="mr-2 h-5 w-5" />
                      Dashboard
                    </Link>
                )}
                <div className="pt-4">
                  {renderAuthButtons()}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
    </>
  );
}
