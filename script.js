function animateCount(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    let current = start;
    const increment = Math.ceil((end - start) / (duration / 100));

    const interval = setInterval(() => {
        current += increment;
        if (current >= end) {
            clearInterval(interval);
            current = end; // Ensure it ends at the exact number
        }
        element.innerText = current.toLocaleString(); // Format with commas
    }, 100);
}

document.addEventListener('DOMContentLoaded', function() {
    animateCount('beneficiary-count', 0, 25475, 1500);
    animateCount('youth-facilitator-count', 0, 6549, 1500);
    animateCount('implementation-count', 0, 25, 1500);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.remove('active');
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll to top button
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Admin panel functions
const adminPanel = document.getElementById('adminPanel');

function checkAdminAccess() {
    const password = prompt('Masukkan kode akses admin:');
    if (password === 'pkbilampung2025') {
        openAdmin();
    } else if (password !== null) {
        alert('Kode akses salah!');
    }
}

function openAdmin() {
    adminPanel.style.display = 'block';
    adminPanel.setAttribute('aria-hidden', 'false');
}

function closeAdmin() {
    adminPanel.style.display = 'none';
    adminPanel.setAttribute('aria-hidden', 'true');
}

// Data containers
const newsContainer = document.getElementById('news-container');
const eventsContainer = document.getElementById('events-container');
const orgContainer = document.getElementById('org-container');

// Add news
function addNews() {
    const title = document.getElementById('newsTitle').value.trim();
    const date = document.getElementById('newsDate').value;
    const excerpt = document.getElementById('newsExcerpt').value.trim();
    const icon = document.getElementById('newsIcon').value.trim() || '📰';

    if (!title || !date || !excerpt) {
        alert('Harap isi semua field!');
        return;
    }

    const formattedDate = new Date(date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const newsCard = document.createElement('div');
    newsCard.className = 'news-card';
    newsCard.innerHTML = `
        <div class="news-image">${icon}</div>
        <div class="news-content">
            <div class="news-date">${formattedDate}</div>
            <h3 class="news-title">${title}</h3>
            <p class="news-excerpt">${excerpt}</p>
            <a href="#" class="read-more">Baca Selengkapnya →</a>
        </div>
    `;

    newsContainer.insertBefore(newsCard, newsContainer.firstChild);

    // Clear form
    document.getElementById('newsTitle').value = '';
    document.getElementById('newsDate').value = '';
    document.getElementById('newsExcerpt').value = '';
    document.getElementById('newsIcon').value = '';

    alert('Berita berhasil ditambahkan!');
}

// Add event
function addEvent() {
    const title = document.getElementById('eventTitle').value.trim();
    const date = document.getElementById('eventDate').value;
    const description = document.getElementById('eventDescription').value.trim();

    if (!title || !date || !description) {
        alert('Harap isi semua field!');
        return;
    }

    const formattedDate = new Date(date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const eventItem = document.createElement('div');
    eventItem.className = 'event-item';
    eventItem.innerHTML = `
        <div class="event-date">${formattedDate}</div>
        <div class="event-content">
            <h3 class="event-title">${title}</h3>
            <p class="event-description">${description}</p>
        </div>
    `;

    eventsContainer.insertBefore(eventItem, eventsContainer.firstChild);

    // Clear form
    document.getElementById('eventTitle').value = '';
    document.getElementById('eventDate').value = '';
    document.getElementById('eventDescription').value = '';

    alert('Acara berhasil ditambahkan!');
}

// Add organization member
function addOrgMember() {
    const name = document.getElementById('orgName').value.trim();
    const position = document.getElementById('orgPosition').value.trim();
    const avatar = document.getElementById('orgAvatar').value.trim().toUpperCase();

    if (!name || !position || !avatar || avatar.length > 2) {
        alert('Harap isi semua field dengan benar! Inisial maksimal 2 huruf.');
        return;
    }

    const orgCard = document.createElement('div');
    orgCard.className = 'org-card';
    orgCard.innerHTML = `
        <div class="org-avatar">${avatar}</div>
        <h3 class="org-name">${name}</h3>
        <p class="org-position">${position}</p>
    `;

    orgContainer.appendChild(orgCard);

    // Clear form
    document.getElementById('orgName').value = '';
    document.getElementById('orgPosition').value = '';
    document.getElementById('orgAvatar').value = '';

    alert('Anggota organisasi berhasil ditambahkan!');
}

// Close admin panel when clicking outside content
adminPanel.addEventListener('click', (e) => {
    if (e.target === adminPanel) {
        closeAdmin();
    }
});

// Debugging: Check if elements are available
console.log('Hamburger:', document.querySelector('.hamburger'));
console.log('Nav Menu:', document.querySelector('.nav-menu'));
