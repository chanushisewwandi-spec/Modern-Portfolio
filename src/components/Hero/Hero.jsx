import React from 'react';
import PersonImg from '../../assets/person.png';

const Hero = () => {
  return (
    <div className='dark:bg-black dark:text-white py-5'>
        <div className="container mx-auto lg:px-20 sm:px-6 px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 place-items-center">
                {/* image section */}
                <div>
                    <div>
                        <img src={PersonImg} alt="not found" />
                    </div>
                </div>
                {/* text section */}
                <div className='space-y-3'>
                    <p className='text-primary'>Hi, I'm Chanushi</p>
                    <h1 className='text-5xl font-semibold'>Web Developer</h1>
                    <p>A technical professional responsible for designing, coding, and maintaining websites and web applications to ensure they are visually appealing, functional, and user-friendly. They bridge the gap between abstract design concepts and functional online experiences, handling the technical aspects of a site, such as performance, capacity, and security.{" "}</p>
                    <button a href="#contact" className='uppercase bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/80 duration-300'>Contact Me</button>
                </div>

            </div>
        </div>
    </div>
  )
}

export default Hero;