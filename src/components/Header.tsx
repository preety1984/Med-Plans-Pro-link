
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Hospital } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { DialogTitle } from '@radix-ui/react-dialog';

const navLinks = [
  { href: '/', label: 'Home' }, // Added Home link
  { href: '/why-choose-us', label: 'Why Choose Us' },
  { href: '/plans', label: 'Plans' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 mr-4"> {/* Keep some margin */}
          <Hospital className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">
            MediCare Finder
          </span>
        </Link>

        {/* Desktop Navigation and Login Button (Right side) */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium ml-auto"> {/* Use ml-auto to push nav to the right */}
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

        {/* Mobile Menu Button (Far Right side) */}
        <div className="flex items-center md:hidden ml-auto"> {/* Use ml-auto for mobile too */}
          <Sheet>
            <SheetTrigger asChild>
                  <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Toggle Menu"
                  >
                      <Menu className="h-5 w-5" />
                  </Button>
              </SheetTrigger>
            <SheetContent side="left" className="pr-0 w-[250px] sm:w-[300px]">
                <VisuallyHidden asChild>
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

