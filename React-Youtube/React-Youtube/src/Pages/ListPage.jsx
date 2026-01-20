import { useEffect, useState } from "react";
import MainHeader from "../components/MainHeader";
import SideBar from "../components/SideBar";
import "./HomePage.css";
function ListPage() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  function fetchListData() {
      useEffect(() => {
          setIsLoading(true);
          fetch("https://jsonplaceholder.typicode.com/todos")
          .then((response) => response.json())
          .then((json) => {
              setData(json);
              setIsLoading(false);
          });
        }, []);
  }

  fetchListData();
  console.log(data);

  return (
    <>
      <MainHeader />
      <SideBar />
      
      <div
        style={{
          padding: "120px 100px",
          backgroundColor: "black",
          marginTop: "50px",
          marginLeft: "240px",
        }}
      >
        {isLoading && <p style={{ color: "white" }}>Loading...</p>}

        {!isLoading && data.map((item) => (
          <ul
            key={item.id}
            style={{
              color: "white",
              marginBottom: "30px",
            }}
          >
            <li>{item.title}</li>
          </ul>
        ))}
      </div>
    </>
  );
}

export default ListPage;
