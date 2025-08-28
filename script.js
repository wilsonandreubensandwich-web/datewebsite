document.addEventListener('DOMContentLoaded', () => {
  // ---------- INDEX: typewriter + enable button ----------
  const typeEl = document.getElementById('typewriter');
  const goBtn = document.getElementById('goButton');

  if (typeEl) {
    const text = "Hiiii baby💗\nIt's been such an amazing year with you, I have a little question😋";
    let i = 0;
    typeEl.textContent = '';
    const speed = 45; // ms per char

    function type() {
      if (i < text.length) {
        const ch = text.charAt(i);
        typeEl.textContent += ch;
        i++;
        setTimeout(type, speed);
      } else {
        if (goBtn) {
          goBtn.disabled = false;
          goBtn.classList.add('visible');
        }
      }
    }
    type();
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        window.location.href = 'ask.html';
      });
    }
  }

  // ---------- ASK page: yes/no logic ----------
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');

  if (yesBtn && noBtn) {
    let phrases = [
      "Reaallyy?",
      "Are you suree?",
      "Come on",
      "Pleaseeee",
      "Okay fine YES"
    ];
    let index = 0;

    noBtn.addEventListener('click', () => {
      // Change Yes button text
      if (index < phrases.length) {
        yesBtn.textContent = phrases[index];
        index++;
      }

      // Wiggle Yes button
      yesBtn.animate([
        { transform: 'scale(1) translateX(0)' },
        { transform: 'scale(1.1) translateX(-6px)' },
        { transform: 'scale(1.1) translateX(6px)' },
        { transform: 'scale(1) translateX(0)' }
      ], { duration: 350, easing: 'ease-out' });

      // Move No button randomly
      const randomX = Math.floor(Math.random() * 200) - 100;
      const randomY = Math.floor(Math.random() * 120) - 60;
      noBtn.style.position = "relative";
      noBtn.style.left = randomX + "px";
      noBtn.style.top = randomY + "px";
    });

    yesBtn.addEventListener('click', () => {
      yesBtn.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.1)' },
        { transform: 'scale(1)' }
      ], { duration: 200 });
      setTimeout(() => window.location.href = 'venue.html', 200);
    });
  }

  // ---------- Floating hearts background ----------
  const heartsContainer = document.getElementById('hearts-container');
  if (heartsContainer) {
    setInterval(() => {
      const heart = document.createElement('div');
      heart.classList.add('heart');

      // Randomly pick a heart emoji
      const emojis = ['💖','💕','💗','❤️','💞'];
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

      // Random position + size
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = (Math.random() * 20 + 15) + "px";

      heartsContainer.appendChild(heart);

      // Remove after animation
      setTimeout(() => {
        heart.remove();
      }, 6000);
    }, 700);
  }
});
