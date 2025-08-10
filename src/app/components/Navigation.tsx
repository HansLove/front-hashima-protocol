import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Bars3Icon,  XMarkIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Home', href: '/', current: false },
  { name: 'The Protocol', href: '#protocol', current: false },
  { name: 'Cases of use', href: '#cases', current: false },
  { name: 'Benefits', href: '#benefits', current: false },
  { name: 'Documentation', href: '#documentation', current: false },
  { name: 'Contact', href: '#footer', current: false },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export default function Navigation() {
  return (
    <Disclosure as="nav" className="fixed w-full z-50">
      <div className='max-w-7xl mx-4 rounded-2xl mt-4 shadow-lg bg-slate-50 border-2 border-white md:mx-auto'>
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
           
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400  hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block h-6 w-6 group-data-[open]:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden h-6 w-6 group-data-[open]:block" />
            </DisclosureButton>
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex flex-shrink-0 items-center">
              <a href='/'>
              <img
                alt="Hashima Protocol"
                src="/img/logo.png"
                className="md:h-6 h-4 w-auto -ml-2"
              /></a>
            </div>
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={classNames(
                      item.current ? ' text-slate-500' : 'text-slate-500  hover:text-orange-600',
                      'rounded-md px-3 py-2 text-sm font-medium font-orbitron',
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static ">
            
            <a href='#contact'>
              <button className='bg-orange-600 font-orbitron text-sm hover:scale-105 duration-200 hover:bg-orange-500 p-2 rounded-lg text-white font-semibold'>
                Contact
              </button>
            </a>
          </div>
        </div>
      </div>
      </div>
      <DisclosurePanel className="sm:hidden bg-slate-50 mx-4 -mt-3 rounded-b-md ">
        <div className="space-y-1 px-2 pb-3 pt-2">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
              aria-current={item.current ? 'page' : undefined}
              className={classNames(
                item.current ? ' text-slate-800' : 'text-gray-300 hover:bg-orange-500 hover:text-slate-100',
                'block rounded-md px-3 py-2 text-base font-medium text-slate-800',
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}
