export const videoPlayerStyles = `
  :root {
    --primary: #9900ff;
    --bg: linear-gradient(135deg, #220948, #000);
    --text: #fff;
    --font-main: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: var(--font-main);
  }

  .hbo-player-container {
    display: flex;
    height: 100vh;
    overflow: hidden;
    background: #000;
  }

  /* --- SIDEBAR --- */
  .sidebar {
    width: 220px;
    background: #1a1a1a;
    padding: 20px;
    border-right: 1px solid #333;
    display: flex;
    flex-direction: column;
    gap: 15px;
    z-index: 10;
    overflow-y: auto;
    transition: transform 0.3s ease;
  }

  .sidebar h2 {
    font-size: 1rem;
    color: #777;
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .sidebar h3 {
    font-size: 0.9rem;
    color: #666;
    margin-top: 15px;
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .btn-platform {
    padding: 15px;
    border: none;
    cursor: pointer;
    border-radius: 8px;
    font-weight: bold;
    text-align: left;
    transition: 0.3s;
    display: flex;
    align-items: center;
    gap: 10px;
    opacity: 0.6;
    background: linear-gradient(135deg, #220948, #000);
    color: #fff;
    border-left: 4px solid #9900ff;
  }

  .btn-platform:hover {
    opacity: 1;
    transform: translateX(5px);
  }

  .btn-platform.active {
    opacity: 1;
    box-shadow: 0 0 15px rgba(153, 0, 255, 0.4);
  }

  .btn-video {
    padding: 12px;
    border: none;
    cursor: pointer;
    border-radius: 6px;
    font-weight: 500;
    text-align: left;
    transition: 0.3s;
    background: rgba(153, 0, 255, 0.1);
    color: #fff;
    border-left: 3px solid #9900ff;
    opacity: 0.7;
    font-size: 0.85rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .btn-video:hover {
    opacity: 1;
    transform: translateX(3px);
  }

  .btn-video.active {
    opacity: 1;
    background: rgba(153, 0, 255, 0.3);
    box-shadow: 0 0 10px rgba(153, 0, 255, 0.3);
  }

  /* --- MAIN PLAYER AREA --- */
  .main-content {
    flex: 1;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #220948, #000);
  }

  .player-wrapper {
    position: relative;
    width: 90%;
    max-width: 1000px;
    aspect-ratio: 16/9;
    background: black;
    box-shadow: 0 0 50px rgba(0,0,0,0.5);
    overflow: hidden;
    border: 1px solid #333;
  }

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    cursor: pointer;
  }

  .controls-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 20px;
    background: linear-gradient(to top, rgba(34, 9, 72, 0.95), transparent);
    opacity: 0;
    transition: opacity 0.3s;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .player-wrapper:hover .controls-overlay {
    opacity: 1;
  }

  .progress-container {
    width: 100%;
    height: 5px;
    background: rgba(255,255,255,0.3);
    cursor: pointer;
    position: relative;
    border-radius: 5px;
    transition: height 0.2s;
  }

  .progress-container:hover {
    height: 8px;
  }

  .progress-bar {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, #5312a0, #9f50ff);
    position: relative;
    border-radius: 5px;
    transition: width 0.1s linear;
    box-shadow: 0 0 10px rgba(159, 80, 255, 0.6);
  }

  .time-display {
    color: #aaa;
    font-size: 0.8rem;
    padding: 0 10px;
  }

  .controls-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 5px;
  }

  .left-controls, .right-controls {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-wrap: wrap;
  }

  .control-btn {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
    opacity: 0.9;
    position: relative;
  }

  .control-btn:hover {
    opacity: 1;
    transform: scale(1.1);
    color: #9f50ff;
  }

  .volume-control {
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .volume-slider {
    width: 80px;
    height: 30px;
    background: transparent;
    border-radius: 2px;
    cursor: pointer;
    transition: opacity 0.3s ease;
    overflow: visible;
    position: relative;
    display: flex;
    align-items: center;
  }

  .volume-slider input {
    width: 100%;
    height: 4px;
    cursor: pointer;
    appearance: none;
    background: rgba(255,255,255,0.3);
    border: none;
    padding: 0;
    border-radius: 2px;
  }

  .volume-slider input::-webkit-slider-runnable-track {
    width: 100%;
    height: 4px;
    background: rgba(255,255,255,0.3);
    border-radius: 2px;
  }

  .volume-slider input::-webkit-slider-thumb {
    appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #9f50ff;
    cursor: pointer;
    box-shadow: 0 0 8px rgba(159, 80, 255, 0.9);
    margin-top: -5px;
  }

  .volume-slider input::-moz-range-track {
    width: 100%;
    height: 4px;
    background: rgba(255,255,255,0.3);
    border-radius: 2px;
  }

  .volume-slider input::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #9f50ff;
    cursor: pointer;
    border: none;
    box-shadow: 0 0 8px rgba(159, 80, 255, 0.9);
  }

  .volume-slider input::-webkit-slider-thumb:hover {
    transform: scale(1.2);
    box-shadow: 0 0 12px rgba(159, 80, 255, 1);
  }

  .volume-slider input::-moz-range-thumb:hover {
    transform: scale(1.2);
    box-shadow: 0 0 12px rgba(159, 80, 255, 1);
  }

  .dropdown-menu {
    position: absolute;
    bottom: 60px;
    right: 0;
    background: rgba(34, 9, 72, 0.95);
    border: 1px solid #9900ff;
    border-radius: 8px;
    overflow: hidden;
    min-width: 150px;
    z-index: 20;
    box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.5);
  }

  .dropdown-menu button {
    width: 100%;
    padding: 12px 15px;
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    text-align: left;
    transition: 0.2s;
    font-size: 0.9rem;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }

  .dropdown-menu button:last-child {
    border-bottom: none;
  }

  .dropdown-menu button:hover {
    background: rgba(159, 80, 255, 0.2);
    padding-left: 20px;
  }

  .dropdown-menu button.active {
    color: #9f50ff;
    background: rgba(159, 80, 255, 0.1);
  }

  .video-meta {
    position: absolute;
    top: 20px;
    left: 20px;
    opacity: 0;
    transition: 0.3s;
  }

  .player-wrapper:hover .video-meta {
    opacity: 1;
  }

  .video-meta h1 {
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: -1px;
    text-shadow: 2px 2px 4px #000;
    font-size: 1.8rem;
  }

  .video-meta p {
    font-size: 0.9rem;
    color: #aaa;
    text-shadow: 1px 1px 2px #000;
  }

  .menu-toggle {
    display: none;
    position: fixed;
    top: 20px;
    left: 20px;
    z-index: 100;
    background: rgba(153, 0, 255, 0.8);
    border: none;
    color: white;
    padding: 10px 15px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 24px;
    transition: 0.3s;
  }

  .menu-toggle:hover {
    background: rgba(153, 0, 255, 1);
  }

  @media (max-width: 768px) {
    .menu-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .sidebar {
      position: fixed;
      left: 0;
      top: 0;
      height: 100vh;
      width: 220px;
      transform: translateX(-100%);
      box-shadow: 2px 0 15px rgba(0,0,0,0.8);
    }

    .sidebar.open {
      transform: translateX(0);
    }

    .hbo-player-container {
      flex-direction: column;
    }

    .main-content {
      flex: 1;
      padding-top: 50px;
    }

    .player-wrapper {
      width: 100%;
      max-width: 100%;
      aspect-ratio: 16/9;
    }

    .video-meta h1 {
      font-size: 1.2rem;
    }

    .controls-overlay {
      padding: 15px;
      gap: 8px;
    }

    .controls-row {
      gap: 10px;
    }

    .left-controls, .right-controls {
      gap: 10px;
    }

    .volume-slider {
      width: 60px;
    }

    .dropdown-menu {
      min-width: 120px;
    }

    .dropdown-menu button {
      padding: 10px 12px;
      font-size: 0.8rem;
    }
  }

  @media (max-width: 480px) {
    .player-wrapper {
      border: none;
    }

    .video-meta h1 {
      font-size: 1rem;
    }

    .video-meta p {
      font-size: 0.75rem;
    }

    .controls-overlay {
      padding: 12px;
    }

    .left-controls, .right-controls {
      gap: 8px;
    }

    .volume-slider {
      width: 50px;
    }

    .time-display {
      font-size: 0.7rem;
    }
  }
`;
