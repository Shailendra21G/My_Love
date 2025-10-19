const fileInput = document.getElementById('fileInput');
const gallery = document.getElementById('gallery');
const generateQR = document.getElementById('generateQR');
const qrDiv = document.getElementById('qrcode');

// Step 1: Show uploaded photos
fileInput.addEventListener('change', () => {
  gallery.innerHTML = '';
  const files = Array.from(fileInput.files);
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.src = e.target.result;
      gallery.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
});

// Step 2: Generate QR for current page
generateQR.addEventListener('click', () => {
  qrDiv.innerHTML = '';
  new QRCode(qrDiv, {
    text: window.location.href,
    width: 200,
    height: 200
  });
  alert("✅ QR code created! Scan to open this page.");
});
