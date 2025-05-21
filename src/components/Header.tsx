
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';


const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/health-renewal', label: 'Renew' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-black border-gray-800">
      <div className="container mx-auto px-4 flex h-14 items-center">
        <Link href="/" className="flex items-center group mr-auto">
          <Image
            src="https://placehold.co/120x30.png?text=MediCare+Finder"
            alt="MediCare Finder Logo"
            width={120}
            height={30}
            className="mr-2"
            data-ai-hint="company logo"
            priority
          />
          <VisuallyHidden>
            <span className="font-bold sm:inline-block text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
              MediCare Finder
            </span>
          </VisuallyHidden>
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
          <Button asChild className="ml-6 bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md">
            <Link href="/login">Login</Link>
          </Button>
         </nav>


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
                  <VisuallyHidden>Mobile Navigation Menu</VisuallyHidden>
                   <Link href="/" className="flex items-center group">
                      <Image
                         src="https://placehold.co/120x30.png?text=MediCare+Finder"
                         alt="MediCare Finder Logo"
                         width={100}
                         height={25}
                         className="mr-2"
                         data-ai-hint="company logo"
                       />
                     <VisuallyHidden>
                         <span className="font-bold text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
                         MediCare Finder
                         </span>
                     </VisuallyHidden>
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
                <Button asChild className="mt-6 self-start bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md">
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
