import React, { useContext } from "react";

import "./Nav.css";

import { OtherNavbar } from "./otherNavbar";
import { OgNavbar } from "./ogNavbar";
import {
  homeclick,
  input,
  ShowdiffNav,
  ShowSearchContainer,
} from "../../../MyContext";

export function NavElement(props) {
  const { showdiffNav, setShowdiffNav } = useContext(ShowdiffNav);
  const { homeClick, sethomeClick } = useContext(homeclick);
  const { showSearchContainer, setShowSearchContainer } =
    useContext(ShowSearchContainer);
  const { inputRef } = useContext(input);

  const handleClick = (button) => {
    if (button === "search") {
      setShowdiffNav(!showdiffNav);
      setShowSearchContainer(!showSearchContainer);
      sethomeClick(!homeClick);
      if (showSearchContainer && inputRef.current) {
        inputRef.current.focus();
        // Optionally, trigger a click event:
      }
    }
  };

  return (
    <>
      {showdiffNav ? (
        <OtherNavbar handleClick={handleClick} />
      ) : (
        <OgNavbar handleClick={handleClick} />
      )}
    </>
  );
}
