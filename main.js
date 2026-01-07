window.onload = () => {
  document.body.classList.remove("container");

  const music = document.getElementById("bg-music");
  if (music) {
    music.volume = 0.8;
    music.play().catch(() => {
      document.body.addEventListener(
        "click",
        () => music.play(),
        { once: true }
      );
    });
  }
};
