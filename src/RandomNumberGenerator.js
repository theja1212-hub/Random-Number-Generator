import { useState } from 'react';
import './RandomNumberGenerator.css';

export default function RandomNumberGenerator() {
  // State to store the random number
  const [randomNumber, setRandomNumber] = useState(null);
  
  // State to control animation
  const [isAnimating, setIsAnimating] = useState(false);
  
  // State for rolling animation digits
  const [rollingDigits, setRollingDigits] = useState([0, 0, 0]);
  
  // State for score/streak
  const [streak, setStreak] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Function to play arcade sound effect
  const playArcadeSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create a more complex arcade-style sound
    const oscillator1 = audioContext.createOscillator();
    const oscillator2 = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator1.connect(gainNode);
    oscillator2.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Arcade game sound frequencies
    oscillator1.frequency.value = 880;
    oscillator2.frequency.value = 1320;
    oscillator1.type = 'square';
    oscillator2.type = 'square';
    
    // Volume envelope for retro effect
    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator1.start(audioContext.currentTime);
    oscillator2.start(audioContext.currentTime);
    oscillator1.stop(audioContext.currentTime + 0.3);
    oscillator2.stop(audioContext.currentTime + 0.3);
  };

  // Function to play winning sound
  const playWinSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const frequencies = [523, 659, 784, 1047]; // C, E, G, C (victory chord)
    
    frequencies.forEach((freq, index) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = freq;
      oscillator.type = 'sine';
      
      const startTime = audioContext.currentTime + (index * 0.1);
      gainNode.gain.setValueAtTime(0.15, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.4);
    });
  };

  // Slot machine style rolling effect
  const rollDigits = () => {
    let rollCount = 0;
    const rollInterval = setInterval(() => {
      setRollingDigits([
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10)
      ]);
      rollCount++;
      
      if (rollCount > 15) {
        clearInterval(rollInterval);
      }
    }, 50);
  };

  // Function to generate random number
  const generateRandomNumber = () => {
    playArcadeSound();
    setIsAnimating(true);
    rollDigits();
    
    // Generate number after rolling animation
    setTimeout(() => {
      const newNumber = Math.floor(Math.random() * 100) + 1;
      setRandomNumber(newNumber);
      setIsAnimating(false);
      
      // Update streak and high score
      const newStreak = streak + 1;
      setStreak(newStreak);
      
      if (newStreak > highScore) {
        setHighScore(newStreak);
        playWinSound();
      }
    }, 800);
  };

  // Reset game
  const resetGame = () => {
    setRandomNumber(null);
    setStreak(0);
    playArcadeSound();
  };

  return (
    <div className="gaming-container">
      {/* Animated background particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}></div>
        ))}
      </div>

      <div className="arcade-cabinet">
        {/* Arcade screen header */}
        <div className="screen-header">
          <div className="header-lights">
            <span className="light red"></span>
            <span className="light yellow"></span>
            <span className="light green"></span>
          </div>
          <h1 className="game-title">
            <span className="neon-text">RANDOM</span>
            <span className="neon-text-alt">JACKPOT</span>
          </h1>
          <div className="header-lights">
            <span className="light green"></span>
            <span className="light yellow"></span>
            <span className="light red"></span>
          </div>
        </div>

        {/* Score board */}
        <div className="scoreboard">
          <div className="score-item">
            <span className="score-label">STREAK</span>
            <span className="score-value">{streak.toString().padStart(3, '0')}</span>
          </div>
          <div className="score-item">
            <span className="score-label">HIGH SCORE</span>
            <span className="score-value highlight">{highScore.toString().padStart(3, '0')}</span>
          </div>
        </div>

        {/* Main display screen */}
        <div className="game-screen">
          <div className="screen-border">
            <div className="display-content">
              {randomNumber === null ? (
                <div className="start-screen">
                  <div className="pixel-icon">🎮</div>
                  <p className="start-text">PRESS START</p>
                  <p className="start-subtext">Insert Coin to Begin</p>
                  <div className="blink-cursor">▶</div>
                </div>
              ) : (
                <div className="number-display">
                  {isAnimating ? (
                    <div className="slot-machine">
                      <div className="slot-digit slot-1">{rollingDigits[0]}</div>
                      <div className="slot-digit slot-2">{rollingDigits[1]}</div>
                      <div className="slot-digit slot-3">{rollingDigits[2]}</div>
                    </div>
                  ) : (
                    <>
                      <div className="result-number">{randomNumber}</div>
                      <div className="result-effects">
                        <span className="star star-1">⭐</span>
                        <span className="star star-2">⭐</span>
                        <span className="star star-3">⭐</span>
                        <span className="star star-4">⭐</span>
                      </div>
                      <div className="result-label">WINNER!</div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Range info with retro style */}
        <div className="range-display">
          <span className="range-bracket">[</span>
          <span className="range-text">RANGE: 1-100</span>
          <span className="range-bracket">]</span>
        </div>

        {/* Control panel */}
        <div className="control-panel">
          <button 
            className="arcade-button start-button" 
            onClick={generateRandomNumber}
            disabled={isAnimating}
          >
            <span className="button-inner">
              <span className="button-icon">🎲</span>
              <span className="button-text">
                {isAnimating ? 'ROLLING...' : 'START'}
              </span>
            </span>
          </button>
          
          <button 
            className="arcade-button reset-button" 
            onClick={resetGame}
            disabled={isAnimating}
          >
            <span className="button-inner">
              <span className="button-icon">🔄</span>
              <span className="button-text">RESET</span>
            </span>
          </button>
        </div>

        {/* Power indicator */}
        <div className="power-indicator">
          <div className="power-light"></div>
          <span className="power-text">POWER ON</span>
        </div>
      </div>

      {/* Footer with retro credits */}
      <div className="game-footer">
        <p className="credits">🕹️ ARCADE EDITION | PRESS START TO PLAY 🕹️</p>
      </div>
    </div>
  );
}