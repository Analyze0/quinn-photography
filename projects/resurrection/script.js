const gallery = document.getElementById('gallery');
const loader = document.getElementById('loader');
const overlay = document.getElementById('overlay');
const previewImg = document.getElementById('preview-image');
const previewCaption = document.getElementById('preview-caption');
let galleryLoadIndex = 0;
let previewIndex = 0;
let loading = false;
const batchSize = 9;

const photoDescriptions = {
  '1.jpg': 'Staircase',
  '2.jpg': 'Sanctuary facing seats',
  '3.jpg': 'Sanctuary ceiling',
  '4.jpg': 'Main entrance',
  '5.jpg': 'Entrance to sanctuary',
  '6.jpg': 'Sanctuary balcony',
  '7.jpg': 'Sanctuary balcony facing altar',
  '8.jpg': 'Sanctuary',
  '9.jpg': 'Chapel',
  '10.jpg': 'Above sanctuary dome',
  '11.jpg': 'Roof'
};

const images = Array.from({ length: 11 }, (_, index) => `${index + 1}.jpg`);

for (let index = images.length - 1; index > 0; index--) {
  const randomIndex = Math.floor(Math.random() * (index + 1));
  [images[index], images[randomIndex]] = [images[randomIndex], images[index]];
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !overlay.hidden) {
    closePreview();
  } else if (event.key === 'ArrowRight' && !overlay.hidden) {
    navigatePreview(1);
  } else if (event.key === 'ArrowLeft' && !overlay.hidden) {
    navigatePreview(-1);
  }
});

document.getElementById('right-button').addEventListener('click', () => {
  navigatePreview(1);
});

document.getElementById('left-button').addEventListener('click', () => {
  navigatePreview(-1);
});

function closePreview() {
  overlay.hidden = true;
  previewImg.src = '';
  previewCaption.textContent = '';
  previewCaption.hidden = true;
  document.body.classList.remove('preview-open');
}

function showPreview(image, description) {
  previewIndex = images.indexOf(image.dataset.filename);
  previewImg.src = image.src;
  previewImg.alt = image.alt;
  previewCaption.textContent = description;
  previewCaption.hidden = !description;
  overlay.hidden = false;
  document.body.classList.add('preview-open');
}

function navigatePreview(direction) {
  if (overlay.hidden) return;

  const nextIndex = (previewIndex + direction + images.length) % images.length;
  const filename = images[nextIndex];
  const nextImage = gallery.querySelector(`img[data-filename="${filename}"]`);
  if (nextImage) {
    showPreview(nextImage, photoDescriptions[filename] || '');
  }
}

overlay.addEventListener('click', event => {
  if (event.target === overlay || event.target.closest('.overlay-close')) {
    closePreview();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !overlay.hidden) {
    closePreview();
  }
});

function loadNextBatch() {
  if (loading || galleryLoadIndex >= images.length) return;

  loading = true;
  loader.textContent = 'Loading photos…';
  const nextBatch = images.slice(galleryLoadIndex, galleryLoadIndex + batchSize);
  const imagePromises = nextBatch.map(filename => new Promise(resolve => {
    const image = new Image();
    const description = (photoDescriptions[filename] || '').trim();
    image.alt = description || 'plant2 project photograph';
    image.dataset.filename = filename;
    image.addEventListener('load', () => {
      image.classList.add('loaded');
      image.addEventListener('click', () => showPreview(image, description));
      resolve(image);
    }, { once: true });
    image.addEventListener('error', () => {
      console.error(`Could not load gallery image: ${filename}`);
      resolve(null);
    }, { once: true });
    image.src = `images/${encodeURIComponent(filename)}`;
  }));

  Promise.all(imagePromises).then(loadedImages => {
    const fragment = document.createDocumentFragment();
    loadedImages.filter(Boolean).forEach(image => fragment.appendChild(image));
    gallery.appendChild(fragment);
    galleryLoadIndex += nextBatch.length;
    loading = false;
    loader.textContent = galleryLoadIndex < images.length ? 'Scroll to load more photos' : 'All photos loaded';
    if (galleryLoadIndex < images.length && loader.getBoundingClientRect().top < window.innerHeight + 500) {
      loadNextBatch();
    }
  });
}

loadNextBatch();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      loadNextBatch();
    }
  }, { rootMargin: '500px' });
  observer.observe(loader);
} else {
  window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
      loadNextBatch();
    }
  });
}

document.addEventListener('contextmenu', event => event.preventDefault());