"use client";

import React, { useState, useEffect } from "react";
import CameraCapture from "../app/component/CameraCapture";
import PuzzleBoard from "../app/component/PuzzleBoard";
import "./styles.css";

export default function Home() {
  const [gameState, setGameState] = useState("START");
  const [image, setImage] = useState(null);
  const [difficulty, setDifficulty] = useState(3);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval = null;

    if (gameState === "PLAYING") {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else if (gameState === "START") {
      setTime(0);
    }

    return () => clearInterval(interval);
  }, [gameState]);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="campuzzle-container">
      <header className="campuzzle-header">
        <h1 className="campuzzle-title">CamPuzzle Next</h1>
        <p className="campuzzle-subtitle">
          Snap a photo to build your custom puzzle
        </p>
      </header>

      <main className="campuzzle-card">
        {gameState === "PLAYING" && (
          <div className="timer-badge">
            <span className="timer-label">Elapsed Time</span>
            <span className="timer-value">{formatTime(time)}</span>
          </div>
        )}

        {gameState === "START" && (
          <div className="menu-layout">
            <div>
              <label className="input-label">Select Grid Level</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(Number(e.target.value))}
                className="select-dropdown"
              >
                <option value={3}>Easy (3 x 3)</option>
                <option value={4}>Medium (4 x 4)</option>
                <option value={5}>Hard (5 x 5)</option>
              </select>
            </div>
            <button
              onClick={() => setGameState("CAMERA")}
              className="btn-primary"
            >
              Launch Camera
            </button>
          </div>
        )}

        {gameState === "CAMERA" && (
          <CameraCapture
            onCapture={(imgData) => {
              setImage(imgData);
              setGameState("PLAYING");
            }}
          />
        )}

        {gameState === "PLAYING" && (
          <PuzzleBoard
            imageSrc={image}
            gridSize={difficulty}
            onWin={() => setGameState("WIN")}
          />
        )}

        {gameState === "WIN" && (
          <div className="win-screen">
            <h2 className="win-title">🎉 Puzzle Solved!</h2>
            <p className="win-stats">
              Final Time: <span className="win-time">{formatTime(time)}</span>
            </p>
            <p className="win-message">Excellent job matching the pieces up.</p>
            <button
              onClick={() => setGameState("START")}
              className="btn-primary"
            >
              Play Again
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
