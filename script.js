function updateTime() {
  const now = new Date();

  // Get time components
  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();
  let ampm = h >= 12 ? "PM" : "AM";

  // Convert to 12-hour format
  h = h % 12;
  h = h ? h : 12; // if h is 0, make it 12

  // Add leading zeros to numbers less than 10
  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  // Update the UI
  document.getElementById("hours").innerText = h;
  document.getElementById("minutes").innerText = m;
  document.getElementById("seconds").innerText = s;
  document.getElementById("ampm").innerText = ampm;

  // Update Date
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  document.getElementById("date").innerText = now.toLocaleDateString(
    undefined,
    options
  );
}

// Run the function every second
setInterval(updateTime, 1000);

// Initialize immediately so there is no 1-second delay
updateTime();
