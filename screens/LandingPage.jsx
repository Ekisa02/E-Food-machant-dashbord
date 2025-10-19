import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, BarChart, Zap } from 'lucide-react';

const FeatureCard = ({ icon, title, description, delay }) => (
  <div className="bg-white p-6 rounded-lg shadow-md text-center animate-fade-in-up transition-transform duration-300 hover:-translate-y-2" style={{ animationDelay: delay }}>
    <div className="flex justify-center items-center mb-4 text-primary bg-primary/10 rounded-full h-16 w-16 mx-auto">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2 text-on-surface">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">E-Food</h1>
          <div>
            <Link to="/login" className="text-gray-600 hover:text-primary font-semibold mr-6">Login</Link>
            <Link to="/register" className="bg-primary text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-opacity-90 transition-all">
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative text-center py-20 px-6 bg-amber-50 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/fresh-snow.png')"}}></div>
        <img src="https://i.imgur.com/gKm2N0x.png" alt="Floating food illustrations" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-auto max-w-6xl opacity-20 animate-pulse" />
        <div className="relative z-10">
          <h2 className="text-5xl font-extrabold text-on-surface mb-4 animate-fade-in-up animate-pulse-subtle">
            Powering Your Culinary Dreams
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            The ultimate dashboard to manage your orders, craft menus with AI, and serve happiness, one dish at a time.
          </p>
          <Link to="/register" className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-opacity-90 transition-transform transform hover:scale-105 inline-block animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Become a Partner
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-on-background mb-12">Why Partners Love E-Food</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Utensils size={32} />}
              title="Effortless Menu Management"
              description="Easily update items, prices, and availability. Use our AI to generate compelling descriptions and images in seconds."
              delay="0.1s"
            />
            <FeatureCard
              icon={<Zap size={32} />}
              title="Streamlined Order Flow"
              description="A clear and simple interface to track orders from acceptance to delivery, ensuring happy customers."
              delay="0.2s"
            />
            <FeatureCard
              icon={<BarChart size={32} />}
              title="Actionable Analytics"
              description="Understand your performance with easy-to-read charts on revenue, top-selling items, and daily trends."
              delay="0.3s"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-on-secondary py-8">
        <div className="container mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} E-Food. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
