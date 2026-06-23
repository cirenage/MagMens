'use client';

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Utensils, Heart, ShieldCheck, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-main");
  const foodImage = PlaceHolderImages.find(img => img.id === "food-security");
  const eduImage = PlaceHolderImages.find(img => img.id === "education-support");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Announcement Bar */}
        <div className="bg-accent py-2 text-center text-primary-foreground text-sm font-semibold">
          Current Appeal: Support our Back-to-School Campaign for 2024. <Link href="/campaigns" className="underline ml-1">Donate Now</Link>
        </div>

        {/* Hero Section */}
        <section className="relative h-[85vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={heroImage?.imageUrl || "https://picsum.photos/seed/magmens-hero/1920/1080"}
              alt="Hero image"
              fill
              className="object-cover brightness-[0.45]"
              priority
              data-ai-hint="education children"
            />
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl space-y-6">
              <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent border border-accent/30 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                Nourishing Bodies. Educating Minds. Restoring Hope.
              </span>
              <h1 className="text-5xl md:text-7xl font-headline text-white leading-[1.1]">
                Every child deserves <span className="text-accent">nourishment</span> and a <span className="text-accent">future</span>.
              </h1>
              <p className="text-xl text-white/90 leading-relaxed font-light max-w-2xl">
                MagMens Foundation supports vulnerable families with essential food and helps underprivileged children access the education they need to break the cycle of poverty.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/donate">
                  <Button size="lg" className="h-14 px-8 text-lg font-bold rounded-full bg-accent text-primary hover:bg-accent/90">
                    Support Our Mission
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-bold rounded-full border-white text-white hover:bg-white/10">
                    Explore Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Summary */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                <div className="inline-block p-4 bg-secondary/10 rounded-2xl text-secondary">
                  <Heart className="fill-current" />
                </div>
                <h2 className="text-4xl md:text-5xl font-headline leading-tight">
                  Restoring hope, one plate and one classroom at a time.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  MagMens Foundation works to address immediate hunger and unequal access to education. We believe that by providing essential nourishment and opening classroom doors, we empower the vulnerable to build a brighter, more independent future.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div>
                    <h3 className="text-4xl font-headline text-primary mb-1">100%</h3>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Accountability</p>
                  </div>
                  <div>
                    <h3 className="text-4xl font-headline text-primary mb-1">Direct</h3>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Impact Focus</p>
                  </div>
                </div>
                <div className="pt-6">
                  <Link href="/about">
                    <Button variant="link" className="p-0 text-secondary font-bold text-lg group">
                      Learn more about who we are <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <Image
                  src={foodImage?.imageUrl || "https://picsum.photos/seed/magmens-food/800/600"}
                  alt="Food distribution"
                  fill
                  className="object-cover"
                  data-ai-hint="food charity"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Programme Areas */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-headline">Our Core Focus Areas</h2>
              <p className="text-lg text-muted-foreground">
                We concentrate our efforts on two fundamental pillars that we believe are the cornerstones of a dignified and hopeful life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Focus Area 1 */}
              <Card className="overflow-hidden rounded-[2rem] border-none shadow-xl hover:shadow-2xl transition-all group">
                <div className="relative h-72">
                  <Image
                    src={foodImage?.imageUrl || "https://picsum.photos/seed/magmens-food/800/600"}
                    alt="Food Security"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-8">
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl">
                      <Utensils className="text-white" size={32} />
                    </div>
                  </div>
                </div>
                <CardContent className="p-10 space-y-6">
                  <h3 className="text-3xl font-headline">Food Security & Nutrition</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    We provide essential food items and nutritional assistance to vulnerable families facing hunger. Our interventions protect health, preserve dignity, and restore hope.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-primary font-medium">
                      <ShieldCheck className="mt-1 flex-shrink-0" size={18} />
                      <span>Eradicating immediate hunger</span>
                    </li>
                    <li className="flex items-start gap-3 text-primary font-medium">
                      <ShieldCheck className="mt-1 flex-shrink-0" size={18} />
                      <span>Protecting physical well-being</span>
                    </li>
                  </ul>
                  <div className="pt-4">
                    <Link href="/work/food-security">
                      <Button variant="secondary" className="w-full h-12 rounded-xl text-lg font-bold">Explore Program</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Focus Area 2 */}
              <Card className="overflow-hidden rounded-[2rem] border-none shadow-xl hover:shadow-2xl transition-all group">
                <div className="relative h-72">
                  <Image
                    src={eduImage?.imageUrl || "https://picsum.photos/seed/magmens-edu/800/600"}
                    alt="Education Access"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent flex items-end p-8">
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl">
                      <BookOpen className="text-white" size={32} />
                    </div>
                  </div>
                </div>
                <CardContent className="p-10 space-y-6">
                  <h3 className="text-3xl font-headline">Education Access & Support</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    We help underprivileged children enter and remain in school by supporting fees, uniforms, and learning materials. Knowledge is the key to breaking generational poverty.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-secondary font-medium">
                      <ShieldCheck className="mt-1 flex-shrink-0" size={18} />
                      <span>School enrollment & fee support</span>
                    </li>
                    <li className="flex items-start gap-3 text-secondary font-medium">
                      <ShieldCheck className="mt-1 flex-shrink-0" size={18} />
                      <span>Learning materials and uniforms</span>
                    </li>
                  </ul>
                  <div className="pt-4">
                    <Link href="/work/education">
                      <Button variant="secondary" className="w-full h-12 rounded-xl text-lg font-bold">Explore Program</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Vision Statement (High Impact) */}
        <section className="relative py-32 bg-primary overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <h2 className="font-headline text-white text-3xl md:text-5xl leading-tight max-w-5xl mx-auto italic">
              "To build a society where no one goes hungry and every child has the opportunity to learn, ensuring that the less privileged are nourished in body and mind to achieve their full potential."
            </h2>
          </div>
          <div className="absolute top-0 right-0 p-20 opacity-10">
            <Heart size={400} className="text-white" />
          </div>
        </section>

        {/* Ways to Get Involved */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl space-y-4">
                <h2 className="text-4xl md:text-5xl font-headline leading-tight">Your involvement makes the difference.</h2>
                <p className="text-lg text-muted-foreground">Every donation, every volunteer hour, and every partnership helps us reach one more family in need.</p>
              </div>
              <Link href="/get-involved">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 rounded-full px-8 h-12 font-bold">All Ways to Support</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Donate", desc: "Support with a financial contribution", icon: Heart, link: "/donate", color: "bg-red-50 text-red-600" },
                { title: "Volunteer", desc: "Give your time and skills", icon: Users, link: "/volunteer", color: "bg-blue-50 text-blue-600" },
                { title: "Partner", desc: "Collaborate as an organization", icon: Globe, link: "/partners", color: "bg-green-50 text-green-600" },
                { title: "Fundraise", desc: "Start a campaign for us", icon: Heart, link: "/fundraise", color: "bg-purple-50 text-purple-600" },
              ].map((item, i) => (
                <Link key={i} href={item.link}>
                  <Card className="h-full border-none bg-muted/20 hover:bg-muted/40 transition-colors p-8 rounded-3xl space-y-4 group">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", item.color)}>
                      <item.icon size={28} />
                    </div>
                    <h3 className="text-2xl font-headline">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                    <div className="pt-2 text-primary font-bold flex items-center">
                      Join us <ArrowRight className="ml-2" size={16} />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Callout */}
        <section className="py-24 bg-muted">
          <div className="container mx-auto px-4 md:px-6">
            <div className="bg-primary rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center md:text-left">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-4xl md:text-5xl font-headline text-white">Join our movement for change.</h2>
                  <p className="text-xl text-white/80 max-w-xl">
                    Get monthly updates on our impact, success stories, and upcoming events delivered to your inbox.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem]">
                  <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                    <input 
                      type="email" 
                      placeholder="Your email address" 
                      className="flex-grow h-14 rounded-full px-6 bg-white border-none focus:ring-2 focus:ring-accent outline-none text-primary"
                    />
                    <Button size="lg" className="h-14 px-8 rounded-full bg-accent text-primary hover:bg-accent/90 font-bold">
                      Subscribe
                    </Button>
                  </form>
                  <p className="mt-4 text-xs text-white/60 text-center sm:text-left">
                    We value your privacy. Unsubscribe at any time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
