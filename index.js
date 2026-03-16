import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, BarChart3, Target, TrendingUp, CheckCircle } from "lucide-react";

export default function AgencyWebsite(){
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-5 max-w-7xl mx-auto">
        <h1 className="text-xl font-bold">Performance Ads Agency</h1>
        <div className="hidden md:flex gap-6 text-sm">
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#results">Results</a>
          <a href="#contact">Contact</a>
        </div>
        <Button className="rounded-2xl">Free Ads Audit</Button>
      </nav>

      {/* Hero Section */}
      <section className="py-24 px-6 text-center bg-gradient-to-b from-gray-50 to-white">
        <motion.h1
          initial={{opacity:0,y:20}}
          animate={{opacity:1,y:0}}
          className="text-5xl font-bold mb-6 max-w-4xl mx-auto"
        >
          Scale Your Business With Data Driven Google Ads
        </motion.h1>

        <p className="max-w-2xl mx-auto text-lg mb-8 text-gray-600">
          We help service businesses generate predictable leads and sales using high performing Google Ads strategies.
        </p>

        <div className="flex justify-center gap-4">
          <Button className="rounded-2xl px-6 py-3 text-lg">Get Free Google Ads Audit</Button>
          <Button variant="outline" className="rounded-2xl px-6 py-3 text-lg">Book Strategy Call</Button>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          Trusted by growing businesses across USA & Canada
        </p>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-14">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">

          <Card className="rounded-2xl shadow-lg hover:shadow-xl transition">
            <CardContent className="p-8">
              <BarChart3 className="mb-4" />
              <h3 className="text-xl font-semibold mb-3">Google Ads Management</h3>
              <p className="text-gray-600">
                Complete campaign setup, keyword research, optimization and scaling to maximize ROI.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg hover:shadow-xl transition">
            <CardContent className="p-8">
              <Target className="mb-4" />
              <h3 className="text-xl font-semibold mb-3">PPC Account Audit</h3>
              <p className="text-gray-600">
                A detailed review of your Google Ads account highlighting wasted spend and growth opportunities.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg hover:shadow-xl transition">
            <CardContent className="p-8">
              <TrendingUp className="mb-4" />
              <h3 className="text-xl font-semibold mb-3">Lead Generation Funnels</h3>
              <p className="text-gray-600">
                Conversion optimized landing pages and funnels designed to turn clicks into leads.
              </p>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 bg-gray-50 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-12">Our Proven Process</h2>

          <div className="grid md:grid-cols-3 gap-10 text-left">

            <div>
              <h3 className="font-semibold text-lg mb-3">1. Free Ads Audit</h3>
              <p className="text-gray-600">
                We analyze your existing campaigns and identify opportunities to improve performance.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">2. Strategy & Setup</h3>
              <p className="text-gray-600">
                Our team builds a high converting Google Ads structure with the right keywords and targeting.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">3. Optimization & Scaling</h3>
              <p className="text-gray-600">
                Continuous optimization and scaling to maximize leads while lowering cost per acquisition.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-14">Results Our Clients See</h2>

        <div className="grid md:grid-cols-3 gap-8">

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-8">
              <CheckCircle className="mb-4" />
              <p className="text-gray-700">Lower Cost Per Lead</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-8">
              <CheckCircle className="mb-4" />
              <p className="text-gray-700">More Qualified Leads</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-8">
              <CheckCircle className="mb-4" />
              <p className="text-gray-700">Higher Return On Ad Spend</p>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Lead Form */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-10">Get Your Free Google Ads Audit</h2>

          <form className="space-y-4">
            <input className="w-full border p-3 rounded-xl" placeholder="Full Name" />
            <input className="w-full border p-3 rounded-xl" placeholder="Business Email" />
            <input className="w-full border p-3 rounded-xl" placeholder="Website URL" />
            <input className="w-full border p-3 rounded-xl" placeholder="Monthly Ad Spend" />

            <Button className="w-full rounded-2xl text-lg">Request Free Audit</Button>
          </form>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14 text-center">
        <h3 className="text-xl font-semibold mb-6">Contact Our Team</h3>

        <div className="flex justify-center gap-8">
          <div className="flex items-center gap-2"><Phone size={18}/> Call</div>
          <div className="flex items-center gap-2"><Mail size={18}/> Email</div>
          <div className="flex items-center gap-2"><MessageCircle size={18}/> WhatsApp</div>
        </div>
      </section>

      <footer className="text-center py-8 text-sm text-gray-500 border-t">
        © 2026 Performance Ads Agency. All rights reserved.
      </footer>

    </div>
  );
}
