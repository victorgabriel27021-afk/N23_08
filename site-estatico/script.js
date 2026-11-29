
document.addEventListener("DOMContentLoaded", () => {
  // CONTADOR DO NOSSO TEMPO JUNTOS
  const startDate = new Date("2022-08-23T00:00:00");

  function updateCounter() {
    const now = new Date();

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
      months--;

      const previousMonth = new Date(
        now.getFullYear(),
        now.getMonth(),
        0
      );

      days += previousMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const diff = now - new Date(
      startDate.getFullYear() + years,
      startDate.getMonth() + months,
      startDate.getDate()
    );

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(
      (diff % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor(
      (diff % (1000 * 60)) / 1000
    );

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
  }

  updateCounter();
  setInterval(updateCounter, 1000);


  // ANIMAÇÕES AO ROLAR A PÁGINA
  const elements = document.querySelectorAll(
    ".story-section, .story-transition, .story-final"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, {
    threshold: 0.15
  });

  elements.forEach((element) => {
    observer.observe(element);
  });
});
