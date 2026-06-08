import React, { useState, useEffect } from "react";

import "./reels.css";
// import { FaRegComment, FaRegHeart } from "react-icons/fa";
// import { SlPaperPlane } from "react-icons/sl";
// import { LiaBookmark } from "react-icons/lia";
// import { PiDotsThreeBold } from "react-icons/pi";
import { VideoCard } from "./component/VideoCard";

import requests from "../requests";
import axios from "../axios";
import { useDispatch, useSelector } from "react-redux";
import { selectReel, video } from "../Redux/feature/reelSlice";
import { Nav } from "../nav/Nav";

export function Reels(props) {
  const dispatch = useDispatch();
  const [reels, setreels] = useState([]);
  const videos = useSelector(selectReel);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.allvideo);
      setreels(request.data.hits);
      return request;
    }
    fetchData();
  }, []);
  console.log(reels);
  dispatch(video(reels));
  console.log(videos);

  return (
    <>
      <div className="flex  ">
        <Nav />
        <div className="slider-container h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth w-[50%]   ml-[500px]">
          {/* reels */}

          {videos?.length > 0 ? (
            <>
              {videos.map((video) => (
                <VideoCard url={video.videos?.small.url} />
              ))}
            </>
          ) : (
            <>
              <h1>Nothing to show here</h1>
            </>
          )}
        </div>
      </div>
    </>
  );
}
