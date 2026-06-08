import React from "react";
import { BsEmojiSmile, BsInfoCircle, BsTelephone } from "react-icons/bs";
import { CiHeart, CiImageOn } from "react-icons/ci";
import { IoMicOutline } from "react-icons/io5";
import { TbVideo } from "react-icons/tb";

export function MessageContainer({ name }) {
  return (
    <>
      <div className="flex justify-between items-center border-b-[0.5px] relative ">
        <div>
          <img
            className="h-14 w-14 rounded-full "
            src="https://i.pinimg.com/474x/b5/5a/33/b55a33d3784d7f581b47cf7128ca9bec.jpg"
            alt=""
          />
          <span>{name}</span>
        </div>
        <div className="[&>*]: list-none flex">
          <li>
            <BsTelephone />
          </li>
          <li>
            <TbVideo />
          </li>

          <li>
            <BsInfoCircle />
          </li>
        </div>
      </div>
      <div className="relative ">
        <div className="absolute right-[50%] top-[5%] flex flex-col items-center">
          <img
            className="h-20 w-20 rounded-full object-cover "
            src="https://i.pinimg.com/474x/b5/5a/33/b55a33d3784d7f581b47cf7128ca9bec.jpg"
            alt=""
          />
          <span>Rommy</span>
          <p className="text-gray-400">dangaaie · Instagram</p>
          <button className="bg-gray-700 py-1 px-3 rounded-lg hover:bg-gray-800">
            View profile
          </button>
        </div>
        <div className=" absolute  top-[820px] ">
          <form
            className="  flex items-center border-[1px] border-white rounded-3xl w-[900px] px-3 py-2"
            action=""
          >
            <BsEmojiSmile className="text-2xl" />
            <input
              className=" text-white w-[900px] bg-transparent focus:outline-none px-2"
              type="text"
            />
            <IoMicOutline className="text-2xl" />
            <CiImageOn className="text-2xl" />
            <CiHeart className="text-2xl" />
          </form>
        </div>
      </div>
    </>
  );
}
