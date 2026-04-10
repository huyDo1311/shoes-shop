import { Separator } from "@/components/ui/separator";
import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <section className="py-16 px-4 max-w-6xl mx-auto min-h-[70vh]">
      <div className="flex flex-col gap-y-12">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-6">
            About Spring Commerce
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Welcome to Spring Commerce—your ultimate destination for premium footwear. 
            We believe that every journey begins with the right pair of shoes, and we 
            are dedicated to bringing you the best in comfort, style, and performance.
          </p>
        </div>

        <Separator className="dark:bg-slate-800" />

        {/* Our Story & Mission Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold dark:text-zinc-100">Our Story</h2>
            <p className="text-muted-foreground leading-loose text-lg">
              Born from a passion for sneaker culture and everyday lifestyle, Spring Commerce 
              was founded to solve a simple problem: finding genuine, high-quality shoes shouldn't be hard. 
              Over the years, we've partnered directly with top-tier brands like Nike, Adidas, Puma, and Jordan 
              to guarantee 100% authenticity for every sneaker head out there.
            </p>
            <h2 className="text-3xl font-bold dark:text-zinc-100 pt-4">Our Mission</h2>
            <p className="text-muted-foreground leading-loose text-lg">
              To empower athletes, creators, and everyday people by offering premium footwear that inspires 
              confidence and elevates performance at an accessible price.
            </p>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Shoe rack displaying sneakers"
                className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-black p-6 shadow-xl rounded-xl border border-slate-100 dark:border-slate-800">
              <p className="text-4xl font-bold text-indigo-600">10k+</p>
              <p className="font-medium text-slate-500">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="pt-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold mb-3 dark:text-zinc-200">Authenticity First</h3>
              <p className="text-muted-foreground">Every pair of shoes is meticulously authenticated by our team. No exceptions.</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold mb-3 dark:text-zinc-200">Global Shipping</h3>
              <p className="text-muted-foreground">We deliver premium footwear securely and swiftly across the entire globe.</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold mb-3 dark:text-zinc-200">Customer Support</h3>
              <p className="text-muted-foreground">Our sneaker experts are available 24/7 to solve your inquiries immediately.</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <Link to="/product" className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full text-lg font-medium transition-colors">
            Shop Our Collection
            <MoveRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
