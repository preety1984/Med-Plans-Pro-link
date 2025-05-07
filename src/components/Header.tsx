import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import type { DialogTitleProps } from '@radix-ui/react-dialog';

// Explicitly type DialogTitle to avoid potential conflicts or missing props
const DialogTitle: React.FC<DialogTitleProps & { children: React.ReactNode }> = (props) => (
  <div {...props} />
);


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
        <Link href="/" className="flex items-center space-x-2 group mr-6">
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3cQaGq5_q3N_x0gXwll2wXyX_GZ_mZ-9d9Q&s"
            alt="MediCare Finder Logo"
            width={36}
            height={36}
            className="transition-transform group-hover:scale-110 rounded-full"
            data-ai-hint="health logo"
          />
          <span className="font-bold sm:inline-block text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))]">
            MediCare Finder
          </span>
        </Link>

        {/* Desktop Navigation (Right side) */}
         <nav className="hidden md:flex items-center space-x-6 text-sm font-medium ml-auto">
            {navLinks.map((link) => (
             <Link
               key={link.href}
                href={link.href}
               className="transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
              >
               {link.label}
             </Link>
           ))}
          <Button variant="ghost" asChild className="text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] hover:bg-accent/10">
            <Link href="/login">Login</Link>
          </Button>
         </nav>


        {/* Mobile Menu Button (Far Right side) */}
        <div className="flex items-center md:hidden ml-auto"> {/* Ensured ml-auto for mobile trigger button spacing from nav items */}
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
               <DialogTitle asChild>
                <VisuallyHidden>Mobile Navigation Menu</VisuallyHidden>
              </DialogTitle>
              <SheetHeader className="mb-6 text-left pl-6">
                <SheetTitle>
                  <Link href="/" className="flex items-center space-x-2 group">
                     <Image
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3cQaGq5_q3N_x0gXwll2wXyX_GZ_mZ-9d9Q&s"
                        alt="MediCare Finder Logo"
                        width={36}
                        height={36}
                        className="transition-transform group-hover:scale-110 rounded-full"
                        data-ai-hint="health logo"
                      />
                    <span className="font-bold text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))]">MediCare Finder</span>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-3 pl-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
                  >
                    {link.label}
                  </Link>
                ))}
                {/* Add Login link for mobile */}
                <Link
                  href="/login"
                  className="text-lg transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] pt-4 border-t border-gray-800 mt-4"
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
