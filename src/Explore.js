import React, { useState } from "react";

import { IoIosHeart, IoIosPhotos } from "react-icons/io";
import { FaComment } from "react-icons/fa";
import { BiMoviePlay } from "react-icons/bi";
import { Nav } from "./nav/Nav";

export function Explore(props) {
  return (
    <>
      <div className="flex   bg-black h-screen overflow-y-auto overflow-x-hidden">
        <Nav />
        <div className=" ml-[390px]  mr-[170px] mt-[30px] relative">
          <div className="flex [&>*]:border-[2px]  [&>*]:border-black">
            <ExplorePicturesNormal />
            <ExplorePicturesNormal />
            <ExplorePicturesLarge />
          </div>
          <div className="flex absolute top-[320px] [&>*]:border-[2px]  [&>*]:border-black">
            <ExplorePicturesNormal />
            <ExplorePicturesNormal />
          </div>
          <div className="flex [&>*]:border-[2px]  [&>*]:border-black">
            <ExplorePicturesLarge />
            <ExplorePicturesNormal />
            <ExplorePicturesNormal />
          </div>
          <div className="flex absolute top-[960px] right-0 [&>*]:border-[2px]  [&>*]:border-black">
            <ExplorePicturesNormal />
            <ExplorePicturesNormal />
          </div>
        </div>
      </div>
    </>
  );
}

function ExplorePicturesNormal() {
  const [isHoveredsmallpic, setIsHoveredsmallpic] = useState(false);

  const handleMouseEnter = () => {
    setIsHoveredsmallpic(true);
  };

  const handleMouseLeave = () => {
    setIsHoveredsmallpic(false);
  };

  return (
    <li
      className=" relative cursor-pointer list-none m-0 p-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`absolute z-10 left-[30%] top-[20%] flex items-center ${
          isHoveredsmallpic ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <IoIosHeart />
        <p className="pl-2 text-sm">1,080</p>
      </div>
      <div
        className={`absolute right-[35%] z-10 top-[20%] flex items-center  ${
          isHoveredsmallpic ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <FaComment />
        <p className="pl-2 text-sm">7</p>
      </div>
      <div
        className={`h-[320px] w-[300px] bg-[url('https://i.pinimg.com/564x/78/d3/52/78d352d6e74ad3e5dc10c01d3aea57d9.jpg')] bg-cover flex justify-end   ${
          isHoveredsmallpic ? " opacity-[0.7]" : ""
        } m-0 p-0`}
      >
        <IoIosPhotos className="m-3" />
      </div>
    </li>
  );
}

function ExplorePicturesLarge() {
  const [isHoveredlargepic, setIsHoveredlargepic] = useState(false);

  const handleMouseEnter = () => {
    setIsHoveredlargepic(true);
  };

  const handleMouseLeave = () => {
    setIsHoveredlargepic(false);
  };

  return (
    <li
      className=" relative cursor-pointer list-none m-0 p-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`absolute z-10 left-[30%] top-[50%] flex items-center ${
          isHoveredlargepic ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <IoIosHeart />
        <p className="pl-2 text-sm">1,080</p>
      </div>
      <div
        className={`absolute right-[35%] z-10 top-[50%] flex items-center  ${
          isHoveredlargepic ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <FaComment />
        <p className="pl-2 text-sm">7</p>
      </div>
      <div
        className={`h-[640px] w-[300px] bg-[url('https://i.pinimg.com/564x/78/d3/52/78d352d6e74ad3e5dc10c01d3aea57d9.jpg')] bg-cover flex justify-end   ${
          isHoveredlargepic ? " opacity-[0.7]" : ""
        } m-0 p-0`}
      >
        <BiMoviePlay className="m-3 text-2xl" />
      </div>
    </li>
  );
}
