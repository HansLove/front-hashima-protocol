'use client'
import { ArrowRight, Gamepad2, ShirtIcon, HouseIcon } from 'lucide-react'
import { useRef } from 'react'
import { Fade, Slide, Zoom } from 'react-awesome-reveal'
import { BiPaint } from 'react-icons/bi'
import { BsGear } from 'react-icons/bs'

export default function Cases() {
  const ref = useRef(null)

  const features = [
    { icon: BiPaint, title: 'Digital Art and Collectibles', description: 'Hashima can be used to create limited-edition digital art pieces or collectibles with verifiable scarcity. Artists and creators can issue NFTs on Ethereum or Bitcoin Ordinals, ensuring that their works are genuinely unique and cant be replicated, boosting their value in digital art marketplaces.', active: true },
    { icon: Gamepad2, title: 'Gaming Assets', description: 'Hashimas "Ephemerals" are perfect for in-game items that are both scarce and randomized. Game developers can create rare weapons, skins, or characters that players can own, trade, or sell. Since the scarcity is provable via blockchain, players have confidence in the uniqueness of their items, adding real value to gaming ecosystems.', active: true },
    { icon: ShirtIcon, title: 'Limited-Edition Merchandise', description: 'Brands could release verifiably scarce digital versions of physical products, such as limited-edition sneakers or clothing. Customers could purchase NFTs representing these items, with the proof of authenticity and scarcity secured through Hashimas protocol.', active: true },
    { icon: HouseIcon, title: 'Real Estate Tokens', description: 'Hashima could be used to tokenize real estate properties, allowing fractional ownership of real-world properties with a limited number of shares (tokens). Each share is verifiably scarce and can be traded on the blockchain, simplifying real estate investment and transfer of ownership.', active: true },
  ]

  return (
    <div ref={ref} className="container mx-auto px-4 pt-16 md:py-24 max-w-7xl " id='cases'>
      <div
        className="flex flex-col lg:flex-row items-start lg:items-center justify-between"
      >
        <div
          className="lg:w-1/2 mb-12 lg:mb-0"
        >
          <Zoom triggerOnce delay={300}>
            <div className="inline-flex font-orbitron items-center bg-orange-100 rounded-full px-3 py-1 text-sm font-medium text-orange-800 mb-4">
              <div
                className="mr-2 animate-spin"
              >
                <BsGear />
              </div>
              Cases of Use
            </div>
          </Zoom>
          <Slide triggerOnce direction='left'>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 max-w-xl font-orbitron">
              Ways to Apply the{' '}
              <span className="text-orange-600">Hashima</span> Protocol.
            </h1>
          </Slide>
          <Zoom triggerOnce cascade delay={200}>
            <p className="text-gray-600 mb-8  max-w-lg">
              These use cases demonstrate how Hashima can revolutionize different industries by adding scarcity, transparency, and security to digital assets.
            </p>
            <p className="text-gray-600 mb-8 max-w-lg">
              In addition to these mentioned applications, it can also be used for Music and Entertainment, Event Tickets, Intellectual Property and Licensing, Loyalty Programs, DeFi Collateral, Educational Certifications and much...much more.
            </p>
            <button
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center transition-colors duration-200 hover:bg-orange-700"
            >
              Contact Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </Zoom>
        </div>
        <div className="md:w-1/2 grid gap-6 md:grid-cols-2 cursor-pointer">
          <Fade triggerOnce cascade delay={200}>
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg relative"
              >
                {feature.active && (
                  <div className="absolute top-2 right-2 bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded">
                    Active Now
                  </div>
                )}
                <feature.icon className="h-8 w-8 text-orange-600 mb-4" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}


          </Fade>
        </div>
      </div>
    </div>
  )
}