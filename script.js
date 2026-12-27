const placesData = [
    {
        name: "Gadhi Bhit (Mithi Viewpoint)",
        category: "local",
        categoryLabel: "Mithi Local & Family",
        location: "Gaddhi Bhit Road, Mithi",
        image: "./img/gadhibhit.jpg",
        shortDesc: "Mithi shehar ka sab se ooncha sand dune viewpoint jahan se pooray shehar ka dilkash manzar nazar aata hai.",
        fullDesc: "Gadhi Bhit Mithi shehar ki sab se mashhoor aur oonchi jagah hai jo ek rait ke teelay (sand dune) par bani hai. Yahan se din mein door tak phelay Thar ke manazir aur raat ko Mithi shehar ki jagmagati roshniyan nazar aati hain.",
        tip: "Ghuroob-e-aftab (sunset) ke waqt ya raat mein jayein, aur barsaat ke mausam mein yahan ka nazara sab se haseen hota hai."
    },
    {
        name: "New Gadhi Bhit Hill Station",
        category: "local",
        categoryLabel: "Mithi Local & Family",
        location: "PRF7+R6V, Mithi",
        image: "./img/new gadgibhit.jpg",
        shortDesc: "Mithi ke qareeb naya banaya gaya hill station point jo family picnic aur sukoon ke liye behtareen hai.",
        fullDesc: "New Gadhi Bhit par Sindh Tourism ki janib se rest house aur baithne ki jagah banayi gayi hai jahan se Mithi ka aerial view dikhai deta hai. Bachon aur family ke saath shaam guzarne ke liye yeh ek pur-sukoon jagah hai.",
        tip: "August se February ke darmiyan ka mausam yahan ghoomne ke liye sab se khushgawar hota hai."
    },
    {
        name: "Shivalya Mandir (Tara Chand Temple)",
        category: "local",
        categoryLabel: "Mithi Local & Family",
        location: "Mithi City, Tharparkar",
        image: "./img/Shivalya Mandir.jpg",
        shortDesc: "Mithi ka taqreeban 200 saal purana tareekhi mandir jo mazhabi ham-ahangi ki pehchan hai.",
        fullDesc: "Shivala Tara Chand Temple Mithi shehar ki tareekh aur saqafat ka ek ahem hissa hai. Yeh pur-sukoon ibadatgah apni qadeem banawat aur Tharparkar ki pur-aman riwayat ki wajah se mashhoor hai.",
        tip: "Subah 5 se 11:30 baje ya shaam 4:30 se raat 11 baje ke darmiyan visit karein."
    },
    {
        name: "Naukot Fort (Gateway to Thar)",
        category: "coastal",
        categoryLabel: "Coastal & Historical",
        location: "Naukot, Mithi Taluka",
        image: "./img/Naukot Fort.jpg",
        shortDesc: "1814 mein Mir Karam Ali Khan Talpur ka banaya gaya tareekhi qila jise Thar ka darwaza kaha jata hai.",
        fullDesc: "Mithi ke raste mein Naukot shehar ke qareeb yeh qila pakki eenton (baked bricks) aur mitti ke gaaray se banaya gaya tha. Is ki oonchi deewarein aur burj Talpur daur ki fan-e-tameer ka shahkar hain.",
        tip: "November se February ke darmiyan din ki roshni mein jayein kyunki garmiyon mein yahan dhoop kaafi tez hoti hai."
    },
    {
        name: "Marvi's Well (Marvi Jo Khooh)",
        category: "coastal",
        categoryLabel: "Coastal & Historical",
        location: "Bhalwa Village, Tharparkar",
        image: "./img/marvi.jpg",
        shortDesc: "Sindh ki mashhoor lok dastan Umar Marvi se mansoob tareekhi kunwan aur cultural museum.",
        fullDesc: "Bhalwa gaon mein waqia yeh kunwan Marvi ki apni dharti aur logon se wafa ki alamat hai. Is ke qareeb ek chota museum bhi bana hai aur shaam ko local fankar Shah Abdul Latif Bhittai ka kalam gaate hain.",
        tip: "Shaam ke waqt jayein taake aap live Thari music aur lok geeton ka lutf utha sakein."
    },
    {
        name: "Karoonjhar Mountains & Sardharo",
        category: "adventure",
        categoryLabel: "Waterfalls & Adventure",
        location: "Nagarparkar, Tharparkar",
        image: "./img//Karoonjhar.jpg",
        shortDesc: "Surkh granite ke pahad, barsati aabshaar aur Sardharo ke thande chashme.",
        fullDesc: "Nagarparkar ke Karoonjhar pahad apni khoobsurat chattanon, hiking tracks, aur qadeem Jain mandiron ki wajah se poore Pakistan mein mashhoor hain. Barsaat ke baad yahan chote aabshaar aur nadiyan behne lagti hain.",
        tip: "Hiking ke liye mazboot jootay pehnein aur apni gaadi ka fuel tank Islamkot ya Mithi se full karwa lein."
    }
];

const grid = document.getElementById('places-grid');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');

// Modal Elements
const modal = document.getElementById('place-modal');
const closeModal = document.getElementById('close-modal');
const modalImg = document.getElementById('modal-img');
const modalTag = document.getElementById('modal-tag');
const modalTitle = document.getElementById('modal-title');
const modalLocation = document.getElementById('modal-location');
const modalDesc = document.getElementById('modal-desc');
const modalTip = document.getElementById('modal-tip');

let currentCategory = 'all';

function renderPlaces() {
    const searchTerm = searchInput.value.toLowerCase();
    grid.innerHTML = '';

    const filtered = placesData.filter(place => {
        const matchesCategory = currentCategory === 'all' || place.category === currentCategory;
        const matchesSearch = place.name.toLowerCase().includes(searchTerm) || 
                              place.location.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #94a3b8;">Koi jagah nahi mili. Kuch aur search karein.</p>';
        return;
    }

    filtered.forEach(place => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${place.image}" alt="${place.name}">
            <div class="card-body">
                <span class="card-tag">${place.categoryLabel}</span>
                <h3>${place.name}</h3>
                <p>${place.shortDesc}</p>
                <button class="details-btn">Tafseel Dekhein ↗</button>
            </div>
        `;

        card.querySelector('.details-btn').addEventListener('click', () => openModal(place));
        grid.appendChild(card);
    });
}

function openModal(place) {
    modalImg.src = place.image;
    modalTag.textContent = place.categoryLabel;
    modalTitle.textContent = place.name;
    modalLocation.textContent = `📍 ${place.location}`;
    modalDesc.textContent = place.fullDesc;
    modalTip.textContent = place.tip;
    modal.style.display = 'flex';
}

closeModal.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderPlaces();
    });
});

searchInput.addEventListener('input', renderPlaces);

renderPlaces();
