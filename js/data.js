document.addEventListener("DOMContentLoaded", () => {
  const storedData = localStorage.getItem("user");
  const dataSpan = document.getElementById("data");

  if (storedData) {
    dataSpan.textContent = storedData;
  } else {
    dataSpan.textContent = "(no hay datos guardados)";
  }
});