import React, { useState, useEffect, useRef } from 'react';
import { LayoutDashboard, BrainCircuit, HeartPulse, Truck, BarChart3 } from 'lucide-react';

const navItems = [
  { id: 'dashboard-overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'ai-recommendations', label: 'AI', icon: <BrainCircuit className="w-5 h-5" /> },
  { id: 'inventory-health', label: 'Health', icon: <HeartPulse className="w-5 h-5" /> },
  { id: 'supplier-performance', label: 'Suppliers', icon: <Truck className="w-5 h-5" /> },
  { id: 'detailed-analysis', label: 'Analysis', icon: <BarChart3 className="w-5 h-5" /> },
];

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('dashboard-overview');
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );

    const sections = navItems.map(({ id }) => document.getElementById(id)).filter(Boolean);
    sections.forEach((section) => observer.current?.observe(section!));

    return () => observer.current?.disconnect();
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView();
  };

  return (
    <nav className="sticky top-16 bg-gray-800/80 backdrop-blur-sm z-10 border-b border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-4 h-14 overflow-x-auto">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 whitespace-nowrap ${
                  activeSection === item.id
                    ? 'bg-cyan-500 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;