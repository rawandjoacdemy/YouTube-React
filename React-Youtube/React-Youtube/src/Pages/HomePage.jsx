import { useState, useEffect } from "react";
import MainHeader from "../components/MainHeader";
import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";
import VideoCard from "../components/VideoCard";
import VideoContainer from "../components/VideoContainer";
import "./HomePage.css";
import data from "../../data.json";

function HomePage() {
  const [videoData, setVideoData] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  function fetchVideoData() {
    useEffect(() => {
      setVideoData(data);
    }, []);
  }

  fetchVideoData();

  return (
    <>
      <MainHeader onSearch={setSearchInput} />
      <SideBar />
      <NavBar />
      <VideoContainer videoData = {videoData} searchInput={searchInput}/>
      {/* <div className="video-container">
        {videoData &&
          videoData
            .filter((video) =>
              video.title.toLowerCase().includes(searchInput.toLowerCase()),
            )
            .map((video) => (
              <VideoCard
                key={video.id}
                title={video.title}
                thumbnail={video.thumbnail}
                channel={video.channel}
                url={video.URL}
              />
            ))}
      </div> */}
    </>
  );
}

export default HomePage;
