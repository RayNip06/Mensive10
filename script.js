
/* =========================
   ANIMASI HATI
========================= */

const hearts = document.querySelector('.floating-hearts');

if (hearts) {

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement('span');

        heart.textContent = '♡';

        heart.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            color: #d99aa5;
            opacity: .22;
            font-size: ${12 + Math.random() * 18}px;
            pointer-events: none;
            z-index: 0;
            animation: float ${5 + Math.random() * 6}s ease-in-out infinite alternate;
        `;

        hearts.appendChild(heart);

    }

}


/* =========================
   ANIMASI FLOAT
========================= */

const style = document.createElement('style');

style.textContent = `
    @keyframes float {
        from {
            transform: translateY(0) rotate(-10deg);
        }

        to {
            transform: translateY(-25px) rotate(12deg);
        }
    }
`;

document.head.appendChild(style);


/* =========================
   PENGATURAN LAGU YOUTUBE
========================= */

const song = {

    title: 'Perfect',

    artist: 'Ed Sheeran',

    youtubeUrl: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g'

};


/* =========================
   THUMBNAIL OTOMATIS
========================= */

const youtubeLink = document.getElementById('youtubeLink');

const youtubeThumbnail = document.getElementById('youtubeThumbnail');

const songTitle = document.getElementById('songTitle');

const songArtist = document.getElementById('songArtist');


if (youtubeLink && youtubeThumbnail) {

    try {

        const videoURL = new URL(song.youtubeUrl);

        let videoID = '';

        if (videoURL.hostname.includes('youtu.be')) {

            videoID = videoURL.pathname.slice(1);

        } else if (videoURL.pathname === '/watch') {

            videoID = videoURL.searchParams.get('v');

        } else if (videoURL.pathname.startsWith('/shorts/')) {

            videoID = videoURL.pathname.split('/')[2];

        } else if (videoURL.pathname.startsWith('/embed/')) {

            videoID = videoURL.pathname.split('/')[2];

        }


        if (videoID) {

            // Thumbnail otomatis dari YouTube
            youtubeThumbnail.src =
                `https://img.youtube.com/vi/${videoID}/hqdefault.jpg`;

            // Fallback jika thumbnail HQ tidak tersedia
            youtubeThumbnail.onerror = function () {

                this.onerror = null;

                this.src =
                    `https://img.youtube.com/vi/${videoID}/mqdefault.jpg`;

            };

            // Link menuju video
            youtubeLink.href = song.youtubeUrl;

        }


        // Judul lagu
        if (songTitle) {
            songTitle.textContent = song.title;
        }

        // Nama penyanyi
        if (songArtist) {
            songArtist.textContent = song.artist;
        }

    } catch (error) {

        console.error('Link YouTube tidak valid:', error);

    }

}
