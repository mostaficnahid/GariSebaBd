import { Link } from "wouter";
import { useTheme } from "@/contexts/vehicle-context";
import { CarIcon, LocationIcon, PhoneIcon, EmailIcon } from "@/lib/icons";

export default function SiteFooter() {
  const { isMobile } = useTheme();
  
  // Skip rendering footer on mobile due to the bottom navigation
  if (isMobile) {
    return null;
  }
  
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="h-8 w-8 bg-primary dark:bg-blue-700 rounded-full flex items-center justify-center">
                <CarIcon className="h-5 w-5 text-white" />
              </span>
              <h2 className="text-lg font-bold text-primary dark:text-blue-400">GariSeba</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm">The complete vehicle management solution for Bangladesh.</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3 text-gray-800 dark:text-gray-200">Features</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/vehicle-info"><div className="hover:text-primary dark:hover:text-blue-400 cursor-pointer">Vehicle Information</div></Link></li>
              <li><Link href="/traffic-fines"><div className="hover:text-primary dark:hover:text-blue-400 cursor-pointer">Traffic Fine Payment</div></Link></li>
              <li><Link href="/insurance"><div className="hover:text-primary dark:hover:text-blue-400 cursor-pointer">Vehicle Insurance</div></Link></li>
              <li><Link href="/marketplace"><div className="hover:text-primary dark:hover:text-blue-400 cursor-pointer">Buy & Sell Cars</div></Link></li>
              <li><Link href="/service-history"><div className="hover:text-primary dark:hover:text-blue-400 cursor-pointer">Service History</div></Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3 text-gray-800 dark:text-gray-200">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><a href="#" className="hover:text-primary dark:hover:text-blue-400">About Us</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-blue-400">Contact</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-blue-400">Careers</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-blue-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary dark:hover:text-blue-400">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3 text-gray-800 dark:text-gray-200">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start">
                <LocationIcon className="h-5 w-5 mr-2 text-primary dark:text-blue-400 shrink-0" />
                <span>123 Gulshan Avenue, Dhaka 1212, Bangladesh</span>
              </li>
              <li className="flex items-center">
                <PhoneIcon className="h-5 w-5 mr-2 text-primary dark:text-blue-400" />
                <span>+880 18XX-XXXXXX</span>
              </li>
              <li className="flex items-center">
                <EmailIcon className="h-5 w-5 mr-2 text-primary dark:text-blue-400" />
                <span>support@gariseba.com.bd</span>
              </li>
            </ul>
            
            <div className="mt-4">
              <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">Language</h3>
              <div className="flex space-x-3">
                <a href="#" className="text-sm text-primary dark:text-blue-400 font-medium">English</a>
                <a href="#" className="text-sm text-gray-600 dark:text-gray-300">বাংলা</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-300">
          <p>© {new Date().getFullYear()} GariSeba. All rights reserved.</p>
          <div className="flex space-x-4 mt-3 md:mt-0">
            <a href="#" className="hover:text-primary dark:hover:text-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="hover:text-primary dark:hover:text-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="hover:text-primary dark:hover:text-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
