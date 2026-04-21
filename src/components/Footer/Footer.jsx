import React from 'react';
import { NavLinks } from '../Navbar/Navbar';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="dark:bg-black dark:text-white pt-10 text-white">
      <nav className="container">
        <ul className='flex items-center justify-center gap-6'>
            {
                NavLinks.map(({id, name, link}) => (
                    <li key={id} className="hover:text-primary transition-all text-black/60 dark:text-white/60">
                        <a href={link}>{name}</a>
                    </li>
                ))
            }
        </ul>
      </nav>

      {/* Footer icons */}
      <section className='bg-dark container mx-auto lg:px-20 sm:px-0'>
            <div className='mt-10 p-6 flex items-center justify-between gap-6'>
                <h1 className='text-3xl font-bold'>Portfolio</h1>
                <div className='flex gap-6'>
                    <FaFacebook className='text-2xl text-white/60 cursor-pointer hover:text-primary duration-300' />
                    <FaInstagram className='text-2xl text-white/60 cursor-pointer hover:text-primary duration-300' />
                    <FaYoutube className='text-2xl text-white/60 cursor-pointer hover:text-primary duration-300' />
                </div>
                <div className='hidden sm:block'> 
                    <p className='text-sm text-white/60'>&copy; {new Date().getFullYear()} All rights reserved.</p>
                </div>
            </div>
      </section>
    </div>
  );
};

export default Footer;