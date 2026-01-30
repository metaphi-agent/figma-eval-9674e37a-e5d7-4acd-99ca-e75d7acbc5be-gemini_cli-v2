import React from 'react';
import { Container } from '../ui/Container';

export const PickTheSun: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background blobs for the section */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>

      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-500 font-bold uppercase tracking-wide">No more waste</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Pick the Sun</h2>
          <p className="text-xl text-gray-600">
            Et pulvinar nec interdum integer id urna molestie porta nullam. A, donec ornare sed turpis pulvinar purus maecenas quam a. Erat porttitor pharetra sed in mauris elementum sollicitudin.
          </p>
        </div>
        
        <div className="relative max-w-5xl mx-auto">
             {/* Decorative circles behind the image */}
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-200 rounded-full"></div>
             <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-amber-200 rounded-full"></div>
             
             <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
                <img src="./assets/images/156-13552.png" alt="Dashboard" className="w-full h-auto" />
             </div>
        </div>
      </Container>
    </section>
  );
};
