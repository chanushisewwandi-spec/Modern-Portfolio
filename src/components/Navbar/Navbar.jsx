import React from "react";
import DarkMode from "./DarkMode";
import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";

export const NavLinks = [
    {id:1, name: "Home", link: "#"},
    {id:2, name: "Projects", link: "#projects"},
    {id:3, name: "About", link: "#about"},
    {id:4, name: "Contact", link: "#contact"},
]

const Navbar = () => {
  const [showMenu, setShowMenu] = React.useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div className="relative z-50 shadow-md w-full bg-white dark:bg-black text-black dark:text-white duration-300"> 
      {/*  space  */}
      <div className="container mx-auto lg:px-20"> 
        <div className="flex justify-between items-center py-4 px-4">
          
          {/* Logo */}
          <div>
            <span className="text-3xl font-bold">Portfolio</span>
          </div>

          {/* Links + DarkMode */}
          <div className="flex items-center gap-6">
            <ul className="hidden sm:flex items-center gap-6">
              {NavLinks.map(({ id, name, link }) => (
                <li key={id}>
                  <a href={link} className="hover:text-primary transition-all">
                    {name}
                  </a>
                </li>
              ))}
            </ul>

            <DarkMode /> 
            {/* Mobile Menu Icon */}
            <div className="flex sm:hidden items-center">
              {showMenu ? (
                <HiMenuAlt1 size={24} onClick={toggleMenu} className="cursor-pointer text-2xl transition-all" />
              ) : (
                <HiMenuAlt3 size={24} onClick={toggleMenu} className="cursor-pointer text-2xl transition-all" />
              )}

            </div>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`${showMenu ? "left-0" : "-left-full"} fixed top-0 bottom-0 z-40 w-[50%] h-screen bg-white dark:bg-slate-900 shadow-md transition-all duration-300 sm:hidden flex flex-col pt-20 px-8 gap-8`}>
        <nav>
        <ul className="flex flex-col gap-6">
          {NavLinks.map(({ id, name, link }) => (
            <li key={id}>
              <a href={link} className="hover:text-primary transition-all" onClick={() => setShowMenu(false)}>
                {name}
              </a>
            </li>
          ))}
        </ul>
        </nav>
        <div className="mt-10 border-t pt-6">
          <p className="text-sm text-white/60">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;