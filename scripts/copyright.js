function updateCurrentYear() {
  const currentYear = new Date().getFullYear();

  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = currentYear;
  });
}

updateCurrentYear();