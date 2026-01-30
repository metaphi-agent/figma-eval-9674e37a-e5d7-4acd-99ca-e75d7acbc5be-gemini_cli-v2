import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Icons } from '../../icon-map';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white">
      {/* CTA Section */}
      <div className="bg-purple-900 text-white relative overflow-hidden pt-24 pb-32 lg:pb-64">
          <Container className="relative z-10">
              <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                  <div className="max-w-3xl">
                      <span className="text-amber-400 font-bold uppercase tracking-wide">Get the Sun to power your home</span>
                      <h2 className="text-4xl md:text-6xl font-bold mt-4 leading-tight">All the power that you need for your house is now available</h2>
                  </div>
                  <div className="shrink-0 flex flex-col items-center gap-4 pt-4">
                      <Button variant="primary" size="xl" className="rounded-full px-12" icon={<Icon name={Icons["arrow-right"]} className="w-5 h-5"/>}>
                        Request a Quote
                      </Button>
                      <span className="text-purple-200 text-sm">Egestas fringilla aliquam leo</span>
                  </div>
              </div>
          </Container>
          
          {/* Macbook Mockup Placeholder */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/4 w-full max-w-5xl px-4 hidden lg:block">
              <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[8px] rounded-t-xl h-[172px] max-w-[301px] md:h-[294px] md:max-w-[512px] lg:h-[450px] lg:max-w-[800px]">
                  <div className="rounded-lg overflow-hidden h-[156px] md:h-[278px] lg:h-[434px] bg-white dark:bg-gray-800">
                      <img src="./assets/images/156-13552.png" className="dark:hidden h-full w-full object-cover" alt="" />
                  </div>
              </div>
              <div className="relative mx-auto bg-gray-900 dark:bg-gray-700 rounded-b-xl rounded-t-sm h-[17px] max-w-[351px] md:h-[21px] md:max-w-[597px] lg:h-[30px] lg:max-w-[900px]">
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-xl w-[56px] h-[5px] md:w-[96px] md:h-[8px] bg-gray-800"></div>
              </div>
          </div>
      </div>
      
      {/* Links Section */}
      <div className="pt-12 lg:pt-48 pb-12">
          <Container>
              <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-gray-900">Soller</span>
                  </div>
                  <p className="text-gray-500 text-sm">@ 2023 Soller, Inc. All rights reserved.</p>
                  <div className="flex gap-8">
                      <a href="#" className="text-gray-500 hover:text-gray-900 text-sm">Terms</a>
                      <a href="#" className="text-gray-500 hover:text-gray-900 text-sm">Privacy</a>
                      <a href="#" className="text-gray-500 hover:text-gray-900 text-sm">Support</a>
                  </div>
              </div>
          </Container>
      </div>
    </footer>
  );
};
