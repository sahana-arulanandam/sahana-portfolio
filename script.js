const V = window.SITE_VERSION || '';

/* Append ?v=<SITE_VERSION> to local asset URLs so a version bump forces fresh fetches. */
function versioned(url) {
    if (!url || /^(https?:)?\/\//.test(url) || url.startsWith('#') || url.startsWith('mailto:')) return url;
    return url + (url.includes('?') ? '&' : '?') + 'v=' + encodeURIComponent(V);
}

document.querySelectorAll('img[src]').forEach((el) => {
    el.setAttribute('src', versioned(el.getAttribute('src')));
});
document.querySelectorAll('a[href^="assets/"]').forEach((el) => {
    el.setAttribute('href', versioned(el.getAttribute('href')));
});
document.querySelectorAll('[data-preview]').forEach((el) => {
    el.dataset.preview = versioned(el.dataset.preview);
});
document.querySelectorAll('[data-video]').forEach((el) => {
    el.dataset.video = versioned(el.dataset.video);
});

const preview = document.getElementById('floatingPreview');
const previewImage = document.getElementById('previewImage');
const previewVideo = document.getElementById('previewVideo');

const thumbs = document.querySelectorAll('.media-thumb');

thumbs.forEach((thumb) => {

    thumb.addEventListener('mouseenter', () => {

        if (thumb.dataset.video) {

            preview.classList.add('is-video');
            previewVideo.src = thumb.dataset.video;
            previewVideo.currentTime = 0;
            previewVideo.play().catch(() => {});

        } else {

            preview.classList.remove('is-video');
            previewImage.src = thumb.dataset.preview;

        }

        preview.classList.add('visible');

    });

    thumb.addEventListener('mousemove', (e) => {

        const previewWidth = 440;
        const previewHeight = preview.offsetHeight || 260;

        let left = e.clientX + 28;
        let top = e.clientY - 180;

        /* prevent overflow right */

        if (left + previewWidth > window.innerWidth - 30) {

            left = e.clientX - previewWidth - 28;

        }

        /* prevent overflow bottom, then top */

        if (top + previewHeight > window.innerHeight - 20) {

            top = window.innerHeight - previewHeight - 20;

        }

        if (top < 20) {

            top = 20;

        }

        preview.style.left = `${left}px`;
        preview.style.top = `${top}px`;

    });

    thumb.addEventListener('mouseleave', () => {

        preview.classList.remove('visible');
        previewVideo.pause();

    });

});

/* Click a video thumbnail to open it larger; click outside the video (or press Esc) to close. */

const lightbox = document.getElementById('videoLightbox');
const lightboxVideo = document.getElementById('lightboxVideo');
const lightboxImage = document.getElementById('lightboxImage');

function closeLightbox() {
    lightbox.classList.remove('open', 'show-image', 'show-video');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
}

thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
        preview.classList.remove('visible');
        previewVideo.pause();

        if (thumb.dataset.video) {
            lightbox.classList.add('show-video');
            lightboxVideo.src = thumb.dataset.video;
            lightboxVideo.play().catch(() => {});
        } else {
            lightbox.classList.add('show-image');
            lightboxImage.src = thumb.dataset.preview;
        }

        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
    });
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});
