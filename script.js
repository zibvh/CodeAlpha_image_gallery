const codLink = document.getElementById('codlink');
const othersLink = document.getElementById('others');
const closeBtn = document.getElementById('closeBtn');
const images = document.querySelectorAll('.image');
const fbox = document.getElementById('fbox');
const f = document.getElementById('f');


closeBtn.style.display = 'none';

//Show specific folder
function showFolder(folderName) {
  images.forEach(img => {
    const folder = img.dataset.folder;
    img.style.display = (folderName === 'all' || folder === folderName) ? 'flex' : 'none';
  });
}

// CODM button
codLink.addEventListener('click', () => {
  showFolder('codm');
  closeBtn.style.display = 'flex';
});

// OTHERS button
othersLink.addEventListener('click', () => {
  showFolder('others');
  closeBtn.style.display = 'flex';
});

// Close button (show all again)
closeBtn.addEventListener('click', () => {
  showFolder('all');
  closeBtn.style.display = 'none';
});

// Full image open/close
function openfullimg(pic) {
  fbox.style.display = 'flex';
  f.src = pic;
}

function closefullimg() {
  fbox.style.display = 'none';
}

