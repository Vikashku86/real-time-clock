setInterval(() => {
  const now = new Date();
  const time = now.toLocaleTimeString();
  document.getElementById("time").innerText = time;
}, 1000);
