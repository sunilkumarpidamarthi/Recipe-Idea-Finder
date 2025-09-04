import React from "react";

export default function SearchBar({ query, setQuery, handleSearch }) {
  return (
    <div style={{ marginBottom: "100px", textAlign: "center" }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type an ingredient (e.g. egg)"
        style={{
          width: "600px",      // wider
          height: "50px",      // taller
          fontSize: "30px",    // larger text
          padding: "10px 15px",
          borderRadius: "10px",
          border: "2px solid #0077cc",
          marginRight: "10px"
        }}
      />
      <button
        onClick={handleSearch}
        style={{
          height: "50px",       // match input height
          padding: "0 25px",    // wider button
          fontSize: "25px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#0077cc",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        Search
      </button>
    </div>
  );
}
