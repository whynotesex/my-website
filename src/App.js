import React from "react";
export default function App() {
  return (
    <div style={{
      background: "#000",
      color: "white",
      minHeight: "100vh",
      fontFamily: "Arial",
      padding: "40px"
    }}>
      
      <h1 style={{
        fontSize: "60px",
        fontWeight: "bold"
      }}>
        AURA STUDIOS
      </h1>

      <p style={{
        color: "#aaa",
        fontSize: "22px",
        maxWidth: "700px",
        marginTop: "20px"
      }}>
        We build modern websites for businesses, creators, gamers, and brands.
      </p>

      <button style={{
        marginTop: "30px",
        padding: "15px 30px",
        background: "white",
        color: "black",
        border: "none",
        borderRadius: "12px",
        fontWeight: "bold",
        cursor: "pointer"
      }}>
        Hire Us
      </button>

      <div style={{
        marginTop: "80px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px"
      }}>

        <div style={{
          background: "#111",
          padding: "30px",
          borderRadius: "20px"
        }}>
          <h2>🔥 Modern Design</h2>
          <p style={{color:"#999"}}>
            Websites that actually look premium.
          </p>
        </div>

        <div style={{
          background: "#111",
          padding: "30px",
          borderRadius: "20px"
        }}>
          <h2>⚡ Fast Loading</h2>
          <p style={{color:"#999"}}>
            Optimized for phones and laptops.
          </p>
        </div>

        <div style={{
          background: "#111",
          padding: "30px",
          borderRadius: "20px"
        }}>
          <h2>🎥 Creator Friendly</h2>
          <p style={{color:"#999"}}>
            Perfect for brands, TikTok pages, and creators.
          </p>
        </div>

      </div>

      <footer style={{
        marginTop: "100px",
        color: "#666"
      }}>
        © 2026 Aura Studios — Built Different.
      </footer>

    </div>
  )
}