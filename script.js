
const textElement = document.getElementById("typing-text");
const textContent = "HI, I'M! KENN";
let index = 0;

function typeWriter() {
    if (index < textContent.length) {
        if (textContent.substring(index, index ,+ 4) === "KENN") {
            textElement.innerHTML +=`<span style="color: #a8d5e2;">${textContent.charAt(index)}</span>`;
        } else {
            textElement.innerHTML += textContent.charAt(index);
        }
        
        index++;
        setTimeout(typeWriter, 300); // Kecepatan mengetik (ms)
    } else {
        // Jika ingin mengulang dari awal setelah selesai:
    }
}

// Jalankan fungsi saat halaman dimuat
window.onload = typeWriter;

// Fungsi untuk menjalankan animasi progress bar
function animateProgressBars() {
    const bars = document.querySelectorAll('.bar-fill');
    
    bars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-width');
        bar.style.width = targetWidth;
    });
}

// Tambahkan ke fungsi window.onload yang sudah ada sebelumnya
window.addEventListener('load', () => {
    // Jalankan efek mengetik (dari kode sebelumnya)
    if (typeof typeWriter === "function") typeWriter();
    
    // Jalankan animasi bar
    setTimeout(animateProgressBars, 500); 
});