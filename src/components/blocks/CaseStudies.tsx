import React from 'react';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Icons } from '../../icon-map';

export const CaseStudies: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <Container>
         <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <div className="max-w-2xl">
                <span className="text-amber-500 font-bold uppercase tracking-wide">Case studies</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Check how our systems have helped others</h2>
                <p className="text-xl text-gray-600">Pretium lectus ultrices sit tempor, sit ullamcorper volutpat et et. Auctor turpis semper id sit ornare maecenas lectus sed.</p>
            </div>
            <a href="#" className="flex items-center gap-2 text-xl font-bold text-amber-500 hover:text-amber-600 shrink-0">
                Find Case Studies
                <Icon name={Icons["arrow-right"]} className="w-6 h-6" />
            </a>
         </div>
         
         <div className="grid md:grid-cols-3 gap-8 items-center">
             {/* Case Study 1 */}
             <div className="relative">
                 <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-400 rounded-full z-0"></div>
                 <div className="relative z-10 aspect-square rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-xl">
                     <img src="https://images.unsplash.com/photo-1598335624129-974d96498e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Case Study 1" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                 </div>
             </div>
             
             {/* Case Study 2 */}
              <div className="relative">
                 <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-green-400 rounded-full z-0"></div>
                 <div className="relative z-10 aspect-square rounded-full overflow-hidden shadow-xl">
                     <img src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Case Study 2" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                 </div>
             </div>
             
             {/* Case Study 3 */}
              <div className="relative">
                 <div className="absolute top-1/2 -right-12 w-40 h-40 bg-purple-400 rounded-full z-0 opacity-50 blur-xl"></div>
                 <div className="relative z-10 aspect-square rounded-tr-[5rem] rounded-bl-[5rem] overflow-hidden shadow-xl">
                     <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb7d5c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Case Study 3" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                 </div>
             </div>
         </div>
      </Container>
    </section>
  );
};
