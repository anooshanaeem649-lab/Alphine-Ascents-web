document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.slider');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const firstSlide = document.querySelector('.slide');
  const slideWidth = firstSlide ? firstSlide.offsetWidth + 15 : 0;

  if (slider && prevBtn && nextBtn && slideWidth) {
    nextBtn.addEventListener('click', () => { slider.scrollLeft += slideWidth; });
    prevBtn.addEventListener('click', () => { slider.scrollLeft -= slideWidth; });
  }

  function updateTime() {
    const date = document.getElementById('date');
    const time = document.getElementById('time');
    const now = new Date();
    if (date) date.textContent = now.toLocaleDateString();
    if (time) time.textContent = now.toLocaleTimeString();
  }

  if (document.getElementById('date') || document.getElementById('time')) {
    updateTime();
    window.setInterval(updateTime, 1000);
  }
});