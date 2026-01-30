import React from 'react';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Icons } from '../../icon-map';
import { Button } from '../ui/Button';

const testimonials = [
  { 
    quote: "Purus maecenas quis elit eu, aliquet. Tellus porttitor ut sollicitudin sit non fringilla. Quam nunc volutpat senectus neque eget amet pharetra, euismod. Tempus, nunc, molestie imperdiet curabitur commodo euismod.", 
    name: "Jane Cooper", role: "10KWh", avatar: "https://i.pravatar.cc/150?u=jane", icon: Icons.thunderstorm 
  },
  { 
    quote: "Vehicula sit sit pharetra bibendum ut risus accumsan. Purus, in metus, enim, ipsum morbi euismod pellentesque. Mattis pharetra accumsan eget est mi enim, id. Sit quam tortor eu tellus non, in euismod integer.", 
    name: "Ralph Edwards", role: "32KWh", avatar: "https://i.pravatar.cc/150?u=ralph", icon: Icons["three-stars"]
  },
  { 
    quote: "Viverra lacus suspendisse elit, adipiscing orci, non turpis etiam sapien. Viverra blandit sem neque pretium. Duis enim semper fermentum consequat aenean libero. Blandit porta leo condimentum dolor, nisi, aliquet ante laoreet.", 
    name: "Courtney Henry", role: "6KWh", avatar: "https://i.pravatar.cc/150?u=courtney", icon: Icons.tower 
  },
  { 
    quote: "Hendrerit augue ut nec, senectus quis integer netus. Suspendisse rhoncus magnis habitant adipiscing Egestas amet habitasse tellus ornare. Hendrerit augue ut nec, senectus. Mauris egestas amet habitasse tellus ornare.", 
    name: "Cameron Williamson", role: "12KWh", avatar: "https://i.pravatar.cc/150?u=cameron", icon: Icons.timer 
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-purple-900 text-white relative overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-3xl">
                <span className="text-amber-400 font-bold uppercase tracking-wide">Join other Sun harvesters</span>
                <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">Make something awesome</h2>
                <p className="text-xl text-purple-100">Dui euismod iaculis libero, aliquet vitae et elementum porttitor. Eleifend mi tristique condimentum congue fusce nunc, donec magnis commodo.</p>
            </div>
            <Button variant="primary" size="lg" className="shrink-0" icon={<Icon name={Icons["arrow-right"]} className="w-5 h-5"/>}>
                Request a Quote
            </Button>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {testimonials.map((item, i) => (
                <div key={i} className="bg-white text-gray-900 p-8 rounded-xl shadow-lg flex flex-col gap-6">
                    <Icon name={item.icon} className="w-12 h-12 text-amber-500" />
                    <p className="text-gray-600 flex-grow leading-relaxed text-sm">{item.quote}</p>
                    <div className="flex items-center gap-4 mt-auto">
                        <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full object-cover" />
                        <div>
                            <p className="font-bold">{item.name}</p>
                            <p className="text-sm text-gray-500">{item.role}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="flex gap-4 mt-12 overflow-x-auto pb-4 hide-scrollbar">
            <button className="w-12 h-12 rounded-full border-2 border-amber-400 flex items-center justify-center text-amber-400 hover:bg-amber-400 hover:text-purple-900 transition-colors shrink-0">
                <Icon name={Icons["arrow-left-jam"] || Icons["arrow-left"]} className="w-6 h-6" />
            </button>
            <button className="w-12 h-12 rounded-full border-2 border-amber-400 flex items-center justify-center text-amber-400 hover:bg-amber-400 hover:text-purple-900 transition-colors shrink-0">
                 <Icon name={Icons["arrow-right"]} className="w-6 h-6" />
            </button>
        </div>
      </Container>
    </section>
  );
};
