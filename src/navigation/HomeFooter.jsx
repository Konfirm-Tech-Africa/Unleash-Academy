import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaXTwitter } from 'react-icons/fa6';


export default function Footer() {
  return (
    <footer className="bg-black text-white px-4 py-8 text-sm md:px-6 md:py-10"> {/* Adjusted padding and base font size */}
      <div className="max-w-7xl mx-auto">
        {/* Top: Columns */}
        {/* Default to 2 columns on mobile, then expand to 3 on sm and 6 on md */}
        <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8 sm:grid-cols-3 md:grid-cols-6 md:gap-x-6 md:mb-10">
          <div>
            <h3 className="font-semibold mb-2">Products</h3>
            <ul className="space-y-1 text-gray-300">
              <li><Link href="#">Rides</Link></li>
              <li><Link href="#">Scooters</Link></li>
              <li><Link href="#">E-Bikes</Link></li>
              <li><Link href="#">Quiqerr Drive</Link></li>
              <li><Link href="#">Quiqerr Food</Link></li>
              <li><Link href="#">Quiqerr Market</Link></li>
              <li><Link href="#">Quiqerr Business</Link></li>
              <li><Link href="#">Quiqerr Plus</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Earn</h3>
            <ul className="space-y-1 text-gray-300">
              <li><Link href="#">Quiqerr Drivers</Link></li>
              <li><Link href="#">Quiqerr Couriers</Link></li>
              <li><Link href="#">Quiqerr Food Merchants</Link></li>
              <li><Link href="#">Quiqerr Fleets</Link></li>
              <li><Link href="#">Quiqerr Franchise</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Company</h3>
            <ul className="space-y-1 text-gray-300">
              <li><Link href="#">About Quiqerr</Link></li>
              <li><Link href="#">Contact Us</Link></li>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="#">Careers</Link></li>
              <li><Link href="#">Sustainability</Link></li>
              <li><Link href="#">Blog</Link></li>
              <li><Link href="#">Press</Link></li>
              <li><Link href="#">Brand Guidelines</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Support</h3>
            <ul className="space-y-1 text-gray-300">
              <li><Link href="#">Riders</Link></li>
              <li><Link href="#">Drivers</Link></li>
              <li><Link href="#">Quiqerr Food</Link></li>
              <li><Link href="#">Couriers</Link></li>
              <li><Link href="#">Fleets</Link></li>
              <li><Link href="#">Restaurants</Link></li>
              <li><Link href="#">Quiqerr Business</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Safety</h3>
            <ul className="space-y-1 text-gray-300">
              <li><Link href="#">Rider safety</Link></li>
              <li><Link href="#">Driver safety</Link></li>
              <li><Link href="#">Scooter safety</Link></li>
              <li><Link href="#">Safety lab</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">City solutions</h3>
            <ul className="space-y-1 text-gray-300">
              <li><Link href="#">Our cities</Link></li>
              <li><Link href="#">Our airports</Link></li>
              <li><Link href="#">Our mission</Link></li>
              <li><Link href="#">Charging docks</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-6 md:my-8"></div> {/* Adjusted margin */}

        {/* Bottom section */}
        <div className="flex flex-col items-center text-center space-y-6 md:flex-row md:justify-between md:space-y-0">
          {/* Left - Country & Language */}
          <div className="flex items-center space-x-2">
            <img src="/nigeria-flag.png" alt="Nigeria Flag" className="h-4 w-auto" />
            <span>EN</span>
          </div>

          {/* Middle - Logo & Socials */}
          <div className="flex flex-wrap justify-center items-center space-x-4 mt-4 md:mt-0"> {/* Flex-wrap for small screens */}
            <img src="/quiqerr-logo.png" alt="Logo" className="h-5" />
            <FaFacebookF />
            <FaXTwitter />
            <FaInstagram />
            <FaLinkedinIn />
            <FaTiktok />
          </div>

          {/* Right - Buttons */}
          <div className="flex flex-col space-y-3 mt-4 md:flex-row md:space-x-3 md:space-y-0 md:mt-0"> {/* Stack buttons on mobile, row on md */}
            <button className="px-4 py-1.5 border border-green-500 text-green-500 rounded-md hover:bg-green-500 hover:text-black transition">Get Quiqerr</button>
            <button className="px-4 py-1.5 border border-green-500 text-green-500 rounded-md hover:bg-green-500 hover:text-black transition">Get Quiqerr Food</button>
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-8 flex flex-col items-center text-center space-y-2 text-xs text-gray-400 md:flex-row md:justify-end md:space-y-0 md:gap-4"> {/* Stack on mobile, row on md */}
          <Link href="#">Suppliers</Link>
          <Link href="#">Terms and Conditions</Link>
          <Link href="#">Privacy</Link>
          <Link href="#">Cookies</Link>
          <Link href="#">Security</Link>
          <span>© 2025 Quiqerr Technology</span>
        </div>
      </div>
    </footer>
  );
}