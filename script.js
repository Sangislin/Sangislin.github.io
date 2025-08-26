document.addEventListener('DOMContentLoaded', () => {
    // 這裡可以加入互動功能，例如：
    // 1. 圖片點擊放大功能 (Lightbox)
    // 2. 表單驗證
    // 3. 滾動動畫效果 (Scroll Reveal)
    
    // 範例：圖片點擊後在控制台顯示訊息
    const images = document.querySelectorAll('.gallery-img');
    images.forEach(img => {
        img.addEventListener('click', () => {
            console.log(`你點擊了圖片：${img.alt}`);
            // 未來可以在這裡加入圖片放大顯示的邏輯
        });
    });
});