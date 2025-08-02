import { Pin, UserRound } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { BiLeftArrow, BiPhone, BiPhoneCall } from 'react-icons/bi'
import { BsMarkdown } from 'react-icons/bs'
import { CiLocationArrow1 } from 'react-icons/ci'
import { FaChevronLeft, FaChevronRight, FaRegUser, FaUserAlt } from 'react-icons/fa'
import { IoMdTime, IoMdTimer } from 'react-icons/io'
import { IoLocationOutline } from 'react-icons/io5'
import { MdEmail } from 'react-icons/md'
// import { IoLocationOutline, IoMdTime } from 'react-icons/io'

const Hero = () => {
  const images = [
    "https://i.pinimg.com/1200x/83/9b/49/839b4912b06fa9e35547ac4f2bf193f2.jpg",
    "https://i.pinimg.com/1200x/ef/bd/b9/efbdb90f1eec6d70b1cd9e02cf8bca8f.jpg",
    "https://i.pinimg.com/1200x/ef/bd/b9/efbdb90f1eec6d70b1cd9e02cf8bca8f.jpg"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage(prev => (prev + 1) % images.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='w-full h-screen overflow-hidden'>
      <div
        className='w-full h-[91%] bg-cover bg-center transition-all duration-1000 ease-in-out'
        style={{ backgroundImage: `url(${images[currentImage]})` }}
      >
        <div className='relative top-40'>
          <div className='flex flex-row gap-5 items-center justify-baseline'>
            <div className='w-[70%] mt-23'>
              <p className='text-white text-4xl border-gray-700 tracking-tight font-bold w-3/5 mx-10 leading-13 '>
                Smart & Green Building Services For the Conscious Era
              </p>

              <div className=' flex'>
                <div className="bg-white/70 backdrop-blur-lg w-70 ml-10 h-10 mt-6 flex items-center rounded-lg shadow-md">
                  <FaRegUser className="text-black ml-2" />
                  <input placeholder='Name' className="text-sm font-medium p-2 bg-transparent outline-none" />
                </div>
                <div className="bg-white/70 backdrop-blur-lg w-70 ml-10 h-10 mt-6 flex items-center rounded-lg shadow-md">
                  <BiPhone className="text-black ml-2" />
                  <input placeholder='Phone number' className="text-sm font-medium p-2 bg-transparent outline-none" />
                </div>
                <div className="bg-white/70 backdrop-blur-lg w-70 ml-10 h-10 mt-6 flex items-center rounded-lg shadow-md">
                  <MdEmail className="text-black ml-2" />
                  <input placeholder='Email' className="text-sm font-medium p-2 bg-transparent outline-none" />
                </div>
                <div className="bg-white/70 backdrop-blur-lg w-70 ml-10 h-10 mt-6 flex items-center rounded-lg shadow-md">
                  <IoLocationOutline className="text-black ml-2" />
                  <input placeholder='Location of your plot' className="text-sm font-medium p-2 bg-transparent outline-none" />
                </div>
              </div>

              <div className='flex'>
                <div className="bg-white/70 backdrop-blur-lg w-70 ml-10 h-10 mt-6 flex items-center rounded-lg shadow-md">
                  <IoLocationOutline className="text-black ml-2" />
                  <input placeholder='Size of the plot' className="text-sm font-medium p-2 bg-transparent outline-none" />
                </div>
                <div className="bg-white/70 backdrop-blur-lg ml-8 h-10 mt-6 flex items-center rounded-lg shadow-md">
                  <IoMdTime className="text-black ml-2" />
                  <select className="text-sm font-medium p-2 bg-transparent outline-none">
                    <option value="">Estimated Project Start</option>
                    <option value="">Within 3 months</option>
                    <option value="">3 to 6 months</option>
                    <option value="">After 6 months</option>
                  </select>
                </div>
                <div className='m-6 ml-10'>
                  <p className='bg-[#806463] px-6 py-2 rounded-3xl text-white text-center cursor-pointer'>Contact Us</p>
                </div>
              </div>
            </div>

            <div className='ml-10 gap-4 flex flex-row overflow-visible'>
              {images.map((img, index) => (
                <div key={index} className='h-72 w-60 rounded-xl cursor-pointer' onClick={() => setCurrentImage(index)}>
                  <img
                    src={img}
                    className='w-full h-full object-cover rounded-xl border-gray-200'

                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className='relative bottom-45 gap-4 flex items-center justify-center'>
        <div
          className='border-white border-2 rounded-full p-5 bg-white/30 cursor-pointer'
          onClick={() =>
            setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
          }
        >
          <FaChevronLeft className='text-white' />
        </div>
        <div
          className='border-white border-2 rounded-full p-5 bg-white/30  cursor-pointer'
          onClick={() =>
            setCurrentImage((prev) => (prev + 1) % images.length)
          }
        >
          <FaChevronRight className='text-white' />
        </div>
      </div>
    </div>
  );
};

export default Hero;
