"use client";
import { ArrowUpRight } from 'lucide-react';
import { Zoom } from 'react-awesome-reveal';
import { BiCategoryAlt, BiGame, BiShield } from 'react-icons/bi';

const benefits = [
  {
    name: 'Transparency',
    icon: BiShield,
    description: 'Every token created under Hashima is verifiable, allowing users to trust in the authenticity and scarcity of the asset.',
    link: '#',
  },
  {
    name: 'Versatility',
    icon: BiCategoryAlt, 
    description: 'Assets can live on different blockchains, facilitating their integration into various ecosystems.',
    link: '#',
  },
  {
    name: 'Innovation in Gaming',
    icon: BiGame, 
    description: 'With ephemeral Hashimas, game developers can offer unique experiences and usher in a new generation of software technologies with blockchain.',
    link: '#',
  },
];

export default function Benefits() {
  return (
    <div className="max-w-7xl  mx-auto overflow-hidden flex rounded-3xl pt-10 md:pt-24" id='benefits'>
      <div className="max-w-7xl content-center md:mx-0 mx-4 rounded-3xl bg-gray-950 text-white p-8  grid grid-cols-2 gap-8">
        <div className="col-span-2 md:col-span-1 content-center">
          <h2 className="text-3xl font-bold font-orbitron mb-8">Benefits</h2>
          <ul className="space-y-8">
          <Zoom triggerOnce cascade delay={200}>
            {benefits.map((platform) => (          
              <li key={platform.name} className="flex items-start">
                {typeof platform.icon === 'string' ? (
                  <img src={platform.icon} alt={platform.name} className="w-6 h-6 mr-4 mt-1" />
                ) : (
                  <platform.icon className="h-10 w-10  mr-4 mt-1 text-orange-400" /> 
                )}
                <div>
                  <h3 className="text-xl font-semibold flex items-center">
                    {platform.name}
                    <a href={platform.link} className="ml-2">
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </h3>
                  <p className="text-gray-400 mt-1">{platform.description}</p>
                </div>
              </li>
            ))}  </Zoom>
          </ul>
        </div>
        <div className="col-span-2 md:col-span-1 content-center">
          <div className="relative">
        
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-orange-600 rounded-full filter blur-3xl opacity-30"></div>
              
            <div className="relative bg-gray-800/50 rounded-lg p-8 z-10">
            <Zoom triggerOnce cascade>
            <h2 className="text-sm uppercase tracking-wider mb-2 font-orbitron"> Hashima brings a</h2>
              <h1 className="text-2xl md:text-4xl font-bold mb-4 font-orbitron">
              Groundbreaking solution <span className="text-orange-400">to digital scarcity</span>
              </h1>
              <p className="text-gray-400 ">
             Offering an unparalleled level of transparency, versatility, and innovation for developers, collectors, and users alike. By leveraging blockchain technology, Hashima ensures that every token is verifiable, unique, and secure. Whether you’re looking to integrate digital assets across multiple platforms or create cutting-edge gaming experiences, Hashima is designed to meet your needs.
              </p>
              </Zoom>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
