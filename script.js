function animate(el, props, duration, easing = "ease") {
  return new Promise(res => {
    el.animate(props, {
      duration,
      easing,
      fill: "forwards"
    }).onfinish = res;
  });
}

function silentReset() {
  const balls = ["ball1", "ball2", "ball3"];
  
  balls.forEach(id => {
    const ball = document.getElementById(id);

    ball.style.transition = "none";
    ball.style.opacity = 0;
    ball.style.transform = "translateY(0) scale(1)";
    void ball.offsetWidth; 
    ball.style.transition = "";
  });

  document.getElementById("completed").style.opacity = 0;
}

async function animateBall(id) {
  const ball = document.getElementById(id);

  // Fade in
  await animate(ball, [
    { opacity: 0 },
    { opacity: 1 }
  ], 500);

  // Float upward
  await animate(ball, [
    { transform: "translateY(0)" },
    { transform: "translateY(-60px)" }
  ], 800);

  // Soft scale
  await animate(ball, [
    { transform: "translateY(-60px) scale(1)" },
    { transform: "translateY(-60px) scale(1.25)" }
  ], 600);

  // Smooth fade-out
  await animate(ball, [
    { opacity: 1 },
    { opacity: 0 }
  ], 500);
}

async function runSequence() {
  silentReset();

  await animateBall("ball1");
  await animateBall("ball2");
  await animateBall("ball3");

  await animate(document.getElementById("completed"), [
    { opacity: 0 },
    { opacity: 1 }
  ], 800);
}

document.getElementById("start").addEventListener("click", runSequence);
