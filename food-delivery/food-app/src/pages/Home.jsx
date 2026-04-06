const Home = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <div
        style={{
          height: "80vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff"
        }}
      >
        <div style={{ textAlign: "center", background: "rgba(0,0,0,0.5)", padding: "20px", borderRadius: "10px" }}>
          <h1>Delicious Food Delivered To You 🍔</h1>
          <p>Explore top restaurants near you</p>
        </div>
      </div>
 <div style={{ display: "flex", gap: "10px", padding: "20px" }}>
  <img src="https://images.unsplash.com/photo-1550547660-d9450f859349" width="33%" />
  <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" width="33%" />
  <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c" width="33%" />
</div>
      {/* EXTRA SECTION */}
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h2>Why Choose Us?</h2>
        <p>Fast delivery | Best restaurants | Easy ordering</p>
       
      </div>
    </div>
    
  );
};

export default Home;