import React from 'react';
import { FaCameraRetro } from 'react-icons/fa';
import { GiNotebook } from 'react-icons/gi';
import { SlNote } from 'react-icons/sl';

const skillsData = [
    {
       id:1,
       name:"UI/UX Design",
       icon: (
        <FaCameraRetro className='text-4xl text-primary group-hover:text-white duration-300' />
       ),
       link:"https://www.example.com/ui-ux-design",
       description:"The process of creating digital products (websites,software) that are both functional and visually appealing."
    },
    {
        id:2,
        name:"Web Development",
        icon: (
         <GiNotebook className='text-4xl text-primary  group-hover:text-white duration-300' />
        ),
        link:"https://www.example.com/web-development",
        description:"The comprehensive process of creating, building, and maintaining websites and web applications that run online."
    },
    {
        id:3,
        name:"Graphic Design",
        icon: (
         <SlNote className='text-4xl text-primary  group-hover:text-white duration-300' />
        ),
        link:"https://www.example.com/graphic-design",
        description:"The art and profession of visual communication, combining text, images, and color to convey information, ideas, or messages."
    },


]

const Skills = () => {
  return (
    <>
    <span id="about"></span>
    
    <div className='dark:bg-black dark:text-white py-14'>
        <div className='container mx-auto lg:px-20 sm:px-6 px-4'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
                {
                    skillsData.map((skill) => (
                       <div className="group space-y-3 bg-dark p-4 hover:bg-primary rounded-lg duration-300 text-white">
                        <div>{skill.icon}</div>
                        <h1 className='text-2xl font-bold'>{skill.name}</h1>
                        <p>{skill.description}</p>
                        <a href={skill.link} className="inline-block text-lg font-semibold py-3 group-hover:text-white duration-300 text-primary">Learn More</a>
                       </div> 
                    )
                    )
                }
            </div>
        </div>
    </div>
    </>
  );
}  
export default Skills;