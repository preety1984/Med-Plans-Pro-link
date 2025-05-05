
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Hospital } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { DialogTitle } from '@radix-ui/react-dialog';

const navLinks = [
  { href: '/', label: 'Who Are We' }, // Renamed from Home
  { href: '/plans', label: 'Plans' },
  { href: '/who-are-we', label: 'Why Choose Us' }, // Renamed from Who Are We
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          {/* Link points to /, but label might change based on context */}
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Hospital className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">
              MediCare Finder
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        <Sheet>
           <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Toggle Menu"
                >
                    <Menu className="h-5 w-5" />
                    <VisuallyHidden>Toggle Menu</VisuallyHidden>
                </Button>
            </SheetTrigger>
          <SheetContent side="left" className="pr-0">
              <VisuallyHidden asChild>
                 {/* Added accessible DialogTitle */}
                 <DialogTitle>Mobile Navigation Menu</DialogTitle>
              </VisuallyHidden>
             <SheetHeader className="mb-6">
                 <SheetTitle>
                     <Link href="/" className="flex items-center space-x-2">
                         <Hospital className="h-6 w-6 text-primary" />
                         <span className="font-bold">MediCare Finder</span>
                     </Link>
                 </SheetTitle>
             </SheetHeader>
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-foreground text-foreground/80"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                  href="/login"
                  className="transition-colors hover:text-foreground text-foreground/80 pt-4 border-t"
                >
                  Login
                </Link>
            </div>
          </SheetContent>
        </Sheet>

         {/* Mobile Header Title - Centered when menu is closed */}
         <div className="flex flex-1 items-center justify-center md:hidden">
           <Link href="/" className="flex items-center space-x-2">
              <Hospital className="h-6 w-6 text-primary" />
              <span className="font-bold">MediCare Finder</span>
            </Link>
         </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost" asChild className="hidden md:inline-flex">
             <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
