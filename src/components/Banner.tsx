import Image from "next/image";  
import BannerImg from "../assets/nasir.png"
const Banner =() =>{
    return(
        <div className="flex items-center flex-col sm:flex-row">
          <div className="w-1/2 flex flex-col gap-2">
            <h2 className="text-2xl font-semibold">BPI MERN</h2>
            <p className="text-lg font-medium ">MERN Stack Developer</p>
            <p className="text-base tracking-wide">Full stack developers work on both the client and server sides, acting as a bridge between the two. Their goal is to create scalable web applications by writing and testing code, building databases and servers and building APIs and other services.
               They must know about every aspect of software development and be expert in at least one.
            </p>
           <a href="http://localhost:3000/resume.pdf" target="blank">
           <button className="w-32 h-10 bg-zinc-800 text-zinc-200 hover:bg-black rounded-md hover:text-white 
              cursor-pointer duration-200">Hire me
            </button>
           </a>
          </div>
          <div className="w-full sm:w-1/2 flex items-center justify-center">
            <Image src={BannerImg} alt="Banner image" className=" h-[450px] w-[450px] object-contain z-0" />
          </div>
        </div>
    );

};
export default Banner;