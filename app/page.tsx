"use client";

import { useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [progress, setProgress] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);
  
  const mainBlue = "#14213d"; // dark blue
  const softBg = "#f5f7fb"; // soft, easy for eyes
  const barBg = "#dde6f1"; // light blue grey
  const white = "#fff";

  const getProgressText = (p: number) => {
    if (p < 25) return "working !!!!";
    if (p < 50) return "connecting to server";
    if (p < 75) return "deep search";
    return "finalizing results";
  };

  const handleSearch = () => {
    setProgress(0);
    setIsSearching(true);
    setShowModal(false);
    if (intervalId) clearInterval(intervalId);
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(id);
          setIsSearching(false);
          setShowModal(true);
          return 100;
        }
        return prev + 1;
      });
    }, 25);
    setIntervalId(id);
  };

  return (
    <div style={{ minHeight: "100vh", background: softBg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{
        background: white,
        border: `2px solid ${mainBlue}`,
        padding: 36,
        borderRadius: 18,
        boxShadow: "0 10px 48px rgba(20,33,61,0.12)",
        minWidth: 350,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transition: "box-shadow .2s",
      }}>
        <h1 style={{ fontSize: 36, fontWeight: "bold", marginBottom: 24, color: mainBlue, letterSpacing: 1 }}>Weather Predictor</h1>
        <label htmlFor="cityinput" style={{ fontSize: 20, marginBottom: 8, color: mainBlue, fontWeight: 500 }}>Enter the name of city</label>
        <input
          id="cityinput"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ padding: 10, fontSize: 16, borderRadius: 6, border: `1.5px solid ${mainBlue}44`, marginBottom: 16, width: 240, textAlign: "center", background: barBg, color: mainBlue }}
          disabled={isSearching}
        />
        <button
          onClick={handleSearch}
          disabled={isSearching || !city.trim()}
          style={{ padding: "10px 28px", fontSize: 17, background: mainBlue, color: "white", border: "none", borderRadius: 7, cursor: isSearching ? "not-allowed" : "pointer", marginBottom: 16, fontWeight: 600, letterSpacing: 0.5 }}
        >
          Search
        </button>

        {isSearching && (
          <div style={{ width: 240, margin: "18px auto 0 auto", textAlign: "center", }}>
            <div style={{ height: 28, borderRadius: 14, background: barBg, overflow: "hidden", marginBottom: 10, border: `1.5px solid ${mainBlue}44`, position: "relative" }}>
              <div style={{ width: `${progress}%`, background: mainBlue, height: "100%", transition: "width 0.025s", display: "flex", alignItems: "center", justifyContent: progress > 15 ? "flex-end" : "center" }}>
                <span style={{
                  color: barBg,
                  fontWeight: 600,
                  fontSize: 16,
                  position: "absolute",
                  left: 0,
                  width: "100%",
                  textAlign: "center",
                  zIndex: 10,
                  textShadow: `0px 1px 0px ${mainBlue}44`
                }}>{progress}%</span>
              </div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 500, color: mainBlue, letterSpacing: 0.3 }}>{getProgressText(progress)}</div>
          </div>
        )}
      </div>

      {showModal && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(20,33,61,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: white, padding: 34, borderRadius: 13, boxShadow: "0 8px 40px 0 rgba(20,33,61,0.15)", minWidth: 280, textAlign: "center", border: `2px solid ${mainBlue}`, color: mainBlue }}>
            <div style={{ fontSize: 22, marginBottom: 16, fontWeight: 700, letterSpacing: 0.5 }}>Just look outside</div>
            <button style={{ padding: "8px 22px", borderRadius: 6, background: mainBlue, color: "#fff", border: "none", fontSize: 16, cursor: "pointer", fontWeight: 600 }} onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
