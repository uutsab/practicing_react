import React, { useContext, useEffect, useRef, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { MdCancel } from "react-icons/md";
import { input, ShowSearchContainer } from "../../MyContext";

export function Search() {
  const [isSearchiconVisible, setIsSearchiconVisible] = useState(false);
  const [isCrossiconVisible, setIsCrossiconVisible] = useState(false);

  const { showSearchContainer } = useContext(ShowSearchContainer);

  const handleSearchbarClick = () => {
    setIsSearchiconVisible(!isCrossiconVisible);
    // setIsCrossiconVisible(isCrossiconVisible);
  };

  const handleSearchContainerClick = () => {
    setIsCrossiconVisible(!isSearchiconVisible);
    // setIsSearchiconVisible(!isCrossiconVisible);
  };

  const { setInputRef } = useContext(input);
  const inputRef = useRef(null);

  useEffect(() => {
    setInputRef(inputRef);
  }, [setInputRef, inputRef]);

  return (
    <>
      {showSearchContainer && (
        <div className=" absolute left-[6%] bg-black z-20 top-0  h-full searchContianer-anime ">
          <div
            className=" w-[400px]  text-white bg-black"
            onClick={handleSearchContainerClick}
          >
            <div className="border-b-[1px] border-white px-[15px]   pb-[20px] ">
              <h1 className="font-bold pb-5">Search</h1>

              <form
                action=""
                className=" bg-[#363636] h-[35px] flex items-center px-2 rounded-lg"
              >
                <IoIosSearch
                  className=" "
                  style={{ display: isSearchiconVisible ? "block" : "none" }}
                />
                <input
                  className="searchInput bg-[#363636] w-full h-full border-none focus:outline-none pl-2"
                  ref={inputRef}
                  type="text"
                  placeholder="Search"
                  onClick={handleSearchbarClick}
                />
                <MdCancel
                  className="block"
                  style={{ display: isCrossiconVisible ? "block" : "none" }}
                />
              </form>
            </div>

            <div className="px-[15px]">
              <div className="flex justify-between">
                <h3>Recent</h3>
                <p>Clear all</p>
              </div>
              <ul>
                <li>bagpacks for childs</li>
                <li>bagpacks for childs</li>
                <li>bagpacks for childs</li>
                <li>bagpacks for childs</li>
                <li>bagpacks for childs</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
