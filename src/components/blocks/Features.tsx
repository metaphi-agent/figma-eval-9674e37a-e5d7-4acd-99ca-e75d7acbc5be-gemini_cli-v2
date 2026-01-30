import React from 'react';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Icons } from '../../icon-map';

const services = [
  { icon: Icons.truck, title: "Et mauris", desc: "Posuere quis sed mauris non curabitur pretium elementum eget. Feugiat sed maecenas eu accumsan tristique." },
  { icon: Icons.trophy, title: "Eget sit", desc: "Sit bibendum donec dolor fames neque vulputate non sit aliquam. Consequat turpis natoque leo, massa." },
  { icon: Icons.trekking, title: "Imperdiet pellentesque", desc: "Platea arcu dapibus non magna cursus lectus id sollicitudin. Enim viverra parturient tristique nulla." },
  { icon: Icons["piggy-bank"], title: "Non libero", desc: "Congue mauris sem vel, urna viverra. Urna, nibh leo suscipit purus ut sed eros, consectetur viverra." },
];

const features = [
  { icon: Icons["perspective-view"], title: "Erat sit", desc: "Id quis lectus pharetra, ultricies integer montes, amet, gravida consectetur. Nunc convallis fringilla nisl magna sagittis." },
  { icon: Icons["thumbs-up"], title: "Ullamcorper arcu", desc: "Ipsum at id hendrerit amet faucibus commodo quam nullam. Lectus auctor habitant duis dictum." },
  { icon: Icons.thunderstorm, title: "Et pellentesque", desc: "Mi vitae, massa eu molestie massa euismod volutpat condimentum. Blandit molestie ullamcorper hendrerit purus lorem vulputate." },
  { icon: Icons.tower, title: "Amet egestas", desc: "Elementum, libero, lacus, vel ullamcorper at velit id. Malesuada velit et, ullamcorper malesuada amet, felis." },
];

export const Features: React.FC = () => {
  return (
    <>
      {/* Services Section */}
      <section className="py-24 overflow-hidden">
        <Container>
          <div className="mb-16 max-w-3xl mx-auto text-center lg:text-left lg:mx-0">
            <span className="text-amber-500 font-bold uppercase tracking-wide">Services</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Personalized services</h2>
            <p className="text-xl text-gray-600">Pretium lectus ultrices sit tempor, sit ullamcorper volutpat et et. Auctor turpis semper id sit ornare maecenas lectus sed.</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div className="relative order-last lg:order-first">
                 {/* App Placeholder */}
                 <div className="relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-amber-100 rounded-full blur-3xl opacity-50 -z-10"></div>
                    <img src="./assets/images/132-11838.png" alt="App Screen" className="w-full max-w-sm mx-auto drop-shadow-2xl" />
                 </div>
             </div>

             <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
                {services.map((item, i) => (
                  <div key={i} className="flex flex-col gap-4">
                    <Icon name={item.icon} className="w-12 h-12 text-amber-500" />
                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
             </div>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <Container>
           <div className="mb-16 max-w-3xl mx-auto text-center lg:text-left lg:mx-0">
            <span className="text-amber-500 font-bold uppercase tracking-wide">System features</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Powerful features</h2>
            <p className="text-xl text-gray-600">Pretium lectus ultrices sit tempor, sit ullamcorper volutpat et et. Auctor turpis semper id sit ornare maecenas lectus sed.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12 order-last lg:order-first">
                {features.map((item, i) => (
                  <div key={i} className="flex flex-col gap-4">
                    <Icon name={item.icon} className="w-12 h-12 text-purple-600" />
                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
             </div>
             <div className="relative">
                 {/* App Placeholder */}
                 <div className="relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-purple-100 rounded-full blur-3xl opacity-50 -z-10"></div>
                    <img src="./assets/images/132-11950.png" alt="App Screen" className="w-full max-w-sm mx-auto drop-shadow-2xl" />
                 </div>
             </div>
          </div>
        </Container>
      </section>
    </>
  );
};
