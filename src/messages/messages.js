import React from "react";
import { OtherNavbar } from "../nav/navComponents/NavElement/otherNavbar";
import { FaChevronDown } from "react-icons/fa";
import { PiNotePencil } from "react-icons/pi";
import { MessageMails } from "./messageMails/messageMails";
import { Chatstartingpage } from "./chatstartingpage/chatstartingpage";
import { MessageContainer } from "./messageContainer/messageContainer";
import { useMails } from "./messageMails/dataOfmessageMail";

export function Messages(props) {
  const { conditions, Mails } = useMails();

  return (
    <>
      <OtherNavbar />
      <div className="flex bg-black h-screen ml-[89px]">
        <div className=" w-[40%] overflow-y-auto overflow-x-hidden border-r-[0.5px] border-[#262626]">
          <div className="flex items-center  bg-black">
            utsab.tamang.77
            <FaChevronDown />
            <PiNotePencil />
          </div>
          <div className="[&>*]:list-none flex [&>*]:ml-2 pt-4">
            <li className="">
              <img
                className="h-16 w-16 object-cover rounded-full"
                src="https://i.pinimg.com/474x/0a/f4/2a/0af42afe94aae74f258fa8c1aeb4a62f.jpg"
                alt=""
              />
            </li>
            <li>
              <img
                className="h-16 w-16 object-cover rounded-full"
                src="https://i.pinimg.com/474x/ac/1d/39/ac1d39a01ee0b83c32e1a959ffafe198.jpg"
                alt=""
              />
            </li>
          </div>
          <div>
            <div className="flex justify-between">
              <span>Messages</span>
              <span className="text-blue-500"> Request (1)</span>
            </div>
            <MessageMails />
          </div>
        </div>
        <div className="w-full">
          {Mails.map(
            (
              mail // Map over the state `students`
            ) => (
              <>
                {conditions[mail] ? <Chatstartingpage /> : <MessageContainer />}
              </>
            )
          )}
        </div>
      </div>
    </>
  );
}
