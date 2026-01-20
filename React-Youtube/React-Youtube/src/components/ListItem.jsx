function ListItems({data, isLoading}){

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
}

export default ListItems;