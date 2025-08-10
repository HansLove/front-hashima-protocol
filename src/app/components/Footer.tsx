import { BiLogoFacebook } from 'react-icons/bi';
import { BsLinkedin, BsTwitterX, BsYoutube } from 'react-icons/bs';

export default function Footer() {
  return (
    <footer className="bg-white py-16" id='footer'>
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img src='/img/logo.png' className='h-8' />
            </div>
            <p className="text-base text-gray-600">
              Blockchain technology with an innovative approach to ensure that each token has real scarcity, bringing a new level of transparency and security to the digital ecosystem.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 font-orbitron">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'Home', url: '/' },
                { name: 'Protocol', url: '#protocol' },
                { name: 'Cases of use', url: '#cases' },
                { name: 'Benefits', url: '#benefits' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.url} className="text-gray-600 hover:text-orange-600 transition duration-300">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          <div>
            <h3 className="text-lg font-semibold mb-4 font-orbitron">Contact & Support</h3>
            <ul className="space-y-2">
              <li className="text-gray-600 hover:text-orange-600 font-semibold "><a href='tel:+525580088161'>+52 55 8008 8161</a></li>
              <li className="text-gray-600 hover:text-orange-600 font-semibold"><a href='mailto:contact@hashimaprotocol.com'>contact@hashimaprotocol.com</a></li>
              <li className="text-gray-600 ">Main Street, California, USA</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            © Copyright 2024 Hashima Protocol. All rights reserved.
          </p>
          <div className="flex space-x-4">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
