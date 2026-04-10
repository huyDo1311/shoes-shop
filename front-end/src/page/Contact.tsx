import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call since there's no backend endpoint configured locally yet
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message sent successfully! Our team will contact you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto min-h-[70vh]">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
          Get in Touch
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Have a question about an order, our products, or just want to say hi? 
          Drop us a message below and our sneaker experts will gladly help you out!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Contact Form */}
        <Card className="shadow-lg border-slate-200 dark:border-slate-800 dark:bg-black/20">
          <CardHeader>
            <CardTitle className="text-2xl">Send us a Message</CardTitle>
            <CardDescription>Fill out the form below and we will get back to you shortly.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                <Input 
                  id="subject" 
                  placeholder="Order Inquiry" 
                  required 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea 
                  id="message" 
                  placeholder="How can we help you?" 
                  className="min-h-[150px]" 
                  required 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full text-md h-12 bg-indigo-600 hover:bg-indigo-700">
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="space-y-8 lg:pl-10">
          <div>
            <h2 className="text-3xl font-bold dark:text-zinc-100 mb-6">Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Prefer to reach out directly? Feel free to call us or drop by our global headquarters. Our support operates on all major global time zones.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-sky-100 dark:bg-sky-900/30 p-3 rounded-full text-sky-600 dark:text-sky-400">
                <MapPin className="size-6" />
              </div>
              <div>
                <h4 className="text-lg font-semibold dark:text-zinc-200">Our Headquarters</h4>
                <p className="text-muted-foreground mt-1">123 Street Shoe Avenue<br />New York City, NY 10001</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full text-green-600 dark:text-green-400">
                <Phone className="size-6" />
              </div>
              <div>
                <h4 className="text-lg font-semibold dark:text-zinc-200">Phone Number</h4>
                <p className="text-muted-foreground mt-1">+1 (800) 123-4567<br />Toll-free 24/7</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full text-purple-600 dark:text-purple-400">
                <Mail className="size-6" />
              </div>
              <div>
                <h4 className="text-lg font-semibold dark:text-zinc-200">Email Address</h4>
                <p className="text-muted-foreground mt-1">support@springcommerce.com<br />inquiries@springcommerce.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-full text-orange-600 dark:text-orange-400">
                <Clock className="size-6" />
              </div>
              <div>
                <h4 className="text-lg font-semibold dark:text-zinc-200">Operating Hours</h4>
                <p className="text-muted-foreground mt-1">Monday - Friday: 9AM - 8PM (EST)<br />Saturday - Sunday: 10AM - 4PM (EST)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
