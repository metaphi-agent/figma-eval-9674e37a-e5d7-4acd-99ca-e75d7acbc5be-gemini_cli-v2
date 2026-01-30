import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Icons } from '../../icon-map';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-12 pb-24 overflow-hidden">
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Get the Sun to<br />Power Your Home
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              Viverra viverra nibh enim et aliquam, enim. Tempor, sit mus viverra orci dui consequat turpis scelerisque faucibus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
               <Button variant="primary" size="lg" icon={<Icon name={Icons["arrow-right"]} className="w-5 h-5"/>}>
                  Request a Quote
               </Button>
            </div>
            
            <div className="flex flex-col gap-4">
               <p className="text-sm text-gray-600 max-w-sm italic">
                 “Viverra viverra nibh enim et aliquam, enim. Tempor, sit mus viverra orci dui consequat turpis scelerisque faucibus.”
               </p>
               <div className="flex items-center gap-4 mt-2">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    <img src="https://i.pravatar.cc/150?u=rwanda" alt="Rwanda Melflor" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Rwanda Melflor</p>
                    <p className="text-xs text-gray-500">zerowaste.com</p>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="relative">
             {/* Abstract Shapes (Blobs) */}
             <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500 rounded-full z-20"></div>
             <div className="absolute top-1/2 -right-24 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000"></div>
             
             {/* Hero Image Masked */}
             <div className="relative z-10">
                 {/* This matches the weird organic shape in the design - simplified as a blobby mask or just use the image if it was exported with mask */}
                 {/* Using a simple shaped mask for now */}
                <div className="relative w-full aspect-[4/3] rounded-[4rem] rounded-br-[10rem] overflow-hidden shadow-2xl border-4 border-white">
                    <img 
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Solar installation" 
                    className="w-full h-full object-cover"
                    />
                </div>
             </div>
          </div>
        </div>
      </Container>
      
      {/* Background shape */}
      <div className="absolute top-0 right-0 w-[40%] h-[80%] bg-blue-400/20 rounded-bl-[10rem] -z-10 translate-x-20 -translate-y-20"></div>
    </section>
  );
};
