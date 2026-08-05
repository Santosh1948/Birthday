import confetti from 'canvas-confetti';

export const fireConfetti = (options = {}) => {
  const defaults = {
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ffd6e8', '#e8d5f2', '#d4ecff', '#ffe5d4', '#f8a4c4', '#c9a8e0'],
  };

  confetti({ ...defaults, ...options });
};

export const fireCelebration = () => {
  const duration = 3000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#ffd6e8', '#e8d5f2', '#d4ecff', '#f8a4c4'],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#ffd6e8', '#e8d5f2', '#d4ecff', '#f8a4c4'],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();
};

export const fireFireworks = () => {
  const duration = 5000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 40,
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      origin: {
        x: Math.random(),
        y: Math.random() * 0.5,
      },
      colors: ['#ffd6e8', '#e8d5f2', '#d4ecff', '#ffe5d4', '#f8a4c4', '#c9a8e0', '#ffb899'],
    });

    if (Date.now() < end) {
      setTimeout(frame, 200);
    }
  };

  frame();
};

export const fireCakeCut = () => {
  fireConfetti({ particleCount: 120, spread: 100, origin: { y: 0.5 } });
  setTimeout(() => fireConfetti({ particleCount: 60, spread: 80, origin: { y: 0.4 } }), 300);
};
