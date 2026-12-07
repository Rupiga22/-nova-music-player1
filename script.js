/* =========================================================
   NOVA MUSIC PLAYER — COMPLETE APPLICATION ENGINE
   Version: 1.0.0
========================================================= */

"use strict";

/* =========================================================
   1. DOM ELEMENTS
========================================================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const audio = $("#audioPlayer");

const elements = {
    sidebar: $("#sidebar"),
    menuToggle: $("#menuToggle"),

    searchInput: $("#searchInput"),

    quickPicks: $("#quickPicks"),
    trendingSongs: $("#trendingSongs"),
    songList: $("#songList"),

    discoverSongs: $("#discoverSongs"),
    librarySongs: $("#librarySongs"),
    favoriteSongs: $("#favoriteSongs"),
    recentSongs: $("#recentSongs"),
    searchResults: $("#searchResults"),

    playlistList: $("#playlistList"),

    playerArtwork: $("#playerArtwork"),
    playerTitle: $("#playerTitle"),
    playerArtist: $("#playerArtist"),

    playPauseBtn: $("#playPauseBtn"),
    previousBtn: $("#previousBtn"),
    nextBtn: $("#nextBtn"),
    shuffleBtn: $("#shuffleBtn"),
    repeatBtn: $("#repeatBtn"),

    progressBar: $("#progressBar"),
    currentTime: $("#currentTime"),
    duration: $("#duration"),

    volumeSlider: $("#volumeSlider"),

    favoriteBtn: $("#playerFavoriteBtn"),

    queuePanel: $("#queuePanel"),
    queueList: $("#queueList"),

    toastContainer: $("#toastContainer"),

    themeToggle: $("#themeToggle"),

    profileModal: $("#profileModal"),
    playlistModal: $("#playlistModal"),

    profileName: $("#profileName"),
    playlistNameInput: $("#playlistNameInput")
};


/* =========================================================
   2. MUSIC DATABASE
========================================================= */

/*
   These are demo audio tracks.
   SoundHelix provides sample audio files for testing.
*/

const songs = [
    {
        id: 1,
        title: "Dreams",
        artist: "NOVA Sounds",
        album: "Midnight Dreams",
        category: "Chill",
        duration: "6:13",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 2,
        title: "Electric Nights",
        artist: "Neon Waves",
        album: "After Hours",
        category: "Electronic",
        duration: "5:31",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 3,
        title: "Golden Hour",
        artist: "Luna",
        album: "Golden Memories",
        category: "Pop",
        duration: "5:03",
        cover: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 4,
        title: "Ocean Blue",
        artist: "The Waves",
        album: "Deep Blue",
        category: "Chill",
        duration: "5:02",
        cover: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: 5,
        title: "Neon Lights",
        artist: "Cyber Soul",
        album: "Digital Dreams",
        category: "Electronic",
        duration: "5:12",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        id: 6,
        title: "Moonlight",
        artist: "Aria",
        album: "Silent Skies",
        category: "Classical",
        duration: "5:28",
        cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        id: 7,
        title: "Heartbeat",
        artist: "The Echoes",
        album: "Frequency",
        category: "Pop",
        duration: "5:18",
        cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        id: 8,
        title: "Starlight",
        artist: "Nova Sky",
        album: "Beyond",
        category: "Chill",
        duration: "5:10",
        cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    },
    {
        id: 9,
        title: "Gravity",
        artist: "Motion",
        album: "New Dimensions",
        category: "Electronic",
        duration: "5:44",
        cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
    },
    {
        id: 10,
        title: "Serenity",
        artist: "Aurelia",
        album: "Peaceful",
        category: "Classical",
        duration: "5:24",
        cover: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
    },
    {
        id: 11,
        title: "Afterglow",
        artist: "Velvet",
        album: "Midnight",
        category: "Pop",
        duration: "5:16",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
    },
    {
        id: 12,
        title: "Infinity",
        artist: "Skyline",
        album: "Infinite",
        category: "Electronic",
        duration: "5:35",
        cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
    }
];


/* =========================================================
   3. APPLICATION STATE
========================================================= */

const STORAGE_KEY = "nova_music_application_v1";

const defaultState = {
    favorites: [],
    recent: [],
    playlists: [],
    currentSong: null,
    queue: [],
    profileName: "Music Lover",
    theme: "dark",
    volume: 70,
    shuffle: false,
    repeat: "off"
};

function loadState() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (!saved || typeof saved !== "object") {
            return { ...defaultState };
        }

        return {
            ...defaultState,
            ...saved,
            favorites: Array.isArray(saved.favorites) ? saved.favorites : [],
            recent: Array.isArray(saved.recent) ? saved.recent : [],
            playlists: Array.isArray(saved.playlists) ? saved.playlists : [],
            queue: Array.isArray(saved.queue) ? saved.queue : []
        };

    } catch (error) {
        console.error("Storage loading failed:", error);
        return { ...defaultState };
    }
}

let state = loadState();

let currentSong = null;
let currentIndex = -1;

let isPlaying = false;
let isSeeking = false;

let activeCategory = "All";
let activePage = "home";

let queueIndex = 0;


/* =========================================================
   4. STORAGE
========================================================= */

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            ...state,
            currentSong: currentSong ? currentSong.id : null,
            volume: audio.volume * 100
        }));
    } catch (error) {
        console.error("Storage save failed:", error);
        showToast("Unable to save data on this device.");
    }
}


/* =========================================================
   5. UTILITIES
========================================================= */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getSong(id) {
    return songs.find(song => song.id === Number(id));
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function showToast(message) {
    if (!elements.toastContainer) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;

    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2800);
}

function isFavorite(id) {
    return state.favorites.includes(Number(id));
}


/* =========================================================
   6. SONG CARD GENERATOR
========================================================= */

function createMusicCard(song) {
    return `
        <article class="music-card">

            <div class="music-card-art">

                <img
                    src="${escapeHTML(song.cover)}"
                    alt="${escapeHTML(song.title)} artwork"
                    loading="lazy"
                >

                <button
                    class="card-play"
                    data-action="play"
                    data-id="${song.id}"
                    aria-label="Play ${escapeHTML(song.title)}"
                >▶</button>

            </div>

            <h3>${escapeHTML(song.title)}</h3>

            <p>${escapeHTML(song.artist)}</p>

        </article>
    `;
}


/* =========================================================
   7. TRACK ROW GENERATOR
========================================================= */

function createTrackRow(song, index) {
    const liked = isFavorite(song.id);

    return `
        <div class="track-row ${currentSong?.id === song.id ? "playing" : ""}">

            <span class="track-number">${index + 1}</span>

            <div class="track-info">

                <img
                    src="${escapeHTML(song.cover)}"
                    alt=""
                    loading="lazy"
                >

                <div>
                    <h4>${escapeHTML(song.title)}</h4>
                    <p>${escapeHTML(song.artist)}</p>
                </div>

            </div>

            <span class="track-album">${escapeHTML(song.album)}</span>

            <span class="track-duration">${escapeHTML(song.duration)}</span>

            <button
                class="${liked ? "liked" : ""}"
                data-action="favorite"
                data-id="${song.id}"
                aria-label="Toggle favorite"
            >${liked ? "♥" : "♡"}</button>

        </div>
    `;
}


/* =========================================================
   8. RENDER HOME
========================================================= */

function renderHome() {
    if (elements.quickPicks) {
        elements.quickPicks.innerHTML = songs.slice(0, 4)
            .map(song => `
                <div class="quick-pick">

                    <img src="${escapeHTML(song.cover)}" alt="" loading="lazy">

                    <div class="quick-pick-info">
                        <h4>${escapeHTML(song.title)}</h4>
                        <p>${escapeHTML(song.artist)}</p>
                    </div>

                    <button
                        data-action="play"
                        data-id="${song.id}"
                    >▶</button>

                </div>
            `).join("");
    }

    if (elements.trendingSongs) {
        elements.trendingSongs.innerHTML = songs.slice(4, 8)
            .map(createMusicCard).join("");
    }

    if (elements.songList) {
        elements.songList.innerHTML = songs
            .map(createTrackRow).join("");
    }
}


/* =========================================================
   9. DISCOVER
========================================================= */

function renderDiscover() {
    if (!elements.discoverSongs) return;

    const filtered = activeCategory === "All"
        ? songs
        : songs.filter(song => song.category === activeCategory);

    elements.discoverSongs.innerHTML = filtered.length
        ? filtered.map(createMusicCard).join("")
        : `<div class="empty-state">No songs found.</div>`;
}


/* =========================================================
   10. LIBRARY
========================================================= */

function renderLibrary() {
    if (!elements.librarySongs) return;

    elements.librarySongs.innerHTML = songs
        .map(createMusicCard).join("");
}


/* =========================================================
   11. FAVORITES
========================================================= */

function renderFavorites() {
    if (!elements.favoriteSongs) return;

    const favorites = songs.filter(song =>
        state.favorites.includes(song.id)
    );

    elements.favoriteSongs.innerHTML = favorites.length
        ? favorites.map(createMusicCard).join("")
        : `<div class="empty-state">♡ No favorite songs yet. Add some songs!</div>`;
}


/* =========================================================
   12. RECENTLY PLAYED
========================================================= */

function renderRecent() {
    if (!elements.recentSongs) return;

    const recentSongs = state.recent
        .map(getSong)
        .filter(Boolean);

    elements.recentSongs.innerHTML = recentSongs.length
        ? recentSongs.map(createMusicCard).join("")
        : `<div class="empty-state">Your listening history will appear here.</div>`;
}


/* =========================================================
   13. SEARCH ENGINE
========================================================= */

function searchSongs(query) {
    const term = query.trim().toLowerCase();

    if (!term) {
        showPage("home");
        return;
    }

    const results = songs.filter(song => {
        return [
            song.title,
            song.artist,
            song.album,
            song.category
        ].some(value => value.toLowerCase().includes(term));
    });

    if (elements.searchDescription) {
        elements.searchDescription.textContent =
            `${results.length} result(s) for "${query}"`;
    }

    if (elements.searchResults) {
        elements.searchResults.innerHTML = results.length
            ? results.map(createMusicCard).join("")
            : `<div class="empty-state">No matching songs found.</div>`;
    }

    showPage("search");
}

if (elements.searchInput) {
    elements.searchInput.addEventListener("input", event => {
        searchSongs(event.target.value);
    });
}


/* =========================================================
   14. PAGE NAVIGATION
========================================================= */

const pageMap = {
    home: "homePage",
    discover: "discoverPage",
    library: "libraryPage",
    favorites: "favoritesPage",
    recent: "recentPage",
    search: "searchPage"
};

function showPage(page) {
    const target = pageMap[page];

    if (!target) return;

    $$(".page").forEach(section => {
        section.classList.remove("active");
    });

    const pageElement = document.getElementById(target);

    if (pageElement) {
        pageElement.classList.add("active");
    }

    $$(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    activePage = page;

    if (page === "favorites") renderFavorites();
    if (page === "recent") renderRecent();
    if (page === "library") renderLibrary();
    if (page === "discover") renderDiscover();

    if (elements.sidebar) {
        elements.sidebar.classList.remove("open");
    }
}

$$(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

$$("[data-page]").forEach(button => {
    if (button.classList.contains("nav-item")) return;

    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});


/* =========================================================
   15. PLAY MUSIC
========================================================= */

async function playSong(id) {
    const song = getSong(id);

    if (!song) {
        showToast("Song not found.");
        return;
    }

    if (currentSong?.id === song.id) {
        if (audio.paused) {
            await togglePlayback();
        }
        return;
    }

    currentSong = song;
    currentIndex = songs.findIndex(item => item.id === song.id);

    audio.pause();
    audio.src = song.audio;
    audio.volume = state.volume / 100;

    updatePlayer();

    try {
        await audio.play();

        isPlaying = true;

        addToRecent(song.id);
        saveState();
        updatePlaybackButton();

        showToast(`Now playing: ${song.title}`);

    } catch (error) {
        isPlaying = false;
        updatePlaybackButton();

        console.error("Audio playback error:", error);

        showToast("Unable to play this track. Check your connection.");
    }

    renderHome();
    renderQueue();
}


/* =========================================================
   16. PLAYER UI
========================================================= */

function updatePlayer() {
    if (!currentSong) return;

    if (elements.playerArtwork) {
        elements.playerArtwork.src = currentSong.cover;
    }

    if (elements.playerTitle) {
        elements.playerTitle.textContent = currentSong.title;
    }

    if (elements.playerArtist) {
        elements.playerArtist.textContent = currentSong.artist;
    }

    updateFavoriteButton();
}

function updatePlaybackButton() {
    if (!elements.playPauseBtn) return;

    elements.playPauseBtn.textContent =
        isPlaying && !audio.paused ? "Ⅱ" : "▶";
}


/* =========================================================
   17. PLAY / PAUSE
========================================================= */

async function togglePlayback() {
    if (!currentSong) {
        await playSong(songs[0].id);
        return;
    }

    if (audio.paused) {
        try {
            await audio.play();
            isPlaying = true;
        } catch (error) {
            showToast("Playback could not start.");
        }
    } else {
        audio.pause();
        isPlaying = false;
    }

    updatePlaybackButton();
}

if (elements.playPauseBtn) {
    elements.playPauseBtn.addEventListener("click", togglePlayback);
}


/* =========================================================
   18. NEXT / PREVIOUS
========================================================= */

function getNextSong() {
    if (state.shuffle) {
        const available = songs.filter(song =>
            song.id !== currentSong?.id
        );

        return available[Math.floor(Math.random() * available.length)];
    }

    if (state.queue.length > 0 && queueIndex < state.queue.length - 1) {
        queueIndex++;
        return getSong(state.queue[queueIndex]);
    }

    const index = songs.findIndex(song =>
        song.id === currentSong?.id
    );

    return songs[(index + 1 + songs.length) % songs.length];
}

function nextSong() {
    const next = getNextSong();

    if (next) {
        playSong(next.id);
    }
}

function previousSong() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    const index = songs.findIndex(song =>
        song.id === currentSong?.id
    );

    const previous = songs[
        (index - 1 + songs.length) % songs.length
    ];

    if (previous) {
        playSong(previous.id);
    }
}

if (elements.nextBtn) {
    elements.nextBtn.addEventListener("click", nextSong);
}

if (elements.previousBtn) {
    elements.previousBtn.addEventListener("click", previousSong);
}


/* =========================================================
   19. AUDIO EVENTS
========================================================= */

audio.addEventListener("play", () => {
    isPlaying = true;
    updatePlaybackButton();
});

audio.addEventListener("pause", () => {
    isPlaying = false;
    updatePlaybackButton();
});

audio.addEventListener("timeupdate", () => {
    if (isSeeking) return;

    const current = audio.currentTime;
    const total = audio.duration;

    if (!Number.isFinite(total) || total <= 0) return;

    if (elements.progressBar) {
        elements.progressBar.value = (current / total) * 100;
    }

    if (elements.currentTime) {
        elements.currentTime.textContent = formatTime(current);
    }

    if (elements.duration) {
        elements.duration.textContent = formatTime(total);
    }
});

audio.addEventListener("loadedmetadata", () => {
    if (elements.duration) {
        elements.duration.textContent =
            formatTime(audio.duration);
    }
});

audio.addEventListener("ended", () => {
    if (state.repeat === "one") {
        audio.currentTime = 0;
        audio.play().catch(() => showToast("Playback failed."));
        return;
    }

    nextSong();
});

audio.addEventListener("error", () => {
    if (currentSong) {
        showToast("Audio source unavailable. Try another song.");
    }
});


/* =========================================================
   20. SEEKING
========================================================= */

if (elements.progressBar) {
    elements.progressBar.addEventListener("input", () => {
        isSeeking = true;
    });

    elements.progressBar.addEventListener("change", () => {
        if (Number.isFinite(audio.duration)) {
            audio.currentTime =
                (Number(elements.progressBar.value) / 100) *
                audio.duration;
        }

        isSeeking = false;
    });
}


/* =========================================================
   21. VOLUME CONTROL
========================================================= */

audio.volume = state.volume / 100;

if (elements.volumeSlider) {
    elements.volumeSlider.value = state.volume;

    elements.volumeSlider.addEventListener("input", event => {
        const value = Number(event.target.value);

        audio.volume = value / 100;
        state.volume = value;

        saveState();
    });
}


/* =========================================================
   22. SHUFFLE
========================================================= */

if (elements.shuffleBtn) {
    elements.shuffleBtn.addEventListener("click", () => {
        state.shuffle = !state.shuffle;

        elements.shuffleBtn.classList.toggle(
            "active",
            state.shuffle
        );

        showToast(
            state.shuffle ? "Shuffle enabled" : "Shuffle disabled"
        );

        saveState();
    });
}


/* =========================================================
   23. REPEAT
========================================================= */

if (elements.repeatBtn) {
    elements.repeatBtn.addEventListener("click", () => {
        const modes = ["off", "all", "one"];

        const current = modes.indexOf(state.repeat);

        state.repeat = modes[(current + 1) % modes.length];

        elements.repeatBtn.classList.toggle(
            "active",
            state.repeat !== "off"
        );

        elements.repeatBtn.title =
            `Repeat: ${state.repeat}`;

        showToast(`Repeat: ${state.repeat}`);

        saveState();
    });
}


/* =========================================================
   24. FAVORITES
========================================================= */

function toggleFavorite(id) {
    id = Number(id);

    if (isFavorite(id)) {
        state.favorites = state.favorites.filter(
            item => item !== id
        );

        showToast("Removed from favorites");
    } else {
        state.favorites.push(id);
        showToast("Added to favorites ♥");
    }

    saveState();

    renderFavorites();
    renderHome();
    updateFavoriteButton();
}

function updateFavoriteButton() {
    if (!elements.favoriteBtn) return;

    elements.favoriteBtn.classList.toggle(
        "active",
        currentSong && isFavorite(currentSong.id)
    );

    elements.favoriteBtn.textContent =
        currentSong && isFavorite(currentSong.id)
            ? "♥"
            : "♡";
}

if (elements.favoriteBtn) {
    elements.favoriteBtn.addEventListener("click", () => {
        if (currentSong) {
            toggleFavorite(currentSong.id);
        }
    });
}


/* =========================================================
   25. RECENT HISTORY
========================================================= */

function addToRecent(id) {
    state.recent = [
        Number(id),
        ...state.recent.filter(item => item !== Number(id))
    ].slice(0, 20);

    saveState();
    renderRecent();
}


/* =========================================================
   26. PLAYLIST SYSTEM
========================================================= */

function createPlaylist(name) {
    const cleanName = name.trim();

    if (!cleanName) {
        showToast("Enter a playlist name.");
        return;
    }

    const exists = state.playlists.some(
        playlist =>
            playlist.name.toLowerCase() === cleanName.toLowerCase()
    );

    if (exists) {
        showToast("Playlist already exists.");
        return;
    }

    state.playlists.push({
        id: Date.now(),
        name: cleanName,
        songs: []
    });

    saveState();
    renderPlaylists();

    showToast("Playlist created successfully!");
}

function renderPlaylists() {
    if (!elements.playlistList) return;

    elements.playlistList.innerHTML = state.playlists.length
        ? state.playlists.map(playlist => `
            <button
                class="playlist-item"
                data-playlist="${playlist.id}"
            >
                ♫ ${escapeHTML(playlist.name)}
            </button>
        `).join("")
        : `<p style="color:var(--muted);font-size:11px;padding:8px">
            No playlists yet
        </p>`;
}

function addToPlaylist(playlistId, songId) {
    const playlist = state.playlists.find(
        item => item.id === Number(playlistId)
    );

    if (!playlist) return;

    if (!playlist.songs.includes(Number(songId))) {
        playlist.songs.push(Number(songId));
        saveState();
        showToast("Added to playlist!");
    } else {
        showToast("Song already in playlist.");
    }
}

if ($("#createPlaylistBtn")) {
    $("#createPlaylistBtn").addEventListener("click", () => {
        openModal("playlistModal");
    });
}

if ($("#savePlaylistBtn")) {
    $("#savePlaylistBtn").addEventListener("click", () => {
        createPlaylist(elements.playlistNameInput.value);

        elements.playlistNameInput.value = "";

        closeModal("playlistModal");
    });
}


/* =========================================================
   27. PLAYLIST VIEW
========================================================= */

function openPlaylist(playlistId) {
    const playlist = state.playlists.find(
        item => item.id === Number(playlistId)
    );

    if (!playlist) return;

    const playlistSongs = playlist.songs
        .map(getSong)
        .filter(Boolean);

    if (!elements.librarySongs) return;

    showPage("library");

    elements.librarySongs.innerHTML = `
        <div style="grid-column:1/-1;margin-bottom:10px">
            <button class="text-button" id="backToLibrary">
                ← All Songs
            </button>

            <h2 style="margin-top:15px">
                ${escapeHTML(playlist.name)}
            </h2>

            <p style="color:var(--muted);font-size:12px;margin-top:5px">
                ${playlistSongs.length} songs
            </p>
        </div>

        ${
            playlistSongs.length
                ? playlistSongs.map(createMusicCard).join("")
                : `<div class="empty-state">This playlist is empty.</div>`
        }
    `;

    $("#backToLibrary")?.addEventListener("click", renderLibrary);
}


/* =========================================================
   28. QUEUE MANAGEMENT
========================================================= */

function addToQueue(id) {
    id = Number(id);

    if (!getSong(id)) return;

    state.queue.push(id);

    saveState();
    renderQueue();

    showToast("Added to queue");
}

function renderQueue() {
    if (!elements.queueList) return;

    const queueSongs = state.queue
        .map((id, index) => ({
            song: getSong(id),
            index
        }))
        .filter(item => item.song);

    elements.queueList.innerHTML = queueSongs.length
        ? queueSongs.map(({ song, index }) => `
            <div class="queue-item">

                <img src="${escapeHTML(song.cover)}" alt="">

                <div class="queue-item-info">
                    <h4>${escapeHTML(song.title)}</h4>
                    <p>${escapeHTML(song.artist)}</p>
                </div>

                <button
                    data-action="remove-queue"
                    data-index="${index}"
                    aria-label="Remove from queue"
                >×</button>

            </div>
        `).join("")
        : `<div class="empty-state">Your queue is empty.</div>`;
}


/* =========================================================
   29. QUEUE BUTTONS
========================================================= */

if ($("#queueToggle")) {
    $("#queueToggle").addEventListener("click", () => {
        elements.queuePanel?.classList.toggle("open");
    });
}

if ($("#closeQueueBtn")) {
    $("#closeQueueBtn").addEventListener("click", () => {
        elements.queuePanel?.classList.remove("open");
    });
}


/* =========================================================
   30. THEME SYSTEM
========================================================= */

function applyTheme() {
    document.body.classList.toggle(
        "light-theme",
        state.theme === "light"
    );

    if (elements.themeToggle) {
        elements.themeToggle.innerHTML =
            state.theme === "light"
                ? "☾ <span>Dark Theme</span>"
                : "☀ <span>Light Theme</span>";
    }
}

if (elements.themeToggle) {
    elements.themeToggle.addEventListener("click", () => {
        state.theme =
            state.theme === "dark" ? "light" : "dark";

        applyTheme();
        saveState();

        showToast(`${state.theme} theme activated`);
    });
}


/* =========================================================
   31. PROFILE SYSTEM
========================================================= */

function updateProfile() {
    const name = state.profileName || "Music Lover";

    if (elements.profileName) {
        elements.profileName.value = name;
    }

    if ($("#profileButton")) {
        $("#profileButton").textContent =
            name.charAt(0).toUpperCase();
    }
}

if ($("#profileButton")) {
    $("#profileButton").addEventListener("click", () => {
        openModal("profileModal");
    });
}

if ($("#saveProfileBtn")) {
    $("#saveProfileBtn").addEventListener("click", () => {
        const name = elements.profileName.value.trim();

        if (!name) {
            showToast("Enter a display name.");
            return;
        }

        state.profileName = name.slice(0, 30);

        saveState();
        updateProfile();
        closeModal("profileModal");

        showToast("Profile updated!");
    });
}


/* =========================================================
   32. MODAL SYSTEM
========================================================= */

function openModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        modal.classList.add("open");
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        modal.classList.remove("open");
    }
}

$$("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
        closeModal(button.dataset.close);
    });
});

$$(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("open");
        }
    });
});


/* =========================================================
   33. CATEGORY FILTER
========================================================= */

$$(".category-chip").forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;

        $$(".category-chip").forEach(chip => {
            chip.classList.remove("active");
        });

        button.classList.add("active");

        renderDiscover();
    });
});


/* =========================================================
   34. MOBILE SIDEBAR
========================================================= */

if (elements.menuToggle) {
    elements.menuToggle.addEventListener("click", () => {
        elements.sidebar?.classList.toggle("open");
    });
}


/* =========================================================
   35. GLOBAL CLICK HANDLER
========================================================= */

document.addEventListener("click", event => {

    const actionButton = event.target.closest("[data-action]");

    if (actionButton) {
        const action = actionButton.dataset.action;
        const id = Number(actionButton.dataset.id);

        if (action === "play") {
            playSong(id);
        }

        if (action === "favorite") {
            toggleFavorite(id);
        }

        if (action === "queue") {
            addToQueue(id);
        }

        if (action === "remove-queue") {
            const index = Number(actionButton.dataset.index);

            state.queue.splice(index, 1);

            if (queueIndex >= state.queue.length) {
                queueIndex = Math.max(0, state.queue.length - 1);
            }

            saveState();
            renderQueue();
        }
    }

    const playlistButton = event.target.closest("[data-playlist]");

    if (playlistButton) {
        openPlaylist(playlistButton.dataset.playlist);
    }
});


/* =========================================================
   36. RIGHT CLICK / CONTEXT MENU
========================================================= */

document.addEventListener("contextmenu", event => {
    const card = event.target.closest(".music-card");

    if (!card) return;

    event.preventDefault();

    showToast("Use the song controls to play your music.");
});


/* =========================================================
   37. KEYBOARD SHORTCUTS
========================================================= */

document.addEventListener("keydown", event => {

    const target = event.target;

    const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable;

    if (event.key === "Escape") {
        $$(".modal.open").forEach(modal => {
            modal.classList.remove("open");
        });

        elements.queuePanel?.classList.remove("open");
        elements.sidebar?.classList.remove("open");

        return;
    }

    if (isTyping) return;

    if (event.code === "Space") {
        event.preventDefault();
        togglePlayback();
    }

    if (event.key === "ArrowRight") {
        if (Number.isFinite(audio.duration)) {
            audio.currentTime = Math.min(
                audio.currentTime + 5,
                audio.duration
            );
        }
    }

    if (event.key === "ArrowLeft") {
        audio.currentTime = Math.max(
            audio.currentTime - 5,
            0
        );
    }

    if (event.key.toLowerCase() === "n") {
        nextSong();
    }

    if (event.key.toLowerCase() === "p") {
        previousSong();
    }

    if ((event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k") {

        event.preventDefault();

        elements.searchInput?.focus();
    }
});


/* =========================================================
   38. FEATURED PLAY BUTTON
========================================================= */

if ($("#featuredPlayBtn")) {
    $("#featuredPlayBtn").addEventListener("click", () => {
        showPage("discover");
        playSong(songs[0].id);
    });
}


/* =========================================================
   39. RESTORE PLAYER
========================================================= */

function restorePlayer() {
    if (!state.currentSong) return;

    const song = getSong(state.currentSong);

    if (!song) return;

    currentSong = song;
    currentIndex = songs.findIndex(
        item => item.id === song.id
    );

    audio.src = song.audio;
    audio.volume = state.volume / 100;

    updatePlayer();
    updatePlaybackButton();
}


/* =========================================================
   40. APPLICATION INITIALIZATION
========================================================= */

function initializeApp() {

    renderHome();

    renderDiscover();

    renderLibrary();

    renderFavorites();

    renderRecent();

    renderPlaylists();

    renderQueue();

    applyTheme();

    updateProfile();

    restorePlayer();

    audio.volume = state.volume / 100;

    if (elements.shuffleBtn) {
        elements.shuffleBtn.classList.toggle(
            "active",
            state.shuffle
        );
    }

    if (elements.repeatBtn) {
        elements.repeatBtn.classList.toggle(
            "active",
            state.repeat !== "off"
        );

        elements.repeatBtn.title =
            `Repeat: ${state.repeat}`;
    }

    updateFavoriteButton();

    console.log(
        "%c NOVA MUSIC INITIALIZED ",
        "background:#a78bfa;color:white;padding:8px;font-weight:bold"
    );

    console.log("Available tracks:", songs.length);
    console.log("Application ready.");
}


/* =========================================================
   START APPLICATION
========================================================= */

initializeApp();
