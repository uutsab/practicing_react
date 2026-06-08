import React, { useContext, useState } from "react";
import { GoHome, GoHomeFill } from "react-icons/go";
import { IoIosSearch } from "react-icons/io";
import { MdExplore, MdOutlineExplore } from "react-icons/md";
import { BiMoviePlay } from "react-icons/bi";
import { RiMessengerLine } from "react-icons/ri";
import { FaRegHeart, FaRegPlusSquare } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { BsThreads } from "react-icons/bs";
import { HiOutlineBars3 } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import { exploreclick, homeclick } from "../../../MyContext";
import "animate.css";
export function OgNavbar({ handleClick }) {
  const history = useNavigate();
  const [isHovered, setIsHovered] = useState([
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
    false,
  ]);
  const { homeClick } = useContext(homeclick);

  const { exploreClick, setexploreClick } = useContext(exploreclick);

  const handleHover = (index) => {
    setIsHovered((prevIsHovered) => {
      const newIsHovered = [...prevIsHovered];
      newIsHovered[index] = !newIsHovered[index];
      return newIsHovered;
    });
  };

  const handleExploreButtonClick = () => {
    setexploreClick(true);
    history("/Explore");
  };

  return (
    <>
      <div className="section_1  h-screen  text-white w-[15%] border-r-[1px] border-[#262626]   flex  flex-col justify-between absolute bg-black">
        <div className="pl-3">
          <div className="Instagram_Logo h-[100px] w-[100px]">
            <img
              className="bigLogo-anime"
              src="https://static.vecteezy.com/system/resources/previews/018/930/415/non_2x/instagram-logo-instagram-icon-transparent-free-png.png"
              alt=""
            />
          </div>
          <div className="Naviagtion list-none [&>*]:flex [&>*]:items-center [&>*]:text-lg [&>*]:py-3 [&>*]:pl-3 [&>*]:cursor-pointer ">
            <li
              className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
              onMouseOver={() => handleHover(0)}
              onMouseOut={() => handleHover(0)}
              onClick={() => history("/")}
            >
              {homeClick ? (
                <GoHome
                  className={`${isHovered[0] ? "scale-[1.08]" : ""} text-3xl`}
                />
              ) : (
                <GoHomeFill
                  className={`${isHovered[0] ? "scale-[1.08]" : ""} text-3xl`}
                />
              )}

              <div className="pl-4">home</div>
            </li>
            <li
              className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
              onMouseOver={() => handleHover(1)}
              onMouseOut={() => handleHover(1)}
              onClick={() => handleClick("search")}
            >
              <IoIosSearch
                className={`${isHovered[1] ? "scale-[1.08]" : ""} text-3xl`}
              />

              <div className="pl-4">Search</div>
            </li>

            <li
              className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
              onMouseOver={() => handleHover(2)}
              onMouseOut={() => handleHover(2)}
              onClick={handleExploreButtonClick}
            >
              {exploreClick ? (
                <MdExplore
                  className={`${isHovered[2] ? "scale-[1.08]" : ""} text-3xl`}
                />
              ) : (
                <MdOutlineExplore
                  className={`${isHovered[2] ? "scale-[1.08]" : ""} text-3xl`}
                />
              )}

              <div className="pl-4">Explore</div>
            </li>
            <li
              className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
              onMouseOver={() => handleHover(3)}
              onMouseOut={() => handleHover(3)}
              onClick={() => history("/Reels")}
            >
              <BiMoviePlay
                className={`${isHovered[3] ? "scale-[1.08]" : ""} text-3xl`}
              />

              <div className="pl-4">Reels</div>
            </li>
            <li
              className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
              onMouseOver={() => handleHover(4)}
              onMouseOut={() => handleHover(4)}
              onClick={() => history("/Messages")}
            >
              <RiMessengerLine
                className={`${isHovered[4] ? "scale-[1.08]" : ""} text-3xl`}
              />

              <div className="pl-4">Messages</div>
            </li>
            <li
              className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
              onMouseOver={() => handleHover(5)}
              onMouseOut={() => handleHover(5)}
              onClick={() => history("/Notifications")}
            >
              <FaRegHeart
                className={`${isHovered[5] ? "scale-[1.08]" : ""} text-3xl`}
              />

              <div className="pl-4">Notifications</div>
            </li>
            <li
              className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
              onMouseOver={() => handleHover(6)}
              onMouseOut={() => handleHover(6)}
              onClick={() => history("/Create")}
            >
              <FaRegPlusSquare
                className={`${isHovered[6] ? "scale-[1.08]" : ""} text-3xl`}
              />

              <div className="pl-4">Create</div>
            </li>
            <li
              className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
              onMouseOver={() => handleHover(7)}
              onMouseOut={() => handleHover(7)}
              onClick={() => history("/Profile")}
            >
              <CgProfile
                className={`${isHovered[7] ? "scale-[1.08]" : ""} text-3xl`}
              />

              <div className="pl-4">Profile</div>
            </li>
          </div>
        </div>
        <div className="Naviagtion list-none [&>*]:flex [&>*]:items-center [&>*]:text-lg [&>*]:py-3 [&>*]:pl-3 [&>*]:cursor-pointer ">
          <li
            className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
            onMouseOver={() => handleHover(9)}
            onMouseOut={() => handleHover(9)}
            onClick={() => history("/Thread")}
          >
            <BsThreads
              className={`${isHovered[9] ? "scale-[1.08]" : ""} text-3xl`}
            />

            <div className="pl-4">Threads</div>
          </li>
          <li
            className={`hover:bg-gray-700 transition duration-150 ease-out hover:ease-in`}
            onMouseOver={() => handleHover(10)}
            onMouseOut={() => handleHover(10)}
            onClick={() => history("/More")}
          >
            <HiOutlineBars3
              className={`${isHovered[10] ? "scale-[1.08]" : ""} text-3xl`}
            />

            <div className="pl-4">More</div>
          </li>
        </div>
      </div>
    </>
  );
}
