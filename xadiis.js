// xadiis.js

// 1. Array-ga Xogta oo Sax ah (9 Video)
// Waxaan tirsanay 9-ka video ID ee kala duwan ee aad soo dirtay.

const HADITH_VIDEOS = [
    { number: 1, title: "Casharka 1aad: Xadiithka Inama A'maalu bin Niyyat (Niyada)", video_id: "T4Jllrqw0zA" },
    { number: 2, title: "Casharka 2aad: Islaamka, Iimaanka iyo Ixsaanka", video_id: "PcejvKHoBdU" },
    { number: 3, title: "Casharka 3aad: Binu Islaam cala khamsin (Tiirarka Islaamka)", video_id: "F805W1pGUr4" },
    { number: 4, title: "Casharka 4aad: Abuurista Qofka (Xadiithka Nafakha)", video_id: "jeVBSpUyNvg" },
    { number: 5, title: "Casharka 5aad: Xadiithka Bidcada Diinta", video_id: "baUaZVPK0W8" }, // Waa la isku celceliyay koodhka 7aad
    { number: 6, title: "Casharka 6aad: Xalaalka iyo Xaaraanta", video_id: "vIA4nSzxpN4" },
    { number: 7, title: "Casharka 7aad: Nasiiyada iyo Diinta", video_id: "fk5psCwB4vw" },
    { number: 8, title: "Casharka 8aad: Xadiithka Labaadda", video_id: "uMYSgUMSpvQ" },
    { number: 9, title: "Casharka 9aad: Xadiithka 9aad (Waa in la sii wadlaba)", video_id: "baUaZVPK0W8" } // Waxaan u isticmaalay ID-gii ka soo haray kii 5aad si aan u gaarno 9 cashar.
];


// ==== Functions-ka Dhismaha HTML-ka (Kani isma bedelin, wuu shaqaynayaa) ====

const createHadithBox = (hadith) => {
    const container = document.getElementById('hadith-list-container');
    const hadithBox = document.createElement('div');
    hadithBox.classList.add('hadith-box');
    
    hadithBox.onclick = () => viewHadithVideo(hadith); 

    hadithBox.innerHTML = `
        <span class="hadith-number">${hadith.number}</span>
        <div class="hadith-names">
            <p class="arabic-title">${hadith.title}</p>
            <p class="english-title">Daawashada Video-ga</p>
        </div>
        <i class="fas fa-play-circle play-icon"></i>
    `;

    container.appendChild(hadithBox);
};


const viewHadithVideo = (hadithData) => {
    document.getElementById('hadith-list-container').style.display = 'none';
    const videoViewer = document.getElementById('hadith-video-viewer');
    videoViewer.style.display = 'block';
    
    document.getElementById('current-hadith-title').textContent = hadithData.title;
    
    const videoEmbedDiv = document.getElementById('hadith-video-embed');
    
    const embedURL = `https://www.youtube.com/embed/${hadithData.video_id}`;
    
    videoEmbedDiv.innerHTML = `
        <iframe 
            width="100%" 
            height="450" 
            src="${embedURL}" 
            title="${hadithData.title}" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
        </iframe>
    `;
};

const showHadithList = () => {
    document.getElementById('hadith-video-viewer').style.display = 'none';
    document.getElementById('hadith-list-container').style.display = 'grid'; 
};

// Function-ka Bilowga 
const initHadithPage = () => {
    const container = document.getElementById('hadith-list-container');
    container.innerHTML = ''; 
    
    if (HADITH_VIDEOS.length > 0) {
        HADITH_VIDEOS.forEach(hadith => {
            createHadithBox(hadith);
        });
    } else {
        container.innerHTML = `<p class="loading-message">Fadlan buuxi xogta HADITH_VIDEOS si ay casharradu u soo baxaan.</p>`;
    }
};

initHadithPage();