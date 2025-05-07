import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { DialogTitle } from '@radix-ui/react-dialog';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/why-choose-us', label: 'Why Choose Us' },
  { href: '/plans', label: 'Plans' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-black border-gray-800">
      <div className="container flex h-14 items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 mr-auto">
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTg590Z2N862dTFaxm2zP95J23m0T923f_4A&s"
            alt="MediCare Finder Logo"
            width={32}
            height={32}
            className="h-8 w-8"
            data-ai-hint="company logo"
          />
          <span className="font-bold sm:inline-block text-white">
            MediCare Finder
          </span>
        </Link>

        {/* Desktop Navigation (Right side) */}
         <div className="flex items-center ml-auto">
           <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
             <Link
               key={link.href}
                href={link.href}
               className="transition-colors text-gray-300 hover:text-white"
              >
               {link.label}
             </Link>
           ))}
          <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-gray-700">
            <Link href="/login">Login</Link>
          </Button>
         </nav>
        </div>


        {/* Mobile Menu Button (Far Right side) */}
        <div className="flex items-center md:hidden ml-2"> {/* Ensured ml-2 for mobile trigger button spacing from nav items */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle Menu"
                className="text-gray-300 hover:text-white hover:bg-gray-700"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0 w-[250px] sm:w-[300px] bg-black text-white border-gray-800">
              <DialogTitle>
                <VisuallyHidden>Mobile Navigation Menu</VisuallyHidden>
              </DialogTitle>
              <SheetHeader className="mb-6 text-left pl-6">
                <SheetTitle>
                  <Link href="/" className="flex items-center space-x-2">
                     <Image
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTg590Z2N862dTFaxm2zP95J23m0T923f_4A&s"
                        alt="MediCare Finder Logo"
                        width={32}
                        height={32}
                        className="h-8 w-8"
                        data-ai-hint="company logo"
                      />
                    <span className="font-bold text-white">MediCare Finder</span>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-3 pl-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg transition-colors text-gray-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
                {/* Add Login link for mobile */}
                <Link
                  href="/login"
                  className="text-lg transition-colors text-gray-300 hover:text-white pt-4 border-t border-gray-800"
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
