/* ==========================================================================
   JAVASCRIPT CONTROLLER: Spotify Web Player Clone
   ========================================================================== */

// 1. Song Library Playlist (using stable SoundHelix files)
const songs = [
  {
    id: 0,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 1,
    title: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    album: "Starboy",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    id: 2,
    title: "Night Changes",
    artist: "One Direction",
    album: "FOUR",
    cover: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:44"
  },
  {
    id: 3,
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷ (Divide)",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: "5:02"
  },
  {
    id: 4,
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    duration: "6:03"
  },
  {
    id: 5,
    title: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    album: "F*CK LOVE 3: OVER YOU",
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    duration: "5:38"
  },
  {
    id: 6,
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    duration: "7:04"
  },
  {
    id: 7,
    title: "Bad Habits",
    artist: "Ed Sheeran",
    album: "=",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    duration: "5:18"
  },
  {
    id: 8,
    title: "Save Your Tears",
    artist: "The Weeknd",
    album: "After Hours",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    duration: "7:02"
  },
  {
    id: 9,
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    duration: "5:54"
  },
  {
    id: 10,
    title: "Peaches",
    artist: "Justin Bieber ft. Daniel Caesar",
    album: "Justice",
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    duration: "6:24"
  },
  {
    id: 11,
    title: "Dynamite",
    artist: "BTS",
    album: "Be",
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=300&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    duration: "6:48"
  }
];

// 2. State Variables
let currentTrackIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = 'none'; // 'none', 'one', 'all'
let previousVolume = 0.7;
let currentVolume = 0.7;

// App Libraries Data (Saves to localStorage)
let likedSongs = [0, 2, 4];
let playlists = [
  { id: 'pl-1', name: 'Chill Vibes', songs: [1, 3, 5] },
  { id: 'pl-2', name: 'Coding Session', songs: [0, 2] }
];

// Navigation / View Routing State
let currentView = 'home'; // 'home', 'search', 'library', 'playlist'
let activePlaylistId = null;

// Playback Queue Context
let playbackQueue = [...songs];
let queueIndex = 0;

// Context Menu State
let activeSongIdForMenu = null;

// DOM Elements
const audioPlayer = document.getElementById('audio-player');
const greetingGrid = document.getElementById('greeting-grid');
const songsGrid = document.getElementById('songs-grid');
const greetingText = document.getElementById('greeting-text');

// Player controls in footer
const btnPlayPause = document.getElementById('btn-play-pause');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnShuffle = document.getElementById('btn-shuffle');
const btnRepeat = document.getElementById('btn-repeat');

// Track info in footer
const playerCover = document.getElementById('player-cover');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const playerLikeBtn = document.getElementById('player-like-btn');

// Progress Bar slider
const progressTrack = document.getElementById('progress-track');
const progressFill = document.getElementById('progress-fill');
const progressThumb = document.getElementById('progress-thumb');
const timeElapsed = document.getElementById('time-elapsed');
const trackDuration = document.getElementById('track-duration');

// Volume bar slider
const volumeTrack = document.getElementById('volume-track');
const volumeFill = document.getElementById('volume-fill');
const volumeThumb = document.getElementById('volume-thumb');
const volumeIconBtn = document.getElementById('volume-icon-btn');

// Search Elements
const searchInput = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search');

// Modal Elements
const createPlaylistBtn = document.getElementById('create-playlist-btn');
const createPlaylistModal = document.getElementById('create-playlist-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const createPlaylistSubmit = document.getElementById('create-playlist-submit');
const playlistNameInput = document.getElementById('playlist-name-input');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadFromLocalStorage();
  updateGreeting();
  renderGreetingGrid();
  renderTrendingGrid();
  renderSidebarPlaylists();
  loadTrack(currentTrackIndex);
  setupEventListeners();
  setVolume(currentVolume);
  switchView('home');
});

// 3. Save/Load Local Storage
function saveToLocalStorage() {
  localStorage.setItem('spotify_liked_songs', JSON.stringify(likedSongs));
  localStorage.setItem('spotify_playlists', JSON.stringify(playlists));
}

function loadFromLocalStorage() {
  const storedLikes = localStorage.getItem('spotify_liked_songs');
  if (storedLikes) likedSongs = JSON.parse(storedLikes);
  
  const storedPlaylists = localStorage.getItem('spotify_playlists');
  if (storedPlaylists) playlists = JSON.parse(storedPlaylists);
}

// 4. View Switcher Routing
function switchView(viewName, playlistId = null) {
  currentView = viewName;
  activePlaylistId = playlistId;

  // Clear focus styling and update active state of sidebar tabs
  const tabHome = document.getElementById('tab-home');
  const tabSearch = document.getElementById('tab-search');
  const tabLibrary = document.getElementById('tab-library');
  
  if (tabHome) tabHome.classList.remove('active');
  if (tabSearch) tabSearch.classList.remove('active');
  if (tabLibrary) tabLibrary.classList.remove('active');

  if (viewName === 'home' && tabHome) tabHome.classList.add('active');
  if (viewName === 'search' && tabSearch) tabSearch.classList.add('active');
  if (viewName === 'library' && tabLibrary) tabLibrary.classList.add('active');

  // Show/Hide page wrapper divs
  const homeView = document.getElementById('home-view');
  const searchView = document.getElementById('search-view');
  const libraryView = document.getElementById('library-view');
  const playlistView = document.getElementById('playlist-view');
  const searchBar = document.getElementById('header-search-bar');

  if (homeView) homeView.style.display = (viewName === 'home') ? 'block' : 'none';
  if (searchView) searchView.style.display = (viewName === 'search') ? 'block' : 'none';
  if (libraryView) libraryView.style.display = (viewName === 'library') ? 'block' : 'none';
  if (playlistView) playlistView.style.display = (viewName === 'playlist') ? 'block' : 'none';

  // Search input visible only on search tab
  if (searchBar) {
    if (viewName === 'search') {
      searchBar.style.display = 'flex';
      searchBar.classList.add('visible');
    } else {
      searchBar.style.display = 'none';
      searchBar.classList.remove('visible');
    }
  }

  // Reload view specific dynamic content
  if (viewName === 'library') {
    renderLibraryPlaylists();
  } else if (viewName === 'playlist') {
    renderPlaylistView(playlistId);
  }

  syncPlayStateUI();
}

window.switchTab = function(tabName) {
  // Clear search field on navigation swaps
  if (tabName !== 'search' && searchInput) {
    searchInput.value = '';
    if (clearSearchBtn) clearSearchBtn.style.display = 'none';
    const resultsSection = document.getElementById('search-results-section');
    const browseSection = document.getElementById('browse-all-section');
    if (resultsSection) resultsSection.style.display = 'none';
    if (browseSection) browseSection.style.display = 'block';
  }
  switchView(tabName);
};

// 5. Dynamic layouts rendering
function updateGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) {
    greetingText.innerText = "Good Morning";
  } else if (hour < 18) {
    greetingText.innerText = "Good Afternoon";
  } else {
    greetingText.innerText = "Good Evening";
  }
}

function renderGreetingGrid() {
  if (!greetingGrid) return;
  greetingGrid.innerHTML = '';
  
  // Render up to 6 tiles
  const limit = Math.min(6, songs.length);
  for (let i = 0; i < limit; i++) {
    const song = songs[i];
    const tile = document.createElement('div');
    tile.className = 'tile-card';
    
    // Play directly on card click
    tile.onclick = (e) => {
      if (e.target.closest('.tile-play-btn')) return; // handled below
      playSpecificTrack(song.id, songs);
    };
    
    tile.innerHTML = `
      <img src="${song.cover}" alt="${song.title} Cover" class="tile-img">
      <div class="tile-content">
        <span class="tile-title">${song.title}</span>
        <button class="tile-play-btn" aria-label="Play ${song.title}">
          <i class="fa-solid fa-play"></i>
        </button>
      </div>
    `;
    
    tile.querySelector('.tile-play-btn').onclick = (e) => {
      e.stopPropagation();
      playSpecificTrack(song.id, songs);
    };
    
    greetingGrid.appendChild(tile);
  }
}

function renderTrendingGrid() {
  if (!songsGrid) return;
  songsGrid.innerHTML = '';
  
  songs.forEach(song => {
    const card = document.createElement('div');
    card.className = 'song-card';
    card.onclick = (e) => {
      if (e.target.closest('.card-play-btn') || e.target.closest('.song-card-options-btn')) return;
      playSpecificTrack(song.id, songs);
    };
    
    card.innerHTML = `
      <div class="card-img-container">
        <img src="${song.cover}" alt="${song.title} Album Cover" class="card-img">
        <button class="card-play-btn" aria-label="Play ${song.title}">
          <i class="fa-solid fa-play"></i>
        </button>
        <button class="song-card-options-btn" aria-label="Options for ${song.title}">
          <i class="fa-solid fa-ellipsis"></i>
        </button>
      </div>
      <h3 class="song-title">${song.title}</h3>
      <p class="song-desc">${song.artist} • ${song.album}</p>
    `;
    
    card.querySelector('.card-play-btn').onclick = (e) => {
      e.stopPropagation();
      playSpecificTrack(song.id, songs);
    };

    card.querySelector('.song-card-options-btn').onclick = (e) => {
      e.stopPropagation();
      openContextMenu(e, song.id);
    };
    
    songsGrid.appendChild(card);
  });
}

function renderSidebarPlaylists() {
  const sidebarListEl = document.querySelector('.playlist-list');
  if (!sidebarListEl) return;
  sidebarListEl.innerHTML = '';

  playlists.forEach(playlist => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="#">${playlist.name}</a>`;
    li.onclick = (e) => {
      e.preventDefault();
      switchView('playlist', playlist.id);
    };
    sidebarListEl.appendChild(li);
  });
}

function renderLibraryPlaylists() {
  const gridEl = document.getElementById('library-playlists-grid');
  const likedCountEl = document.getElementById('liked-songs-count');
  const likedCard = document.getElementById('liked-songs-library-card');
  
  if (likedCountEl) {
    likedCountEl.innerText = `${likedSongs.length} liked song${likedSongs.length !== 1 ? 's' : ''}`;
  }
  
  if (likedCard) {
    likedCard.onclick = () => {
      switchView('playlist', 'liked');
    };
  }

  if (!gridEl) return;
  gridEl.innerHTML = '';

  playlists.forEach(playlist => {
    const card = document.createElement('div');
    card.className = 'song-card';
    card.onclick = (e) => {
      if (e.target.closest('.card-play-btn')) return;
      switchView('playlist', playlist.id);
    };
    
    const count = playlist.songs.length;
    
    card.innerHTML = `
      <div class="card-img-container">
        <div class="playlist-placeholder-cover" style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background-color: #282828; font-size: 3rem;">
          <i class="fa-solid fa-music" style="color: var(--sp-muted);"></i>
        </div>
        <button class="card-play-btn" aria-label="Play ${playlist.name}">
          <i class="fa-solid fa-play"></i>
        </button>
      </div>
      <h3 class="song-title">${playlist.name}</h3>
      <p class="song-desc">Playlist • ${count} song${count !== 1 ? 's' : ''}</p>
    `;

    card.querySelector('.card-play-btn').onclick = (e) => {
      e.stopPropagation();
      playPlaylistDirectly(playlist.id);
    };
    
    gridEl.appendChild(card);
  });
}

function playPlaylistDirectly(playlistId) {
  const playlist = playlists.find(p => p.id === playlistId);
  if (playlist && playlist.songs.length > 0) {
    const playlistSongs = songs.filter(s => playlist.songs.includes(s.id));
    playSpecificTrack(playlistSongs[0].id, playlistSongs);
  } else {
    alert("This playlist has no songs yet!");
  }
}

function renderPlaylistView(playlistId) {
  const tracksListEl = document.getElementById('playlist-tracks-list');
  const playlistNameDisplay = document.getElementById('playlist-name-display');
  const playlistTracksCount = document.getElementById('playlist-tracks-count');
  const playlistBanner = document.getElementById('playlist-banner');
  const playlistHeaderCover = document.getElementById('playlist-header-cover');
  const playlistActionPlay = document.getElementById('playlist-action-play');

  if (!tracksListEl) return;
  tracksListEl.innerHTML = '';

  let playlistSongs = [];
  let playlistName = '';
  let isLikedPlaylist = (playlistId === 'liked');

  if (isLikedPlaylist) {
    playlistName = "Liked Songs";
    playlistSongs = songs.filter(s => likedSongs.includes(s.id));
    playlistBanner.style.background = 'linear-gradient(to bottom, #450af5 0%, rgba(18, 18, 18, 0) 40%, var(--sp-black) 100%)';
    playlistHeaderCover.innerHTML = '<div class="heart-icon-badge" style="width: 100%; height: 100%; border-radius: 0; font-size: 5rem; box-shadow: none; background: transparent; color: white;"><i class="fa-solid fa-heart"></i></div>';
  } else {
    const playlist = playlists.find(p => p.id === playlistId);
    if (!playlist) {
      switchView('home');
      return;
    }
    playlistName = playlist.name;
    playlistSongs = songs.filter(s => playlist.songs.includes(s.id));
    playlistBanner.style.background = 'linear-gradient(to bottom, #242424 0%, rgba(18, 18, 18, 0) 40%, var(--sp-black) 100%)';
    playlistHeaderCover.innerHTML = '<div class="playlist-placeholder-cover" style="width: 100%; height: 100%; border-radius: 0; font-size: 5rem; display: flex; align-items: center; justify-content: center; color: var(--sp-muted);"><i class="fa-solid fa-music"></i></div>';
  }

  playlistNameDisplay.innerText = playlistName;
  playlistTracksCount.innerText = `${playlistSongs.length} song${playlistSongs.length !== 1 ? 's' : ''}`;

  if (playlistSongs.length === 0) {
    tracksListEl.innerHTML = '<div style="padding: 48px; text-align: center; color: var(--sp-muted);">This playlist is empty. Browse songs and add them!</div>';
    playlistActionPlay.style.opacity = '0.3';
    playlistActionPlay.onclick = null;
    return;
  }

  playlistActionPlay.style.opacity = '1';

  playlistSongs.forEach((song, idx) => {
    const row = document.createElement('div');
    const isCurrent = (songs[currentTrackIndex].id === song.id && isPlaying);
    row.className = `table-track-row${isCurrent ? ' playing-row' : ''}`;
    
    const isSongLiked = likedSongs.includes(song.id);
    const likeIcon = isSongLiked ? '<i class="fa-solid fa-heart liked-row"></i>' : '<i class="fa-regular fa-heart"></i>';

    row.innerHTML = `
      <span class="row-index-lbl">${idx + 1}</span>
      <span class="row-hover-play"><i class="fa-solid fa-play"></i></span>
      <div class="row-title-block">
        <img src="${song.cover}" alt="" class="row-cover-img">
        <div class="row-text-info">
          <span class="row-title-lbl">${song.title}</span>
          <span class="row-artist-lbl">${song.artist}</span>
        </div>
      </div>
      <span class="row-album-lbl">${song.album}</span>
      <div class="row-options-block">
        <button class="row-like-btn ${isSongLiked ? 'liked' : ''}" aria-label="Like track">${likeIcon}</button>
        <span class="row-duration-lbl">${song.duration}</span>
        <button class="row-options-btn" aria-label="Track options"><i class="fa-solid fa-ellipsis"></i></button>
      </div>
    `;

    // Row playback
    row.onclick = (e) => {
      if (e.target.closest('button') || e.target.closest('.row-artist-lbl')) return;
      playSpecificTrack(song.id, playlistSongs);
    };

    row.querySelector('.row-like-btn').onclick = (e) => {
      e.stopPropagation();
      toggleSongLikedState(song.id);
      renderPlaylistView(playlistId);
    };

    row.querySelector('.row-options-btn').onclick = (e) => {
      e.stopPropagation();
      openContextMenu(e, song.id);
    };

    tracksListEl.appendChild(row);
  });

  // Action Play Button
  playlistActionPlay.onclick = () => {
    playSpecificTrack(playlistSongs[0].id, playlistSongs);
  };
}

// 6. Playback Logic
function loadTrack(index) {
  const song = songs[index];
  if (!song) return;
  
  audioPlayer.src = song.url;
  audioPlayer.load();
  
  // Update footer UI
  playerCover.src = song.cover;
  playerTitle.innerText = song.title;
  playerArtist.innerText = song.artist;
  trackDuration.innerText = song.duration;
  timeElapsed.innerText = "0:00";
  progressFill.style.width = '0%';
  progressThumb.style.left = '0%';
  
  updateFooterLikeState();
  syncPlayStateUI();
}

function playTrack() {
  isPlaying = true;
  audioPlayer.play()
    .then(() => {
      syncPlayStateUI();
    })
    .catch(err => {
      console.warn("Autoplay block or source failed:", err);
      isPlaying = false;
      syncPlayStateUI();
    });
}

function pauseTrack() {
  isPlaying = false;
  audioPlayer.pause();
  syncPlayStateUI();
}

function togglePlayPause() {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

function playSpecificTrack(id, listContext = songs) {
  playbackQueue = [...listContext];
  const qIdx = playbackQueue.findIndex(s => s.id === id);
  if (qIdx !== -1) {
    queueIndex = qIdx;
    
    // Find absolute index in songs array
    const mainIndex = songs.findIndex(s => s.id === id);
    if (mainIndex !== -1) {
      currentTrackIndex = mainIndex;
      loadTrack(currentTrackIndex);
      playTrack();
    }
  }
}

function playNextTrack() {
  if (playbackQueue.length === 0) return;

  if (isShuffle) {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * playbackQueue.length);
    } while (newIndex === queueIndex && playbackQueue.length > 1);
    queueIndex = newIndex;
  } else {
    queueIndex = (queueIndex + 1) % playbackQueue.length;
  }
  
  const currentSong = playbackQueue[queueIndex];
  if (currentSong) {
    const mainIndex = songs.findIndex(s => s.id === currentSong.id);
    if (mainIndex !== -1) {
      currentTrackIndex = mainIndex;
      loadTrack(currentTrackIndex);
      playTrack();
    }
  }
}

function playPrevTrack() {
  if (playbackQueue.length === 0) return;

  if (audioPlayer.currentTime > 3) {
    audioPlayer.currentTime = 0;
    playTrack();
  } else {
    queueIndex = (queueIndex - 1 + playbackQueue.length) % playbackQueue.length;
    const currentSong = playbackQueue[queueIndex];
    if (currentSong) {
      const mainIndex = songs.findIndex(s => s.id === currentSong.id);
      if (mainIndex !== -1) {
        currentTrackIndex = mainIndex;
        loadTrack(currentTrackIndex);
        playTrack();
      }
    }
  }
}

// 7. Volume System
function setVolume(val) {
  currentVolume = val;
  audioPlayer.volume = val;
  
  // Update Slider UI
  const percentage = val * 100;
  volumeFill.style.width = `${percentage}%`;
  volumeThumb.style.left = `${percentage}%`;
  
  // Update icon
  if (val === 0) {
    volumeIconBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
  } else if (val < 0.35) {
    volumeIconBtn.innerHTML = '<i class="fa-solid fa-volume-off"></i>';
  } else if (val < 0.7) {
    volumeIconBtn.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
  } else {
    volumeIconBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
  }
}

function toggleMute() {
  if (currentVolume > 0) {
    previousVolume = currentVolume;
    setVolume(0);
  } else {
    setVolume(previousVolume);
  }
}

// 8. Liked Songs System
function toggleSongLikedState(songId) {
  const index = likedSongs.indexOf(songId);
  if (index === -1) {
    likedSongs.push(songId);
  } else {
    likedSongs.splice(index, 1);
  }
  saveToLocalStorage();
  updateFooterLikeState();
  
  // Update layout components
  renderLibraryPlaylists();
}

function updateFooterLikeState() {
  const currentSong = songs[currentTrackIndex];
  if (!currentSong) return;

  const isLiked = likedSongs.includes(currentSong.id);
  if (isLiked) {
    playerLikeBtn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    playerLikeBtn.classList.add('liked');
  } else {
    playerLikeBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    playerLikeBtn.classList.remove('liked');
  }
}

// 9. Play Playlist and Add Song Context Actions
function openContextMenu(e, songId) {
  e.stopPropagation();
  activeSongIdForMenu = songId;

  const menu = document.getElementById('add-to-playlist-menu');
  const playlistOptionsEl = document.getElementById('context-playlist-list');
  if (!menu || !playlistOptionsEl) return;

  playlistOptionsEl.innerHTML = '';
  
  if (playlists.length === 0) {
    playlistOptionsEl.innerHTML = '<li style="color: var(--sp-muted); cursor: default; padding: 10px 12px;">No playlists found.</li>';
  } else {
    playlists.forEach(playlist => {
      const exists = playlist.songs.includes(songId);
      const li = document.createElement('li');
      li.innerText = playlist.name + (exists ? ' ✓' : '');
      li.onclick = () => addSongToPlaylist(songId, playlist.id);
      playlistOptionsEl.appendChild(li);
    });
  }

  // Display menu
  menu.style.display = 'block';

  // Coordinate math
  const clickX = e.clientX;
  const clickY = e.clientY;
  const menuWidth = 180;
  const menuHeight = 160;

  if (clickX + menuWidth > window.innerWidth) {
    menu.style.left = `${clickX - menuWidth}px`;
  } else {
    menu.style.left = `${clickX}px`;
  }

  if (clickY + menuHeight > window.innerHeight) {
    menu.style.top = `${clickY - menuHeight}px`;
  } else {
    menu.style.top = `${clickY}px`;
  }
}

function addSongToPlaylist(songId, playlistId) {
  const playlist = playlists.find(p => p.id === playlistId);
  if (!playlist) return;

  const index = playlist.songs.indexOf(songId);
  if (index === -1) {
    playlist.songs.push(songId);
    alert(`Added to "${playlist.name}"`);
  } else {
    playlist.songs.splice(index, 1);
    alert(`Removed from "${playlist.name}"`);
  }
  
  saveToLocalStorage();
  closeContextMenu();
  
  // Hot reload view data
  if (currentView === 'library') {
    renderLibraryPlaylists();
  } else if (currentView === 'playlist' && activePlaylistId === playlistId) {
    renderPlaylistView(playlistId);
  }
}

function closeContextMenu() {
  const menu = document.getElementById('add-to-playlist-menu');
  if (menu) menu.style.display = 'none';
}

// 10. Search Tab Filter Logic
window.handleSearch = function(query) {
  const filterVal = query.toLowerCase().trim();
  
  if (filterVal !== '') {
    clearSearchBtn.style.display = 'flex';
  } else {
    clearSearchBtn.style.display = 'none';
  }

  if (currentView !== 'search' && filterVal !== '') {
    switchView('search');
  }

  const resultsSection = document.getElementById('search-results-section');
  const resultsGrid = document.getElementById('search-results-grid');
  const browseSection = document.getElementById('browse-all-section');

  if (!resultsGrid || !resultsSection || !browseSection) return;

  if (filterVal === '') {
    resultsSection.style.display = 'none';
    browseSection.style.display = 'block';
    return;
  }

  resultsSection.style.display = 'block';
  browseSection.style.display = 'none';
  resultsGrid.innerHTML = '';

  const matchedSongs = songs.filter(song => 
    song.title.toLowerCase().includes(filterVal) || 
    song.artist.toLowerCase().includes(filterVal) || 
    song.album.toLowerCase().includes(filterVal)
  );

  if (matchedSongs.length === 0) {
    resultsGrid.innerHTML = '<div style="grid-column: 1 / -1; padding: 32px 0; text-align: center; color: var(--sp-muted);">No matching tracks found.</div>';
    return;
  }

  matchedSongs.forEach(song => {
    const card = document.createElement('div');
    card.className = 'song-card';
    card.onclick = (e) => {
      if (e.target.closest('.card-play-btn') || e.target.closest('.song-card-options-btn')) return;
      playSpecificTrack(song.id, matchedSongs);
    };
    
    card.innerHTML = `
      <div class="card-img-container">
        <img src="${song.cover}" alt="${song.title} Cover" class="card-img">
        <button class="card-play-btn" aria-label="Play ${song.title}">
          <i class="fa-solid fa-play"></i>
        </button>
        <button class="song-card-options-btn" aria-label="Options"><i class="fa-solid fa-ellipsis"></i></button>
      </div>
      <h3 class="song-title">${song.title}</h3>
      <p class="song-desc">${song.artist} • ${song.album}</p>
    `;

    card.querySelector('.card-play-btn').onclick = (e) => {
      e.stopPropagation();
      playSpecificTrack(song.id, matchedSongs);
    };

    card.querySelector('.song-card-options-btn').onclick = (e) => {
      e.stopPropagation();
      openContextMenu(e, song.id);
    };

    resultsGrid.appendChild(card);
  });
  
  syncPlayStateUI();
};

window.clearSearch = function() {
  if (searchInput) {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    handleSearch('');
    searchInput.focus();
  }
};

// 11. Draggable Sliders Logic
function setupSliderDrag(trackEl, updateFn) {
  let isDragging = false;

  function handleMove(e) {
    if (!isDragging) return;
    const rect = trackEl.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, clickX / rect.width));
    updateFn(pct);
  }

  trackEl.addEventListener('mousedown', (e) => {
    isDragging = true;
    const rect = trackEl.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, clickX / rect.width));
    updateFn(pct);

    document.addEventListener('mousemove', handleMove);
    
    const mouseUpHandler = () => {
      isDragging = false;
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', mouseUpHandler);
    };
    document.addEventListener('mouseup', mouseUpHandler);
  });
}

// 12. State Sync Visuals
function syncPlayStateUI() {
  if (!btnPlayPause) return;
  
  if (isPlaying) {
    btnPlayPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
    btnPlayPause.title = "Pause";
  } else {
    btnPlayPause.innerHTML = '<i class="fa-solid fa-play"></i>';
    btnPlayPause.title = "Play";
  }

  const currentSong = songs[currentTrackIndex];
  if (!currentSong) return;

  // Sync cards play buttons icons
  const cardPlayBtns = document.querySelectorAll('.card-play-btn, .tile-play-btn, .playlist-play-btn');
  cardPlayBtns.forEach(btn => {
    if (btn.classList.contains('playlist-play-btn')) {
      btn.innerHTML = isPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
      return;
    }
    
    const card = btn.closest('.song-card, .tile-card');
    if (card) {
      const titleEl = card.querySelector('.song-title, .tile-title');
      if (titleEl) {
        const titleText = titleEl.innerText;
        if (titleText === currentSong.title && isPlaying) {
          btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
          btn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
      }
    }
  });

  // Sync rows visual styling inside playlist views
  const rows = document.querySelectorAll('.table-track-row');
  rows.forEach((row, idx) => {
    const titleEl = row.querySelector('.row-title-lbl');
    const indexLbl = row.querySelector('.row-index-lbl');
    if (titleEl && indexLbl) {
      if (titleEl.innerText === currentSong.title) {
        row.classList.add('playing-row');
        if (isPlaying) {
          indexLbl.innerHTML = `
            <div class="wave-container">
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
            </div>
          `;
        } else {
          indexLbl.innerHTML = '<i class="fa-solid fa-volume-high" style="color: var(--sp-green); font-size: 0.8rem;"></i>';
        }
      } else {
        row.classList.remove('playing-row');
        indexLbl.innerHTML = idx + 1;
      }
    }
  });
}

// 13. Event Listeners Setup
function setupEventListeners() {
  // Play/Pause button
  btnPlayPause.addEventListener('click', togglePlayPause);
  
  // Previous/Next
  btnPrev.addEventListener('click', playPrevTrack);
  btnNext.addEventListener('click', playNextTrack);
  
  // Shuffle
  btnShuffle.addEventListener('click', () => {
    isShuffle = !isShuffle;
    btnShuffle.classList.toggle('active', isShuffle);
  });
  
  // Repeat
  btnRepeat.addEventListener('click', () => {
    if (isRepeat === 'none') {
      isRepeat = 'all';
      btnRepeat.classList.add('active');
      btnRepeat.querySelector('i').className = 'fa-solid fa-repeat';
      btnRepeat.title = "Repeat All";
    } else if (isRepeat === 'all') {
      isRepeat = 'one';
      btnRepeat.classList.add('active');
      btnRepeat.querySelector('i').className = 'fa-solid fa-repeat';
      btnRepeat.title = "Repeat One";
      
      btnRepeat.style.position = 'relative';
      let badge = btnRepeat.querySelector('.repeat-badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'repeat-badge';
        badge.innerText = '1';
        badge.style.fontSize = '8px';
        badge.style.position = 'absolute';
        badge.style.top = '-2px';
        badge.style.right = '-2px';
        badge.style.background = 'var(--sp-green)';
        badge.style.color = 'black';
        badge.style.borderRadius = '50%';
        badge.style.width = '10px';
        badge.style.height = '10px';
        badge.style.display = 'flex';
        badge.style.alignItems = 'center';
        badge.style.justifyContent = 'center';
        btnRepeat.appendChild(badge);
      }
    } else {
      isRepeat = 'none';
      btnRepeat.classList.remove('active');
      btnRepeat.title = "Enable Repeat";
      const badge = btnRepeat.querySelector('.repeat-badge');
      if (badge) badge.remove();
    }
  });

  // Track ended event
  audioPlayer.addEventListener('ended', () => {
    if (isRepeat === 'one') {
      audioPlayer.currentTime = 0;
      playTrack();
    } else {
      playNextTrack();
    }
  });

  // Audio update time
  audioPlayer.addEventListener('timeupdate', () => {
    if (!audioPlayer.duration) return;
    
    const elapsed = audioPlayer.currentTime;
    const duration = audioPlayer.duration;
    
    timeElapsed.innerText = formatTime(elapsed);
    
    // Update fill track width & thumb position
    const percentage = (elapsed / duration) * 100;
    progressFill.style.width = `${percentage}%`;
    progressThumb.style.left = `${percentage}%`;
  });

  // Loaded metadata duration
  audioPlayer.addEventListener('loadedmetadata', () => {
    trackDuration.innerText = formatTime(audioPlayer.duration);
  });

  // Setup sliders drags
  setupSliderDrag(progressTrack, (pct) => {
    if (audioPlayer.duration) {
      audioPlayer.currentTime = pct * audioPlayer.duration;
      progressFill.style.width = `${pct * 100}%`;
      progressThumb.style.left = `${pct * 100}%`;
      timeElapsed.innerText = formatTime(pct * audioPlayer.duration);
    }
  });

  setupSliderDrag(volumeTrack, (pct) => {
    setVolume(pct);
  });

  // Volume icon button mute toggle
  volumeIconBtn.addEventListener('click', toggleMute);

  // Like Button toggle
  playerLikeBtn.addEventListener('click', () => {
    const currentSong = songs[currentTrackIndex];
    if (currentSong) {
      toggleSongLikedState(currentSong.id);
      if (currentView === 'playlist' && activePlaylistId === 'liked') {
        renderPlaylistView('liked');
      }
    }
  });

  // Modal event bindings
  if (createPlaylistBtn && createPlaylistModal) {
    createPlaylistBtn.onclick = () => {
      createPlaylistModal.style.display = 'flex';
      playlistNameInput.value = '';
      playlistNameInput.focus();
    };
  }

  if (closeModalBtn && createPlaylistModal) {
    closeModalBtn.onclick = () => {
      createPlaylistModal.style.display = 'none';
    };
  }

  if (createPlaylistSubmit && createPlaylistModal) {
    createPlaylistSubmit.onclick = () => {
      const name = playlistNameInput.value.trim();
      if (name === '') {
        alert("Please enter a playlist name.");
        return;
      }
      const newPlaylist = {
        id: 'pl-' + Date.now(),
        name: name,
        songs: []
      };
      playlists.push(newPlaylist);
      saveToLocalStorage();
      renderSidebarPlaylists();
      renderLibraryPlaylists();
      createPlaylistModal.style.display = 'none';
      switchView('playlist', newPlaylist.id);
    };
  }

  // Dismiss context menus on clicks outside
  document.addEventListener('click', (e) => {
    const contextMenu = document.getElementById('add-to-playlist-menu');
    if (contextMenu && contextMenu.style.display === 'block') {
      if (!e.target.closest('#add-to-playlist-menu') && !e.target.closest('.row-options-btn') && !e.target.closest('.song-card-options-btn')) {
        closeContextMenu();
      }
    }
  });
}

// 14. Time Formatter Helper (seconds -> MM:SS)
function formatTime(secs) {
  if (isNaN(secs)) return "0:00";
  const minutes = Math.floor(secs / 60);
  const seconds = Math.floor(secs % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}
