import VideoCard from "./VideoCard";
function VideoContainer({ videoData , searchInput}) {
  return (
    <div className="video-container">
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
    </div>
  );
}

export default VideoContainer;
