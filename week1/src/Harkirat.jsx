import { Search, Circle, User, Briefcase, Award } from "lucide-react";

const Harkirat = () => {
  return (
    <div className="bg-white min-h-screen font-sans  py-7">
      <div className="flex justify-between px-20">
        <div className="text-lg flex flex-row gap-5 justify-center items-center ">
          <span>
            100<span className="text-red-500">X</span>Devs
          </span>
          <div>Home</div>
          <div>Course</div>
          <div>Store</div>
        </div>

        <div className="text-lg flex  flex-row gap-5">
          <div className="flex items-center justify-center gap-2">
            <Search />
            <input
              type="text"
              className="rounded-md text-md placeholder:text-sm"
              placeholder="Type to Search"
            />
          </div>

          <div className="cursor-pointer hover:bg-gray-200 transition-colors duration-200 px-2 py-4 h-10 w-20 text-sm rounded-2xl bg-white text-blue-800 border-[0.5px] border-blue-800 flex items-center justify-center">
            Sign Up
          </div>

          <div className="cursor-pointer bg-blue-800 hover:bg-blue-600 transitions-colors duration-200 text-white rounded-2xl text-sm flex justify-center items-center h-10 w-20">
            Log in
          </div>
        </div>
      </div>

      <div className="border-b border-gray-300 shadow-sm mt-5 w-full"></div>

      <div className="mt-20 px-20 flex justify-between">
        <div>
          <div className="flex gap-2 border-2 border-dotted text-sm w-80 rounded-2xl justify-center items-center px-4 py-2">
            <Circle className="text-green-500 fill-green-500" />

            <div>Join 100,000+ enrolled students today</div>
          </div>

          <div className="text-6xl text-blue-900 mt-5 font-bold w-120">
            <p>Master Full Stack Development</p>
          </div>

          <div className="text-gray-500 w-100 mt-5">
            <p>
              Master Full Stack Development through hands-on open source
              projects. Join a community of developers transforming their
              careers with practical, real-world programming skills.
            </p>
          </div>

          <div className="flex gap-2 mt-2">
            <div className="cursor-pointer hover:bg-gray-200 transition-colors duration-200 px-2 py-4 h-10 w-40 text-sm rounded-2xl bg-white text-blue-800 border-[0.5px] border-blue-800 flex items-center justify-center">
              Learn More
            </div>

            <div className="cursor-pointer bg-blue-800 hover:bg-blue-600 transitions-colors duration-200 text-white rounded-2xl text-sm flex justify-center items-center h-10 w-40">
              Explore Course
            </div>
          </div>
        </div>
        <div>
          <img
            src="../assets/harkirat.png"
            height={800}
            width={600}
            alt="harkirat"
          />
        </div>
      </div>

      <div className="h-30 px-20 w-screen ">
        <div className="bg-blue-900 h-full w-full rounded-2xl flex justify-between px-10 py-5">
          <div className="flex text-gray-200 gap-2 justify-center items-center">
            <User size={50} color="white" />
            <div className="flex flex-col gap-2">
              <p> 27 </p>
              <p>Students cracked GSoC 2025</p>
            </div>
          </div>


         <div className="flex justify-center items-center text-gray-200 gap-4">
           <Briefcase size={50} color="white" />
            <div className="flex flex-col gap-2">
              <p>$150K</p>
              <p>Highest International package</p>
            </div>
          </div>

          <div className="flex justify-center items-center text-gray-200 gap-4">
        
            <Award size={50} color="white" />
            <div className="flex flex-col gap-2">
              <p>200+</p>
              <p>High paying internships confirmed</p>
            </div>
          </div>
            
          
    
         
        </div>
      </div>
    </div>
  );
};

export default Harkirat;
