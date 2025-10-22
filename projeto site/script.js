// Dados dos vídeos
const videos = [
    {   
        title: "I'm Still Standing - Elton John",
        file: "videos/imstillstanding.mp4",
        thumbnail: "thumbs/imstillstandingthumb.png",
        duration: "3:02",
    },
    {
        title: "Vídeo de Exemplo 2",
        file: "videos/video2.mp4",  
        thumbnail: "thumbnails/thumb2.jpg",
        duration: "10:45",
        date: "14/10/2024"
    }
];

// Referências do DOM
const videosContainer = document.getElementById('videosContainer');
const videoPlayer = document.getElementById('videoPlayer');
const videoGrid = document.getElementById('videoGrid');
const mainVideo = document.getElementById('mainVideo');
const videoTitle = document.getElementById('videoTitle');
const videoDetails = document.getElementById('videoDetails');
const backBtn = document.getElementById('backBtn');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');
const themeToggle = document.getElementById('themeToggle');

let allVideos = [...videos];
let filteredVideos = [...videos];

// Inicialização
function init() {
    if (videos.length === 0) {
        showEmptyState();
    } else {
        renderVideos(filteredVideos);
    }
    setupEventListeners();
}

// Sistema de temas
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('.theme-icon');
    if (icon) {
        icon.textContent = theme === 'light' ? '🌙' : '☀️';
    }
}

// Renderização de vídeos
function renderVideos(videosToRender) {
    videosContainer.innerHTML = '';
    
    if (videosToRender.length === 0) {
        showEmptyState();
        return;
    }
    
    hideEmptyState();
    
    videosToRender.forEach((video, index) => {
        const card = createVideoCard(video, index);
        videosContainer.appendChild(card);
    });
}

function createVideoCard(video, index) {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.onclick = () => playVideo(index);
    
    const thumbnail = video.thumbnail || generateThumbnailPlaceholder(video.title);
    
    card.innerHTML = `
        <img src="${thumbnail}" alt="${video.title}" class="video-thumbnail" 
             onerror="this.src='data:image/svg+xml,${encodeURIComponent(generateSVGPlaceholder(video.title))}'">
        <div class="play-icon"></div>
        <div class="video-card-info">
            <h3 class="video-card-title">${video.title}</h3>
            <p class="video-card-details">
                ${video.duration ? video.duration : ''} 
                ${video.duration && video.date ? '•' : ''} 
                ${video.date ? video.date : ''}
            </p>
        </div>
    `;
    
    return card;
}

// Geração de placeholders
function generateSVGPlaceholder(title) {
    const color = getColorFromString(title);
    return `
        <svg width="400" height="225" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="225" fill="${color}"/>
            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" 
                  font-family="Arial" font-size="20" fill="white" opacity="0.7">
                ${title.substring(0, 20)}
            </text>
        </svg>
    `;
}

function getColorFromString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = hash % 360;
    return `hsl(${hue}, 50%, 40%)`;
}

// Controle do player
function playVideo(index) {
    const video = filteredVideos[index];
    
    videoGrid.classList.add('hidden');
    videoPlayer.classList.remove('hidden');
    
    mainVideo.src = video.file;
    videoTitle.textContent = video.title;
    videoDetails.textContent = `${video.duration ? video.duration : ''} ${video.duration && video.date ? '•' : ''} ${video.date ? video.date : ''}`;
    
    mainVideo.play();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToGrid() {
    videoPlayer.classList.add('hidden');
    videoGrid.classList.remove('hidden');
    mainVideo.pause();
    mainVideo.src = '';
}

// Sistema de busca
function searchVideos(query) {
    const lowerQuery = query.toLowerCase().trim();
    
    if (lowerQuery === '') {
        filteredVideos = [...allVideos];
    } else {
        filteredVideos = allVideos.filter(video => 
            video.title.toLowerCase().includes(lowerQuery)
        );
    }
    
    renderVideos(filteredVideos);
}

// Estado vazio
function showEmptyState() {
    videosContainer.classList.add('hidden');
    emptyState.classList.remove('hidden');
}

function hideEmptyState() {
    videosContainer.classList.remove('hidden');
    emptyState.classList.add('hidden');
}

// Eventos
function setupEventListeners() {
    backBtn.addEventListener('click', backToGrid);
    
    searchInput.addEventListener('input', (e) => {
        searchVideos(e.target.value);
    });

    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        toggleTheme();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!videoPlayer.classList.contains('hidden')) {
                backToGrid();
            }
        }
    });
}

// Execução
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}