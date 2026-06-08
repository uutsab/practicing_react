import React from "react";
import { LiaFacebookMessenger } from "react-icons/lia";

export function Chatstartingpage(props) {
  return (
    <>
      <div className="relative ">
        <div className="absolute top-[350px] left-[400px]  flex flex-col items-center">
          <div className=" border-[1px]   border-white rounded-full  p-3 ">
            <LiaFacebookMessenger className="text-6xl " />
          </div>
          <h1 className=""> Your messages</h1>
          <p className="text-gray-400  ">Send a message to start a chat.</p>
          <button className="bg-blue-400 mt-3 px-3 py-1 rounded-xl hover:bg-blue-600">
            send message
          </button>
        </div>
      </div>
    </>
  );
}
