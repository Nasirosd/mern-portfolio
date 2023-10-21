"use cllent";
import Container from "./Container";
import { servicesDetails } from "@/constants/data";
import Title  from "@/constants/Title";


const MyServics = () => {
 
  return (
    <Container className="  border border-zinc-300 rounded-md mt-10">
      <Title title="My Servics"/>
      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
        
          {servicesDetails.map((item)=>(
                    <div key={item?.title } className=" border border-black p-3 rounded-md shadow-xl hover:shadow-none">

                        <div className=" flex items-center gap-2 mb-4">
                        <p className=" text-xl font-bold">{item?.title}</p>
                        {<span className=" text-desingColor animate-spin">{<item.icon/>}</span>}
                        </div>
                        <p>{item.description}</p>

                    </div>          
                    
                ))}
            
        
      </div>
    </Container>
  );
};

export default MyServics;