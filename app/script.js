import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';

const App = () => {
  const [status, setStatus] = useState('off');
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);

  const isOff = status === 'off';

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    const mm = minutes < 10 ? `0${minutes}` : minutes;
    const ss = seconds < 10 ? `0${seconds}` : seconds;

    return `${mm}:${ss}`;
  };

  const playBell = () => {
    const audio = new Audio('./sounds/bell.wav');
    audio.play();
  };

  const startTimer = () => {
    setTime(1200);
    setStatus('work');

    const interval = setInterval(() => {
      setTime(prevTime => {
        if (prevTime > 1) {
          return prevTime - 1;
        }

        playBell();

        setStatus(prevStatus => {
          if (prevStatus === 'work') {
            setTime(20);
            return 'rest';
          } else {
            setTime(1200);
            return 'work';
          }
        });

        return 0;
      });
    }, 1000);

    setTimer(interval);
  };

  const stopTimer = () => {
    clearInterval(timer);
    setTimer(null);
    setTime(0);
    setStatus('off');
  };

  const closeApp = () => {
    window.close();
  };

  const formattedTime = useMemo(() => formatTime(), [time]);

  return (
    <div>
      <h1>Protect your eyes</h1>

      {isOff && (
        <div>
          <p>
            According to optometrists in order to save your eyes, you should follow the 20/20/20.
            It means you should to rest your eyes every 20 minutes for 20 seconds by looking more than 20 feet away.
          </p>
          <p>This app will help you track your time and inform you when it's time to rest.</p>
        </div>
      )}

      {status === 'work' && <img src="./images/work.png" alt="work" />}
      {status === 'rest' && <img src="./images/rest.png" alt="rest" />}

      {!isOff && (
        <div className="timer">
          {formattedTime}
        </div>
      )}

      {isOff && <button className="btn" onClick={startTimer}>Start</button>}
      {!isOff && <button className="btn" onClick={stopTimer}>Stop</button>}
      <button className="btn btn-close" onClick={closeApp}>X</button>
    </div>
  );
};

const container = document.querySelector('#app');
const root = createRoot(container);

root.render(<App />);