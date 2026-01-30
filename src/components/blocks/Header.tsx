import React, { useState } from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon'; // Ensure Icon is implemented
import { Icons } from '../../icon-map';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="py-6 bg-white sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">Soller</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-base font-medium text-gray-900 hover:text-amber-600">Products</a>
            <a href="#" className="text-base font-medium text-gray-900 hover:text-amber-600">Solutions</a>
            <a href="#" className="text-base font-medium text-gray-900 hover:text-amber-600">Services</a>
            <a href="#" className="text-base font-medium text-gray-900 hover:text-amber-600">Configure</a>
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-purple-900 font-medium">
               <Icon name={Icons.headset} className="w-5 h-5" />
               <span>555 818 282</span>
            </div>
            <Button variant="primary" icon={<Icon name={Icons["arrow-right"]} className="w-4 h-4"/>}>
              Request a Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
             <Icon name={Icons["menu-jam"] || Icons.menu} className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4 pb-4 border-t pt-4">
            <a href="#" className="text-base font-medium text-gray-900 hover:text-amber-600">Products</a>
            <a href="#" className="text-base font-medium text-gray-900 hover:text-amber-600">Solutions</a>
            <a href="#" className="text-base font-medium text-gray-900 hover:text-amber-600">Services</a>
            <a href="#" className="text-base font-medium text-gray-900 hover:text-amber-600">Configure</a>
            <div className="flex flex-col gap-4 mt-2">
               <div className="flex items-center gap-2 text-purple-900 font-medium">
                 <Icon name={Icons.headset} className="w-5 h-5" />
                 <span>555 818 282</span>
               </div>
               <Button variant="primary" className="w-full justify-center">Request a Quote</Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
};
