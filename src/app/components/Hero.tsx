"use client";
import Image from 'next/image';
import { FC } from 'react';
import { Fade, Slide, Zoom } from 'react-awesome-reveal';
import { BsInstagram, BsTwitterX, BsWhatsapp } from 'react-icons/bs';
import { FaFacebook } from 'react-icons/fa';
import AnimationCanvas from './AnimationCanvas';

const HeroSection: FC = () => {
  return (
    <>
      <section
        id="home"
        className="relative bg-cover bg-center "
        style={{
          backgroundImage: `url('/img/hero-bg.jpg')`,
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          width: '100%',
          height: '100vh',
        }}
      >
        <div className='max-w-7xl mx-auto '>
          <AnimationCanvas />
          <div className="absolute inset-0 bg-black opacity-50 "></div>
          <div className="relative z-10 flex flex-col justify-center items-center pt-20 md:pt-32">
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="home-content-left text-white text-center md:text-left">
                  <Zoom triggerOnce>
                    <div className="inline-flex font-orbitron items-center bg-orange-100 rounded-full px-3 mt-10 py-1 text-sm font-medium text-orange-800 mb-4">
                      Hashima Protocol
                    </div>
                  </Zoom>
                  <h1 className="text-4xl md:text-6xl max-w-2xl font-bold mb-12 font-orbitron">
                    <Slide direction='left' triggerOnce cascade>
                      <p>Verifiable Digital Scarcity Protocol</p>
                    </Slide>
                  </h1>
                  <div className="flex justify-center md:justify-start space-x-6 mt-4">
                    <Zoom triggerOnce cascade delay={300}>

                      <a href="#protocol">
                        <button className="button-orange hover:scale-105 duration-100 md:text-base text-sm" role="button">PROTOCOL</button>
                      </a>
                      <a
                        href="#contact"
                      >
                        <button className="button-orange  hover:scale-105 duration-100 md:text-base text-sm" role="button">CONTACT</button>
                      </a>
                    </Zoom>
                  </div>
                </div>

                <div className="home-image-right -mb-72 md:mx-0 mx-6 m z-0 relative">

                  <Slide direction="up" triggerOnce delay={400}>
                    <div className="w-60 md:w-96">
                      <div className="relative w-full h-auto">
                        <Image
                          src="/img/hand.png"
                          alt="Floating Image"
                          layout="responsive"
                          width={220}
                          height={180}
                        />
                      </div>
                    </div>
                  </Slide>

                  <div className="absolute top-6 left-12 md:left-16 floating w-32 md:w-52">
                    <Slide direction="down" triggerOnce delay={400}>
                      <div className="relative w-full h-auto">
                        <Image
                          src="/img/lock.png"
                          alt="Floating Image"
                          layout="responsive"
                          width={220}
                          height={180}
                        />
                      </div>
                    </Slide>
                  </div>


                </div>

              </div>
            </div>

            <ul className="home-social-list  space-y-4 mt-12" id='protocol'>
              <Fade cascade triggerOnce>
                <li>
                  <a href="#">
                    <FaFacebook />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <BsTwitterX />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <BsInstagram />
                  </a>
                </li>
              </Fade>
            </ul>

          </div>
        </div>
      </section>

      <div className="fixed inset-x-6 bottom-6  mx-auto w-max z-20 items-center content-right">
          <a href="https://wa.me/+5215580088161?text=Hey%20Aaron,%20lets%20talk..." target="_blank" className="hover:scale-105 duration-200  flex gap-3 rounded-2xl border border-orange-700/30 bg-gradient-to-br from-white/50 to-orange-100 p-3 shadow-2xl shadow-orange-900/50 backdrop-blur-xl dark:border-white/10 dark:from-gray-800 dark:to-black/70 dark:shadow-primary/50 astro-MEQNHB5A">
            <BsWhatsapp className='w-6 h-6 text-orange-600' />
            <span className="text-sm font-semibold tracking-wide text-orange-700 dark:text-white astro-MEQNHB5A"> Lets Talk Now!</span>
          </a>
        </div>

    </>
  );
};

export default HeroSection;
