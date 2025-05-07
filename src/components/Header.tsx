import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import type { DialogTitleProps } from '@radix-ui/react-dialog';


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
        <Link href="/" className="flex items-center group mr-auto md:mr-6">
          <span className="font-bold sm:inline-block text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
            MediCare Finder
          </span>
        </Link>

         <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
             <Link
               key={link.href}
                href={link.href}
               className="transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
              >
               {link.label}
             </Link>
           ))}
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
         </nav>


        <div className="flex items-center md:hidden"> 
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
                  <Link href="/" className="flex items-center group">
                    <span className="font-bold text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
                      MediCare Finder
                    </span>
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
                <Button asChild className="mt-6 self-start">
                  <Link href="/login">Login</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
