import React, { useRef, useState } from "react";
import { Nav } from "./nav/Nav";
import { BsThreeDots } from "react-icons/bs";
import { CiHeart } from "react-icons/ci";
import { FaRegBookmark, FaRegComment, FaRegHeart } from "react-icons/fa";
import { SlPaperPlane } from "react-icons/sl";
import { GrEmoji } from "react-icons/gr";
import { FaCircleChevronLeft, FaCircleChevronRight } from "react-icons/fa6";

export function Home(props) {
  const [scrollLeft, setScrollLeft] = useState(false);
  const [scrollRight, setScrollRight] = useState(false);
  const containerRef = useRef(null);

  const handleScroll = (event) => {
    const container = event.target;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const scrollLeftValue = container.scrollLeft;

    setScrollLeft(scrollLeftValue > 0);
    setScrollRight(scrollLeftValue < scrollWidth - clientWidth);
  };

  const handleRightArrowClick = () => {
    containerRef.current.scrollLeft += 100; // Adjust the scroll amount as needed
  };

  const handleLeftArrowClick = () => {
    containerRef.current.scrollLeft -= 100; // Adjust the scroll amount as needed
  };

  return (
    <>
      <div className="flex relative">
        <Nav />
        <div className=" flex items-start justify-between h-[100vh] w-full  overflow-y-auto overflow-x-hidden scrollbar scrollbar-thumb-gray-500 scrollbar-track-black ml-[200px] pr-[70px]">
          <div className="feed flex flex-col justify-center items-center mx-[100px]  relative">
            {scrollLeft && (
              <FaCircleChevronLeft
                className="absolute left-[15px] top-7 text-xl cursor-pointer"
                onClick={handleLeftArrowClick}
              />
            )}
            {scrollRight && (
              <FaCircleChevronRight
                className="absolute right-[30px] top-7 text-xl cursor-pointer"
                onClick={handleRightArrowClick}
              />
            )}
            <div
              className="story flex  w-[700px] overflow-x-auto overflow-y-hidden no-scrollbar pt-3 "
              onScroll={handleScroll}
              ref={containerRef}
            >
              <li className=" list-none  w-[62px]">
                <div className="story_container  bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container  bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container   bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container   bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container  bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container  bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container   bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container  bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container   bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container   bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container  bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container   bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
              <li className=" list-none  w-[62px] ml-2">
                <div className="story_container  bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] font-semibold rounded-full p-[2px]  w-[62px]">
                  <img
                    className="h-[60px] w-[60px] rounded-full border-[2px] border-black"
                    src="https://i.pinimg.com/474x/8f/48/84/8f4884a95b681a1bdc2e7a22c9cb7086.jpg"
                    alt=""
                  />
                </div>
                <p>sandesh</p>
              </li>
            </div>
            <div className="hole_feed pt-4 ">
              <div className="w-[500px] pb-4">
                <div className="flex justify-between items-center ">
                  <div className="flex items-center cursor-pointer ">
                    <div className=" p-[2px] bg-[#833ab4] bg-[linear-gradient(to_right,#833ab4,#fd1d1d,#fcb045)] rounded-full ">
                      <img
                        className="h-[40px] w-[40px] rounded-full object-cover border-[2px] border-black"
                        src="https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg"
                        alt=""
                      />
                    </div>
                    <div className="text-sm">
                      <p className="pl-2">classique.np_</p>
                    </div>
                    <span className="text-gray-400 text-sm pl-2">• 22h</span>
                  </div>

                  <BsThreeDots className="text-lg cursor-pointer" />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full object-cover rounded-sm pt-2"
                    src="https://i.pinimg.com/564x/94/3a/63/943a631b0fa1246db0dc5b60b93e65c8.jpg"
                    alt=""
                  />
                </div>
                <div className="pt-3">
                  <div className="flex justify-between pb-2 [&>*]:cursor-pointer">
                    <div className="flex  [&>*]:text-[25px]  ">
                      <FaRegHeart className="hover:text-gray-400" />
                      <FaRegComment className="ml-4 hover:text-gray-400" />
                      <SlPaperPlane className="ml-4 hover:text-gray-400" />
                    </div>

                    <FaRegBookmark className="text-[20px] hover:text-gray-400" />
                  </div>
                  <span className="text-sm ">
                    Liked by thecruz.69 and others classique.np_ Vintage Real
                    Madrid Jersey😍 ...
                    <span className="text-gray-400 cursor-pointer ">
                      more
                    </span>{" "}
                    <br />{" "}
                    <span className="text-gray-400">View all 5 comments</span>
                  </span>

                  <div className="flex justify-between pt-2">
                    <form action="" className="">
                      <input
                        className="bg-transparent placeholder-gray-400 focus:outline-none"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 cursor-pointer" />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/84/31/3d/84313d71ec651a12aa2be4a28d519467.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/2d/23/00/2d2300166f59abe6d201fc0409efb586.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/71/de/14/71de147fdf1264fd1e58913ae3ef953f.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/11/73/f4/1173f483d88a5dfa5afbfaab47f35d51.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/94/53/43/9453439830df6134011caaac54926d96.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/75/01/01/750101db21b95432380f7d835212afd2.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/58/e5/e8/58e5e8d7fb07c53bfcadeb11a03a2f0e.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/04/c7/81/04c7816df22c17899ad1db726de1d227.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/41/3c/bf/413cbf2c7ba27e13b2d3a9eb815f5264.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/474x/64/85/9d/64859d7f9282f4639ff537a6229d6d35.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/564x/94/3a/63/943a631b0fa1246db0dc5b60b93e65c8.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  Liked by thecruz.69 and others classique.np_ Vintage Real
                  Madrid Jersey😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
              <div className="w-[500px] pb-4">
                <div className="flex justify-between">
                  <div className="flex">
                    <div className=" h-[55px] w-[55px] bg-[linear-gradient(to_left,_red,_pink,_red,_orange,_yellow)] rounded-full ">
                      <div className="bg-[url('https://i.pinimg.com/474x/b3/8a/4e/b38a4e09332d3bb201113a5bbd0dd03c.jpg')] h-[50px] w-[50px] bg-cover bg-no-repeat rounded-full"></div>
                    </div>
                    <div>
                      <p>classique.np_•</p>
                      <p>Original audio</p>
                    </div>
                    22h
                  </div>

                  <BsThreeDots />
                </div>
                <div>
                  <img
                    className="h-[500px] w-full"
                    src="https://i.pinimg.com/564x/94/3a/63/943a631b0fa1246db0dc5b60b93e65c8.jpg"
                    alt=""
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div className="flex">
                      <CiHeart />
                      <FaRegComment />
                      <SlPaperPlane />
                    </div>

                    <FaRegBookmark />
                  </div>
                  this is man of word😍 ... more View all 5 comments
                  <div className="flex justify-between">
                    <form action="">
                      <input
                        className="bg-transparent placeholder-gray-400"
                        type="text"
                        placeholder="Add a comment..."
                      />
                    </form>
                    <GrEmoji className="hover:text-gray-500 " />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="more_option h-screen   w-[300px] pr-[50px]">
            <div className="account_switch flex justify-between  h-[60px] w-full">
              <div className="flex items-center">
                <img
                  className="object-cover h-[40px] w-[40px] rounded-full"
                  src="https://i.pinimg.com/474x/9d/21/80/9d2180349ac44eab2c21eb5db80745a9.jpg"
                  alt=""
                />
                <div className="pl-2 flex flex-col items-center ">
                  <p className="cursor-pointer">utsab.tamang.77 </p>
                  <p className="text-[#a8a8a8]">Ut Sab Tamang</p>
                </div>
              </div>
              <div className="button_contianer flex items-center">
                <button className="text-blue-400  align-middle hover:text-white">
                  switch
                </button>
              </div>
            </div>
            <div className="flex justify-between">
              <div className="text-gray-400">suggested for you</div>
              <div className="hover:text-gray-500 cursor-pointer">see all</div>
            </div>
            <li className="account_suggested flex justify-between  h-[60px] w-full">
              <div className="flex items-center">
                <img
                  className="object-cover h-[40px] w-[40px] rounded-full"
                  src="https://i.pinimg.com/474x/9d/21/80/9d2180349ac44eab2c21eb5db80745a9.jpg"
                  alt=""
                />
                <div className="pl-2 flex flex-col  ">
                  <p className="cursor-pointer">ghising5570</p>
                  <p className="text-[#a8a8a8]">Followed by just_jental</p>
                </div>
              </div>
              <div className="button_contianer flex items-center">
                <button className=" text-blue-400  align-middle hover:text-white">
                  Follow
                </button>
              </div>
            </li>
            <div className="More text-gray-500 text-sm pt-5">
              About . Help .Press .API .Jobs .Privacy. Terms. <br />
              Locations. Language.Meta Verified <br />
              <br />© 2024 Instagram from Meta
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
