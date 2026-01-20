import styles from './VideoCard.module.css';
function VideoCard({title, channel, thumbnail, url}) {
    return (
         <div className={styles.imgcontainer}>
                <a href={url}>
                    <img className={styles.video} src={thumbnail} alt="" />
                    <div className={styles.videocard}>
                    <div className={styles.videothumbnail}>
                        <span className={styles.videoduration}>12:35</span>
                    </div>
                    <div className={styles.videoinfo}>
                        <div className={styles.channelavatar}><img src={thumbnail} alt=""/></div>
                        <div className={styles.videodetails}>
                            <h3 className={styles.videotitle}>{title}</h3>
                            <p className={styles.channelname}>{channel}</p>
                            <p className={styles.videostats}>1.2M views • 2 days ago</p>
                        </div>
                    </div>
                    </div>
                </a>
            </div>
    );
}

export default VideoCard;