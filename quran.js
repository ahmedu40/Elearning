const getAllsurah = async () => {

    let request = await fetch("http://api.alquran.cloud/v1/quran/en.sahih");
    let response = await request.json();

   response.data.surahs.forEach(element => {
    
    CreateDom(element);
   });




}
const viewSurahAyahs = async (surahData) => {
    // 1. Muuqaalka la diyaarinayo
    document.getElementById('surah-list-container').style.display = 'none';
    document.getElementById('ayah-viewer').style.display = 'block';
    document.getElementById('current-surah-title').textContent = `${surahData.englishName} - (${surahData.name})`;
    const ayahContentDiv = document.getElementById('ayah-content');
    ayahContentDiv.innerHTML = 'Fadlan sug, xogta iyo codka ayaa imaanaya...'; // Fariin cusub
    
    const surahNumber = surahData.number;
    
    // 2. Hal Mar oo Labo Codsi (API Calls) ah
    
    // A. Codsiga Qoraalka (Carabi iyo English)
    const textRequest = fetch(`http://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,en.sahih`);
    
    // B. Codsiga Codka (Audio) ee Sheekh Alafasy
    const audioRequest = fetch(`http://api.alquran.cloud/v1/surah/${surahNumber}/ar.alafasy`);
    
    try {
        // Sug inta labada codsi isku mar imanayaan
        const [textResponse, audioResponse] = await Promise.all([textRequest, audioRequest]);
        
        const textData = await textResponse.json();
        const audioData = await audioResponse.json();

        // Xogta la kala soo baxay
        const arabicAyahs = textData.data[0].ayahs;
        const englishAyahs = textData.data[1].ayahs;
        const audioAyahs = audioData.data.ayahs; // Halkan waa liiska codadka

        ayahContentDiv.innerHTML = ''; // Nadiifi fariintii sugidda

        // 3. Loop-ka: Isku-dhafka Qoraalka, Tarjumaadda, iyo Codka
        arabicAyahs.forEach((arabicAyah, index) => {
            const englishAyah = englishAyahs[index];
            const currentAudio = audioAyahs[index]; // Codka Ayah-da hadda
            
            const ayahDiv = document.createElement('div');
            ayahDiv.classList.add('ayah');

            // Qaybta Audio Player-ka: Waxaan isticmaalaynaa URL-ka codka ah
            const audioPlayer = `
                <audio controls>
                    <source src="${currentAudio.audio}" type="audio/mpeg">
                    Browser-kaagu ma taageero ciyaartoyga codka.
                </audio>
            `;

            ayahDiv.innerHTML = `
                <div class="ayah-header">
                    <span class="ayah-number-badge">Ayah ${arabicAyah.numberInSurah}</span>
                    ${audioPlayer} 
                </div>
                <p class="ayah-arabic">${arabicAyah.text}</p>
                <p class="ayah-translation">${englishAyah.text}</p>
                <hr>
            `;
            ayahContentDiv.appendChild(ayahDiv);
        });
        
    } catch (error) {
        ayahContentDiv.innerHTML = "<p>Cilad ayaa dhacday, codka iyo qoraalka lama soo wada heli karo. Fadlan internet-kaaga hubi.</p>";
        console.error("Error fetching surah content and audio:", error);
    }
};

// ... (Koodhkaaga kale ee getAllsurah, CreateDom, iyo showSurahList wuxuu ahaanayaa sidii hore)

const showSurahList = () => {
    document.getElementById('surah-list-container').style.display = 'grid'; // ama 'flex'
    document.getElementById('ayah-viewer').style.display = 'none';
};

const CreateDom = (surah) => {
    const container = document.getElementById('surah-list-container');
    
    const surahBox = document.createElement('div');
    surahBox.classList.add('surah-box');
    
    // Waxaan ku xiraynaa shaqo ah in markii la riixo uu Ayadaha furi doono.
    // Xogta Surah-da ayaan u dhiibeynaa (passing the data).
    surahBox.onclick = () => viewSurahAyahs(surah); 

    surahBox.innerHTML = `
        <span class="surah-number">${surah.number}</span>
        <div class="surah-names">
            <p class="arabic-name">${surah.name}</p>
            <p class="english-name">${surah.englishName}</p>
        </div>
        <p class="ayah-count">${surah.ayahs.length} Ayah</p>
    `;

    container.appendChild(surahBox);
};

getAllsurah();