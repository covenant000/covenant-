




// Dummy agents data
const agents = [
    { id: 1, name: 'John Doe', email: 'john@example.com', whatsapp: 'https://wa.me/+2347085534712', image: 'https://via.placeholder.com/150x150?text=John+Doe', location: 'Ado Ekiti' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', whatsapp: 'https://wa.me/+2347085534712', image: 'https://via.placeholder.com/150x150?text=Jane+Smith', location: 'Ado Ekiti' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', whatsapp: 'https://wa.me/07085534712', image: 'https://via.placeholder.com/150x150?text=Bob+Johnson', location: 'Ado Ekiti' }
];

// Dummy houses data//
const houses = [
    { id: 1, title: 'Cozy Apartment', description: '2 bedroom apartment in downtown.', price: '₦120,000/month', images: ['https://via.placeholder.com/300x200?text=House+1+Img1', 'https://via.placeholder.com/300x200?text=House+1+Img2', 'https://via.placeholder.com/300x200?text=House+1+Img3'], agentId: 1, location: 'Ado Ekiti' },
    { id: 2, title: 'Spacious House', description: '4 bedroom house with garden.', price: '₦250,000/month', images: ['https://via.placeholder.com/300x200?text=House+2+Img1', 'https://via.placeholder.com/300x200?text=House+2+Img2'], agentId: 2, location: 'Ado Ekiti' },
    { id: 3, title: 'Modern Condo', description: '1 bedroom condo with city view.', price: '₦150,000/month', images: ['https://via.placeholder.com/300x200?text=House+3+Img1'], agentId: 3, location: 'Ado Ekiti' }
];

// Load agents list on agents.html
function loadAgents() {
    const agentsList = document.getElementById('agents-list');
    if (!agentsList) return;

    agents.forEach(agent => {
        const avgRating = getAverageRating(agent.id);
        const agentDiv = document.createElement('div');
        agentDiv.className = 'col-md-4 mb-4';
        agentDiv.innerHTML = `
            <div class="card h-100">
                <img src="${agent.image}" class="card-img-top" alt="${agent.name}">
                <div class="card-body">
                    <h5 class="card-title">${agent.name} <span class="badge bg-success">Verified</span></h5>
                    <p class="card-text">Location: ${agent.location}</p>
                    <p class="card-text">Email: ${agent.email}</p>
                    <p class="card-text">WhatsApp: <a href="${agent.whatsapp}" target="_blank">Contact</a></p>
                    <p class="card-text">Average Rating: ${avgRating.toFixed(1)} / 5</p>
                    <a href="${agent.whatsapp}?text=${encodeURIComponent('Hello, I would like to inquire about your services.')}" class="btn btn-primary" target="_blank">Contact</a>
                    <a href="rate.html?agent=${agent.id}" class="btn btn-secondary">Rate</a>
                </div>
            </div>
        `;
        agentsList.appendChild(agentDiv);
    });
}

// Load houses list on houses.html
function loadHouses() {
    const housesList = document.getElementById('houses-list');
    if (!housesList) return;

    houses.forEach(house => {
        const agent = agents.find(a => a.id === house.agentId);
        const houseDiv = document.createElement('div');
        houseDiv.className = 'col-md-4 mb-4';
        let imageHtml = '';
        if (house.images.length > 1) {
            imageHtml = `
                <div id="carousel-${house.id}" class="carousel slide" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        ${house.images.map((img, index) => `
                            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                                <img src="${img}" class="d-block w-100" alt="${house.title} image ${index + 1}">
                            </div>
                        `).join('')}
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carousel-${house.id}" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carousel-${house.id}" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>
            `;
        } else {
            imageHtml = `<img src="${house.images[0]}" class="card-img-top" alt="${house.title}">`;
        }
        houseDiv.innerHTML = `
            <div class="card h-100">
                ${imageHtml}
                <div class="card-body">
                    <h5 class="card-title">${house.title}</h5>
                    <p class="card-text">${house.description}</p>
                    <p class="card-text">Price: ${house.price}</p>
                    <p class="card-text">Agent: ${agent.name}</p>
                    <a href="${agent.whatsapp}?text=${encodeURIComponent(`Hello, I am interested in your property: ${house.title}`)}" class="btn btn-primary" target="_blank">Contact Agent</a>
                </div>
            </div>
        `;
        housesList.appendChild(houseDiv);
    });
}

// Populate agent select
function populateAgentSelect() {
    const selects = document.querySelectorAll('select[name="agent"]');
    selects.forEach(select => {
        agents.forEach(agent => {
            const option = document.createElement('option');
            option.value = agent.id;
            option.textContent = agent.name;
            select.appendChild(option);
        });
    });
}

// Handle contact form
function handleContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Message sent successfully!');
        form.reset();
    });
}

// Handle rate form
function handleRateForm() {
    const form = document.getElementById('rate-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const agentId = form.agent.value;
        const rating = parseInt(form.rating.value);
        const comment = form.comment.value;

        const ratings = getRatings(agentId);
        ratings.push({ rating, comment });
        localStorage.setItem(`ratings_${agentId}`, JSON.stringify(ratings));

        alert('Rating submitted!');
        form.reset();
    });
}

// Get ratings from localStorage
function getRatings(agentId) {
    const stored = localStorage.getItem(`ratings_${agentId}`);
    return stored ? JSON.parse(stored) : [];
}

// Calculate average rating
function getAverageRating(agentId) {
    const ratings = getRatings(agentId);
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
    return sum / ratings.length;
}

// Set selected agent from URL param
function setSelectedAgent() {
    const urlParams = new URLSearchParams(window.location.search);
    const agentId = urlParams.get('agent');
    if (agentId) {
        const selects = document.querySelectorAll('select[name="agent"]');
        selects.forEach(select => select.value = agentId);
    }
}

// Add swipe functionality to carousels
function addSwipeToCarousels() {
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carousel => {
        let startX, startY, endX, endY;
        const threshold = 50; // minimum distance for swipe

        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });

        carousel.addEventListener('touchmove', (e) => {
            if (!startX || !startY) return;
            endX = e.touches[0].clientX;
            endY = e.touches[0].clientY;
        });

        carousel.addEventListener('touchend', (e) => {
            if (!startX || !startY || !endX || !endY) return;

            const diffX = startX - endX;
            const diffY = startY - endY;

            // Check if horizontal swipe is greater than vertical
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    // Swipe left, next
                    const nextBtn = carousel.querySelector('.carousel-control-next');
                    if (nextBtn) nextBtn.click();
                } else {
                    // Swipe right, prev
                    const prevBtn = carousel.querySelector('.carousel-control-prev');
                    if (prevBtn) prevBtn.click();
                }
            }

            // Reset
            startX = startY = endX = endY = null;
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadAgents();
    loadHouses();
    addSwipeToCarousels();
    populateAgentSelect();
    handleContactForm();
    handleRateForm();
    setSelectedAgent();
});
