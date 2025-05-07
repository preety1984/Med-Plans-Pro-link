
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="border-t bg-black border-gray-800 text-gray-400">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
                <Image
                    src="https://picsum.photos/seed/medicarelogo/32/32"
                    alt="MediCare Finder Logo"
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-sm" // Added rounded-sm for a softer look
                    data-ai-hint="abstract tech logo"
                  />
                <span className="font-bold text-lg text-white">MediCare Finder</span>
             </Link>
            <p className="text-sm">
              Your trusted partner in healthcare coverage.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gray-200">Quick Links</h4>
            <ul className="space-y-2 text-sm">
               <li><Link href="/" className="hover:text-white">Home</Link></li>
               <li><Link href="/why-choose-us" className="hover:text-white">Why Choose Us</Link></li>
              <li><Link href="/plans" className="hover:text-white">Plans</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold mb-3 text-gray-200">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white">About Us</Link></li>
              <li><Link href="/login" className="hover:text-white">Login</Link></li>
              <li><Link href="#" className="hover:text-white">FAQ</Link></li>
               <li><Link href="#" className="hover:text-white">Terms of Service</Link></li>
               <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gray-200">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li>1-800-MEDICARE</li>
              <li>support@medicare-finder.com</li>
               <li>Ave Dr Ferriere Trefles Rose Hill, Mauritius</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-gray-500 border-gray-800">
          © {new Date().getFullYear()} MediCare Finder. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
