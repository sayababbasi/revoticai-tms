import Link from "next/link";
import Image from "next/image";
import logo from "../../../public/logo.png";

export function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-6 relative">
              <Image 
                src={logo} 
                alt="Revotic TMS Logo" 
                width={120}
                height={32}
                className="h-8 w-auto object-contain brightness-0"
                unoptimized
              />
            </Link>
            <p className="text-sm text-stone-500 font-medium max-w-xs">
              Project management, team coordination, and collaboration in one unified workspace.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6 tracking-wide">Product</h4>
            <ul className="space-y-4">
              <li><Link href="#product" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Projects</Link></li>
              <li><Link href="#teams" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Teams</Link></li>
              <li><Link href="#product" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Tasks</Link></li>
              <li><Link href="#features" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Chat</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6 tracking-wide">Company</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">About</Link></li>
              <li><Link href="#" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Contact</Link></li>
              <li><Link href="#" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6 tracking-wide">Resources</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Documentation</Link></li>
              <li><Link href="#" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Help</Link></li>
              <li><Link href="#" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Privacy</Link></li>
              <li><Link href="#" className="text-sm text-stone-500 hover:text-indigo-600 transition-colors">Terms</Link></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-stone-100 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-stone-400 font-medium">
            © {new Date().getFullYear()} Revotic TMS. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* Social placeholders */}
            <div className="h-5 w-5 bg-stone-300 hover:bg-indigo-600 transition-colors rounded-sm mask-twitter"></div>
            <div className="h-5 w-5 bg-stone-300 hover:bg-indigo-600 transition-colors rounded-sm mask-linkedin"></div>
            <div className="h-5 w-5 bg-stone-300 hover:bg-indigo-600 transition-colors rounded-sm mask-github"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
