"use client";
import React from 'react'
import { Fade, Zoom } from 'react-awesome-reveal'
import { BiLogoFacebook } from 'react-icons/bi';
import { BsLinkedin, BsTwitterX, BsYoutube } from 'react-icons/bs';

function Social() {
    return (
        <div className="max-w-7xl  mx-auto overflow-hidden flex rounded-3xl pt-10 md:pt-24" id='benefits'>
            <div className="max-w-7xl content-center md:mx-0 mx-4 rounded-3xl bg-orange-600 text-white p-8  grid grid-cols-2 gap-8">
                <div className="col-span-2 md:col-span-1 content-center">
                    <ul className="">
                        <Zoom triggerOnce cascade delay={200}>
                            <div className="w-full max-w-md mx-auto  rounded-lg ">
                                <iframe
                                    src="https://widget.wptelegram.pro/s/hashima_protocol?scrollbar=hidden&amp;hideRightColumn=1&amp;theme=light"
                                    frameBorder="0"
                                    loading="lazy"
                                    style={{ width: '100%', height: '400px', borderRadius: '10px' }}
                                ></iframe>
                            </div>
                        </Zoom>
                    </ul>
                </div>
                <div className="col-span-2 md:col-span-1 content-center">
                    <div className="relative">

                        <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-orange-600 rounded-full filter blur-3xl opacity-30"></div>

                        <div className="relative bg-gray-800 rounded-lg p-8 z-10">
                            <Zoom triggerOnce cascade>
                                <h2 className="text-sm uppercase tracking-wider mb-2 font-orbitron">Stay up-to-date</h2>
                                <h1 className="text-2xl md:text-4xl font-bold mb-4 font-orbitron">
                                    Join the Hashima Protocol <span className="text-orange-400">community</span>
                                </h1>
                                <p className="text-gray-400 ">
                                    Whether you are interested in NFTs on Ethereum or Ordinals on Bitcoin, our protocol has you covered. Follow us on Instagram and Twitter for updates, or join our Telegram group to be part of the conversation and connect with other like-minded individuals. Be part of the future with Hashima Protocol!
                                </p>
                            </Zoom>
                            <Fade triggerOnce delay={500}>
                            <div className="flex space-x-4 mt-4">
                                
                                {[
                                    { Icon: BiLogoFacebook, href: "#" },
                                    { Icon: BsTwitterX, href: "#" },
                                    { Icon: BsYoutube, href: "#" },
                                    { Icon: BsLinkedin, href: "#" },
                                ].map(({ Icon, href }, index) => (
                                    
                                    <a
                                        key={index}
                                        href={href}
                                        className="bg-orange-600 p-2 rounded-md text-white hover:bg-orange-700 transition duration-300"
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                ))}
                            </div></Fade>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Social