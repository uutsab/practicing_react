import React, { useState } from "react";
import { Search } from "./navComponents/Search";
import { NavElement } from "./navComponents/NavElement/NavElement";
import {
  input,
  ShowdiffNav,
  ShowSearchContainer,
  homeclick,
  exploreclick,
} from "../MyContext";

export function Nav(props) {
  const [inputRef, setInputRef] = useState(null);
  const [showdiffNav, setShowdiffNav] = useState(false);
  const [showSearchContainer, setShowSearchContainer] = useState(false);

  //two navbars

  const [homeClick, sethomeClick] = useState(false);
  const [exploreClick, setexploreClick] = useState(false);

  return (
    <>
      <homeclick.Provider value={{ homeClick, sethomeClick }}>
        <exploreclick.Provider value={{ exploreClick, setexploreClick }}>
          <input.Provider value={{ inputRef, setInputRef }}>
            <ShowdiffNav.Provider value={{ showdiffNav, setShowdiffNav }}>
              <ShowSearchContainer.Provider
                value={{ showSearchContainer, setShowSearchContainer }}
              >
                <NavElement />

                <Search />
              </ShowSearchContainer.Provider>
            </ShowdiffNav.Provider>
          </input.Provider>
        </exploreclick.Provider>
      </homeclick.Provider>
    </>
  );
}
