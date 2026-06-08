import React, { useEffect, useRef, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { HiMiniSpeakerWave, HiMiniSpeakerXMark } from "react-icons/hi2";

export function VideoCard({ url }) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);
  const videoRef = useRef(null);
  const sliderchildrens = useRef(null);
  const [isShown, setIsShown] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { rootMargin: "-300px" }
    );
    console.log(isIntersecting);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isIntersecting]);

  useEffect(() => {
    if (isIntersecting && !isShown) {
      setTimeout(() => {
        videoRef.current.play();

        videoRef.current.addEventListener("ended", () => {
          videoRef.current.currentTime = 0;
          videoRef.current.play();
        });
      }, 1000);
    } else {
      videoRef.current.pause();
    }
  }, [isIntersecting, isShown]);

  const togglePlay = () => {
    let currentVideo = videoRef.current;
    if (currentVideo.paused) {
      currentVideo.play();
    } else {
      currentVideo.pause();
    }

    setIsShown(!isShown);
  };

  const handleMuteUnmute = () => {
    setIsMuted(!isMuted);
    videoRef.current.muted = isMuted;
  };

  return (
    <div
      className="slider-childrens h-[90vh]  snap-center snap-always  border border-transparent justify-center pb-[10px] "
      ref={sliderchildrens}
    >
      <div
        className="w-[80%] "
        style={{
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          height: "100%",
          position: "relative",
        }}
        ref={ref}
      >
        <video
          ref={videoRef}
          className="h-full w-full  object-cover rounded-md"
          src={url}
          muted
        ></video>
        <div
          className="video-content  absolute     h-full min-w-[100%] "
          onClick={togglePlay}
        >
          {isShown && (
            <div
              className="bg-black bg-opacity-[0.5] p-[25px] absolute right-[48%] bottom-[48%] rounded-full"
              onClick={togglePlay}
            >
              <FaPlay className="text-2xl" />
            </div>
          )}
        </div>
        <div
          className="bg-black bg-opacity-[0.2] absolute right-2 p-1 rounded-full text-xl"
          onClick={handleMuteUnmute}
        >
          {isMuted ? <HiMiniSpeakerWave /> : <HiMiniSpeakerXMark />}
        </div>
      </div>
    </div>
  );
}
