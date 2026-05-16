import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, Globe, Share2, Camera, MessageCircle } from "lucide-react";



export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-brand-secondary rounded-xl flex items-center justify-center text-brand-primary shadow-lg">
                <GraduationCap size={24} />
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-white">
                JG UNIVERSITY
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Empowering students with knowledge and skills that help them learn and become eminent practitioners in their chosen fields.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-secondary hover:text-brand-primary transition-all">
                <Globe size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-secondary hover:text-brand-primary transition-all">
                <MessageCircle size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-secondary hover:text-brand-primary transition-all">
                <Camera size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-secondary hover:text-brand-primary transition-all">
                <Share2 size={18} />
              </Link>
            </div>


          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li><Link href="#programs" className="hover:text-brand-secondary transition-colors">Academic Programs</Link></li>
              <li><Link href="#about" className="hover:text-brand-secondary transition-colors">University Legacy</Link></li>
              <li><Link href="#campus" className="hover:text-brand-secondary transition-colors">Campus Facilities</Link></li>
              <li><Link href="#apply" className="hover:text-brand-secondary transition-colors">Admissions 2024</Link></li>
              <li><Link href="#" className="hover:text-brand-secondary transition-colors">Faculty Directory</Link></li>
            </ul>
          </div>

          {/* Schools */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Our Schools</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li><Link href="#" className="hover:text-brand-secondary transition-colors">School of Management</Link></li>
              <li><Link href="#" className="hover:text-brand-secondary transition-colors">School of Computing</Link></li>
              <li><Link href="#" className="hover:text-brand-secondary transition-colors">School of Engineering</Link></li>
              <li><Link href="#" className="hover:text-brand-secondary transition-colors">School of Science</Link></li>
              <li><Link href="#" className="hover:text-brand-secondary transition-colors">School of Law</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Contact Us</h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin size={20} className="text-brand-secondary shrink-0" />
              <span>JG Campus of Excellence, Off. S.G. Highway, Ahmedabad - 382481</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone size={20} className="text-brand-secondary shrink-0" />
              <span>+91 90999 00000</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={20} className="text-brand-secondary shrink-0" />
              <span>info@jguni.in</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 JG University. All Rights Reserved. Sponsored by ASIA Charitable Trust.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
