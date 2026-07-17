document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio của Phạm Văn Đạt đã  load xong!');
    alert('Chào mừng bạn đến với portfolio thật trên Internet của mình!');
    const lanternCarousel = document.getElementById('lantern-carousel');
    if (lanternCarousel) {
        lanternCarousel.addEventListener('mouseenter', () => {
            lanternCarousel.style.animationPlayState = 'paused';
        });
        lanternCarousel.addEventListener('mouseleave', () => {
            lanternCarousel.style.animationPlayState = 'running';
        });
    }
});