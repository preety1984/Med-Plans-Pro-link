
import Link from 'next/link';
import { Hospital } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            {/* Link points to / */}
            <Link href="/" className="flex items-center space-x-2 mb-4">
                <Hospital className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">MediCare Finder</span>
             </Link>
            <p className="text-sm text-muted-foreground">
              Your trusted partner in healthcare coverage.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
               <li><Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link></li> {/* Added Home */}
               <li><Link href="/why-choose-us" className="text-muted-foreground hover:text-foreground">Why Choose Us</Link></li>
              <li><Link href="/plans" className="text-muted-foreground hover:text-foreground">Plans</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
              {/* Removed Privacy Policy as it's not in header nav */}
            </ul>
          </div>
           <div>
            <h4 className="font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="/login" className="text-muted-foreground hover:text-foreground">Login</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">FAQ</Link></li>
               <li><Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
               <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li> {/* Added Privacy Policy here */}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>1-800-MEDICARE</li>
              <li>support@medicare-finder.com</li>
               <li>Ave Dr Ferriere Trefles Rose Hill, Mauritius</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} MediCare Finder. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
