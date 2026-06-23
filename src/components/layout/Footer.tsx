
"use client";

import Link from "next/link";
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary">
                <Heart className="fill-current" size={20} />
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-xl leading-none font-bold tracking-tight text-white">
                  MagMens
                </span>
                <span className="text-[10px] uppercase tracking-widest text-accent font-bold">
                  Foundation
                </span>
              </div>
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed max-w-xs">
              Alleviating poverty and restoring hope for underprivileged individuals and families through food security and access to quality education.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-accent transition-colors"><Facebook size={20} /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Twitter size={20} /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Linkedin size={20} /></Link>
            </div>
          </div>

          <div>
            <h3 className="font-headline text-xl mb-6 text-white">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/campaigns" className="hover:text-accent transition-colors">Current Campaigns</Link></li>
              <li><Link href="/impact" className="hover:text-accent transition-colors">Our Impact</Link></li>
              <li><Link href="/stories" className="hover:text-accent transition-colors">Impact Stories</Link></li>
              <li><Link href="/get-involved" className="hover:text-accent transition-colors">Get Involved</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-xl mb-6 text-white">Programmes</h3>
            <ul className="space-y-4">
              <li><Link href="/work/food-security" className="hover:text-accent transition-colors">Food Security & Nutrition</Link></li>
              <li><Link href="/work/education" className="hover:text-accent transition-colors">Education Access</Link></li>
              <li><Link href="/news" className="hover:text-accent transition-colors">News & Updates</Link></li>
              <li><Link href="/events" className="hover:text-accent transition-colors">Events</Link></li>
              <li><Link href="/gallery" className="hover:text-accent transition-colors">Photo Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-xl mb-6 text-white">Newsletter</h3>
            <p className="text-primary-foreground/80 mb-4 text-sm">
              Subscribe to get updates on our impact and new campaigns.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <Input 
                placeholder="Your email address" 
                className="bg-primary-foreground/10 border-white/20 text-white placeholder:text-white/40 focus:bg-primary-foreground/20"
              />
              <Button className="w-full bg-accent text-primary hover:bg-accent/90 border-none font-bold">
                Subscribe
              </Button>
              <p className="text-[10px] text-primary-foreground/60 leading-tight">
                By subscribing, you agree to our Privacy Policy and consent to receive updates.
              </p>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/60">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/safeguarding" className="hover:text-white transition-colors">Safeguarding</Link>
          </div>
          <p className="text-sm text-primary-foreground/40">
            © {currentYear} MagMens Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
