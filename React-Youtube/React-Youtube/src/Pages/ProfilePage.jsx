import MainHeader from "../components/MainHeader";
import SideBar from "../components/SideBar";
import styles from "./ProfilePage.module.css";

function ProfilePage() {
  return (
    <>
      <MainHeader />
      <SideBar />
      <main className={styles.profilepage}>
        {/* Primary */}
        <div className={styles.primary}>
          <h3>Account</h3>

          <div className={styles.topdiv}>
            <div style={{ fontSize: "24px" }}>
              Choose how you appear and what you see on YouTube
            </div>
            <div
              style={{
                fontSize: "14px",
                marginTop: "16px",
                color: "#A0A5AA",
              }}
            >
              Signed in as <span id="username">rawand@gmail.com</span>
            </div>
          </div>

          <div className={styles.image}>
            <img
              className={styles.pic}
              src="images-new/image.jpg"
              alt=""
              height="180"
              width="180"
            />
          </div>

          <div>ifirjf</div>
        </div>

        {/* Channels */}
        <div className={styles.channels}>
          <div style={{ fontSize: "24px", padding: "24px 0px 8px" }}>
            Your YouTube channel
          </div>

          <div style={{ fontSize: "12px", color: "#A0A5AA" }}>
            This is your public presence on YouTube. You need a channel to upload
            your own videos, comment on videos, or create playlists.
          </div>

          <div style={{ fontSize: "14px", padding: "20px 0px" }}>
            Your channel{" "}
            <span style={{ marginLeft: "84px", fontWeight: "bold" }}>
              <a href="#">Create a channel</a>
            </span>
          </div>
        </div>

        {/* Accounts */}
        <div>
          <div>
            <div style={{ margin: "24px 0px 8px", fontSize: "20px" }}>
              Your account
            </div>
            <div style={{ fontSize: "12px", color: "#A0A5AA" }}>
              You sign in to YouTube with your Google Account
            </div>
          </div>

          {/* Account item */}
          {[1, 2, 3].map((_, index) => (
            <div
              key={index}
              style={{ margin: "20px 0px", display: "flex" }}
            >
              <div
                style={{
                  display: "block",
                  height: "100%",
                  boxSizing: "border-box",
                  paddingTop: "10px",
                }}
              >
                Google Account
              </div>

              <div style={{ display: "inline-block" }}>
                <div style={{ padding: "10px 0px", marginLeft: "56px" }}>
                  <a href="">View or change your Google Account page</a>
                </div>
                <div
                  style={{
                    padding: "10px 0px",
                    marginLeft: "56px",
                    color: "#A0A5AA",
                  }}
                >
                  You will be redirected to your Google Account page
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export default ProfilePage;
