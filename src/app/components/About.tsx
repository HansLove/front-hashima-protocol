"use client";
import Image from 'next/image'
import { CheckCircle } from 'lucide-react'
import { HiDocumentMagnifyingGlass } from 'react-icons/hi2'
import { GoShieldCheck } from 'react-icons/go'
import { Fade, Slide, Zoom } from 'react-awesome-reveal'

export default function About() {
  return (
    <div className="container mx-auto md:px-0 px-4 py-16 max-w-7xl z-30"  >
      <Slide direction='up' triggerOnce delay={300}>
      <section className="mb-16 bg-slate-50 shadow-2xl max-w-4xl -mt-24 z-50  relative p-8 rounded-3xl">
        <div className="flex items-center mb-4">
        <Zoom triggerOnce delay={800}>
          <div className="bg-orange-100 p-2 rounded-lg mr-2">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div></Zoom>
          <Fade triggerOnce delay={500}>
          <span className="text-gray-600 text-sm font-medium font-orbitron">Know more</span>
          </Fade>
        </div>
        <Fade triggerOnce delay={500} cascade>
        <h1 className="text-5xl font-bold mb-4 font-orbitron">
          About <span className="text-orange-600">The Protocol</span>
        </h1> 
        <p className="text-gray-600 ">
          Hashima combines blockchain technology with an innovative approach to ensure that each token has real scarcity, bringing a new level of transparency and security to the digital ecosystem.
        </p></Fade>
      </section>
      </Slide>
      <section className="mb-20 max-w-7xl mx-auto ">
        <Slide direction='left'delay={600} triggerOnce >
      <h1 className="text-4xl font-bold mb-4 font-orbitron">
      What is Hashima? <span className="text-orange-600">Verifiable Digital Scarcity</span>
        </h1> </Slide>
        <div className="text-gray-600 text-lg space-y-4 border-l-2 pl-10 border-orange-500">
        <Fade delay={600} triggerOnce cascade>
          <p>
          Hashima is a digital protocol that enables the creation of tokens with verifiable artificial scarcity.These tokens can exist as NFTs on the Ethereum Virtual Machine (EVM) or as Ordinals on Bitcoin.
          </p>
         
          <p>
          Thanks to its decentralized architecture, Hashima ensures that each digital asset is unique and limited, giving users confidence that they are acquiring something truly exclusive.
          </p> </Fade>
        </div>
       
      </section>

      <section className="bg-slate-800 rounded-3xl shadow-lg p-8 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2   relative mx-auto justify-center">
        <Zoom triggerOnce >
          <Image
            src="/img/h.png"
            alt="user"
            width={400}
            height={400}
            className="mx-auto -mt-4  md:scale-125"
          />
          </Zoom>
          <Zoom triggerOnce cascade delay={200} >
          <div className="absolute bottom-48 left-4 text-white bg-orange-500 rounded-full p-4">
          <HiDocumentMagnifyingGlass className='w-10 h-10'/>
          </div>
          <div className="absolute bottom-0  right-2 text-white bg-orange-500 rounded-full p-4">
          <GoShieldCheck className='w-10 h-10'/>
          </div>
          </Zoom>
        </div>
        <div className="md:w-1/2 md:pl-8">
        <Fade triggerOnce cascade>
        <h1 className="text-4xl font-bold mb-4 font-orbitron text-white">How Does It Work? </h1>
         <p className='text-white mb-10'>By using blockchain technology, Hashima generates a token with verifiable artificial scarcity. Digital assets can reside as NFTs on the EVM or as Ordinals on Bitcoin, allowing them to be used across multiple platforms and applications.</p>
         <p className='text-white mb-10'>Additionally, Hashima introduces Ephemerals, designed for games like Caos House. These assets serve as a process for verifying randomness, injecting proof of work through Bitcoin mining machines. This combination of technology guarantees the integrity, scarcity, and randomness of the generated assets.</p>
         </Fade>
          <div className="flex flex-wrap -mx-2">
            <Zoom triggerOnce cascade delay={200}>
            {['Integrity', 'Scarcity', 'Randomness of the generated assets'].map((feature, index) => (
              <div key={index} className="w-full sm:w-auto px-2 mb-4 sm:mb-0">
                <div className="flex items-center text-gray-50">
                  <CheckCircle className="w-5 h-5 text-white mr-2" />
                  <span>{feature}</span>
                </div>
              </div>
            ))}</Zoom>
          </div>
        </div>
      </section>
    </div>
  )
}