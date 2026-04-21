import React from 'react';
import web1 from "../../assets/web1.png";
import web2 from "../../assets/web2.png";
import web3 from "../../assets/web3.jpg";
import web4 from "../../assets/web4.png";   

const ProjectsData = [
    {
        id: 1,
        name: "Online Book Store",
        image: web1,
        link: "#",
    },
    {
        id: 2,
        name: "Restaurant Web Page",
        image: web2,
        link: "#",
    },
    {
        id: 3,
        name: "Online Library System",
        image: web3,
        link: "#",
    },
    {
        id: 4,
        name: "Online Student Portal",
        image: web4,
        link: "#",
    }
];

const Projects = () => {
  return (
    <>
    <span id="projects"></span>

    <div className='py-14 dark:bg-black dark:text-white'>
        <div className="container mx-auto lg:px-20 sm:px-6 px-4">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="uppercase text-3xl font-bold">Featured Projects</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
                <div>
                    <button className='bg-primary hover:bg-primary/80 duration-300 py-2 px-6 text-white'>View All Projects</button>
                </div>
            </header>
            {/*Card Section*/}
            <section>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                    {/*Cards*/}
                    {
                        ProjectsData.map(({id, name, image, link})   => (
                            <div >
                                <div className='h-85 sm:h-110 w-full bg-dark/80 grid place-items-center p-3 sm:p-6'>
                                    <img src={image} alt={name}/>
                                </div>
                                <div className='pt-4 space-y-3'>
                                    <h1 className='text-3xl font-bold'>{name}</h1>
                                    <div>
                                        <a href={link} className='text-primary uppercase hover:underline'>Know More</a>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </section>
        </div>      
    </div>
    </>
  );
};

export default Projects;