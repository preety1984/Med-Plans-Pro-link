
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Hospital } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { DialogTitle } from '@radix-ui/react-dialog';

const navLinks = [
  { href: '/why-choose-us', label: 'Why Choose Us' }, // Renamed label and href
  { href: '/plans', label: 'Plans' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 mr-auto"> {/* Changed mr-6 to mr-auto */}
          <Hospital className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">
            MediCare Finder
          </span>
        </Link>

        {/* Desktop Navigation and Login Button */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {link.label}
            </Link>
          ))}
          <Button variant="ghost" asChild>
             <Link href="/login">Login</Link>
          </Button>
        </nav>

        {/* Mobile Menu Button (Right side) */}
        <div className="flex items-center md:hidden"> {/* Removed ml-auto */}
           {/* Mobile Login Button - Kept for consistency, but might be redundant if Login is also in nav */}
            {/* Consider removing this if login is part of navLinks for mobile */}
            {/* <Button variant="ghost" size="sm" className="mr-2" asChild>
               <Link href="/login">Login</Link>
            </Button> */}
          <Sheet>
            <SheetTrigger asChild>
                  <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Toggle Menu"
                  >
                      <Menu className="h-5 w-5" />
                      <VisuallyHidden>Toggle Menu</VisuallyHidden>
                  </Button>
              </SheetTrigger>
            <SheetContent side="right" className="pr-0 w-[250px] sm:w-[300px]">
                <VisuallyHidden asChild>
                   {/* Added accessible DialogTitle */}
                   <DialogTitle>Mobile Navigation Menu</DialogTitle>
                </VisuallyHidden>
               <SheetHeader className="mb-6 text-left pl-6">
                   <SheetTitle>
                       <Link href="/" className="flex items-center space-x-2">
                           <Hospital className="h-6 w-6 text-primary" />
                           <span className="font-bold">MediCare Finder</span>
                       </Link>
                   </SheetTitle>
               </SheetHeader>
              <div className="flex flex-col space-y-3 pl-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg transition-colors hover:text-foreground text-foreground/80"
                  >
                    {link.label}
                  </Link>
                ))}
                 {/* Add Login link for mobile */}
                 <Link
                    href="/login"
                    className="text-lg transition-colors hover:text-foreground text-foreground/80 pt-4 border-t"
                  >
                    Login
                  </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

