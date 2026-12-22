// ============ MGA PROJECT (dito mo lang i-edit ang mga projects) ============
// images: lagay ang mga picture na nasa folder na "image". Kapag walang file, kusa itong hindi ipapakita.
// url: iwanang "" kung wala pang link (mawawala ang "Visit" button).
const PROJECTS = [
    {
        title: 'MEFLUE',
        tag: 'SOCIAL APP · PWA',
        desc: 'A social media app I built from scratch. You can sign up, post photos, like, comment, follow people, and chat. It runs on Firebase and installs on your phone like a real app.',
        details: [
            'Built with HTML, CSS, JavaScript and Firebase',
            'Real accounts with email verification',
            'Posts, photo posts, follows, notifications and messenger',
            'Installable on the phone (PWA)'
        ],
        images: ['image/apple-touch-icon.png', 'image/meflue-2.jpg'],
        url: 'https://artmac347.github.io/MEFLUE/'
    },
    {
        title: 'Banig ni Mama',
        tag: 'BUSINESS WEBSITE',
        desc: "A simple website for my mother's handwoven banig (traditional mats). People can see the designs and contact us.",
        details: [
            'Mobile-friendly layout',
            'Search for designs',
            'Contact details and copy-number button for GCash'
        ],
        images: ['image/banig-hero.jpg', 'image/banig-diamond.jpg', 'image/project7-1.jpg', 'image/project7-2.jpg'],
        url: 'https://artmac347.github.io/traditional-banig/'
    },
    {
        title: 'LOCKED IN',
        tag: 'LIFE TRACKER · PWA',
        desc: 'My own tracker app for money, work and daily goals. It works on my phone even without internet and keeps the data on my device.',
        details: [
            'Wallets, income, expenses and transfers',
            'Work and goal tracking',
            'Works offline (PWA)'
        ],
        images: ['image/lockin.jpg', 'image/lockedin-2.jpg'],
        url: 'https://artmac347.github.io/my.tracker/'
    },
    {
        title: 'Web Development',
        tag: 'PRACTICE WEBSITE',
        desc: 'A website where I practiced smooth animations and layouts that fit phones and laptops.',
        details: ['Responsive layout', 'Scroll animations'],
        images: ['image/Life lately.jpg'],
        url: 'https://artmac347.github.io/web.development/'
    },
    {
        title: 'Web Design',
        tag: 'UI DESIGN',
        desc: 'A design project where I focused on a clean layout that is easy to read and use.',
        details: ['Clean layout', 'Simple colors and fonts'],
        images: ['image/design.jpg'],
        url: 'https://artmac347.github.io/web-design/'
    },
    {
        title: 'Logo Design',
        tag: 'BRANDING',
        desc: 'Logo ideas I made for different kinds of brands.',
        details: ['Simple, easy-to-remember logos', 'Made to look good on small and big sizes'],
        images: ['image/Design That Speaks Your Brand.jpg', 'image/Logo2.png', 'image/Logo3.jpg', 'image/Logo4.jpg'],
        url: ''
    },
    {
        title: 'Brand Identity',
        tag: 'BRANDING',
        desc: 'A small brand package with logo, colors and style.',
        details: ['Logo', 'Color palette', 'Fonts and style'],
        images: ['image/Professional Brand Identity Design _ Modern Logo & Business Branding.jpg'],
        url: 'https://artmac347.github.io/Killy/'
    },
    {
        title: 'Ballpen Art',
        tag: 'ART',
        desc: 'Portraits and drawings that I make with a ballpen, line by line.',
        details: ['Portraits', 'Detailed line work'],
        images: ['image/ballpin-art.jpg', 'image/eye.jpg', 'image/pac.jpg'],
        url: 'https://artmac347.github.io/Killy/'
    },
    {
        title: 'Traditional Art',
        tag: 'ART',
        desc: 'Drawings and illustrations made by hand and in digital form.',
        details: ['Hand-drawn pieces', 'Digital illustrations'],
        images: ['image/traditional-art.jpg', 'image/m.jpg', 'image/h.png', 'image/c.jpg', 'image/c2.jpg'],
        url: 'https://artmac347.github.io/Killy/'
    }
];

// ============ HELPERS ============
function h(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
}

// tingnan kung may ganoong picture talaga (para walang sirang larawan)
function probe(src) {
    return new Promise(resolve => {
        const img = new Image();
        const enc = encodeURI(src);
        img.onload = () => resolve(enc);
        img.onerror = () => resolve(null);
        img.src = enc;
    });
}

// ============ LIGHTBOX (pag clinick ang picture, lalaki ito) ============
const lb = {
    root: document.getElementById('lightbox'),
    img: document.getElementById('lightboxImg'),
    cap: document.getElementById('lightboxCap'),
    prev: document.getElementById('lightboxPrev'),
    next: document.getElementById('lightboxNext'),
    list: [],
    i: 0
};

function openLightbox(list, index, caption) {
    if (!list || !list.length) return;
    lb.list = list;
    lb.i = index || 0;
    lb.caption = caption || '';
    showLightbox();
    lb.root.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function showLightbox() {
    lb.img.src = lb.list[lb.i];
    lb.img.alt = lb.caption;
    lb.cap.textContent = (lb.caption ? lb.caption + ' · ' : '') + (lb.i + 1) + ' / ' + lb.list.length;
    const many = lb.list.length > 1;
    lb.prev.style.display = many ? 'flex' : 'none';
    lb.next.style.display = many ? 'flex' : 'none';
}

function stepLightbox(d) {
    lb.i = (lb.i + d + lb.list.length) % lb.list.length;
    showLightbox();
}

function closeLightbox() {
    lb.root.classList.remove('show');
    lb.img.src = '';
    // kung may bukas pang modal, huwag ibalik ang scroll
    if (!document.querySelector('.modal.show')) document.body.style.overflow = 'auto';
}

lb.prev.addEventListener('click', e => { e.stopPropagation(); stepLightbox(-1); });
lb.next.addEventListener('click', e => { e.stopPropagation(); stepLightbox(1); });
document.getElementById('lightboxClose').addEventListener('click', e => { e.stopPropagation(); closeLightbox(); });
lb.root.addEventListener('click', e => { if (e.target === lb.root) closeLightbox(); });

// ============ PROJECT CARDS ============
const projectsBox = document.getElementById('projects');

PROJECTS.forEach((p, idx) => {
    p._ok = Promise.all(p.images.map(probe)).then(list => list.filter(Boolean));

    const card = h('div', 'project-card');

    const imgBox = h('div', 'project-image');
    const ph = h('div', 'project-ph', p.title.charAt(0));
    imgBox.append(ph);
    card.append(imgBox);

    const body = h('div', 'project-content');
    body.append(h('div', 'project-dot'), h('h3', '', p.title), h('span', 'tag', p.tag), h('p', '', p.desc));

    const btns = h('div', 'project-buttons');
    const more = h('button', 'details', 'View Gallery & Details');
    more.type = 'button';
    more.addEventListener('click', () => openProject(idx));
    btns.append(more);
    if (p.url) {
        const a = h('a', 'details', 'Visit project');
        a.href = p.url;
        a.target = '_blank';
        a.rel = 'noopener';
        btns.append(a);
    }
    body.append(btns);
    card.append(body);
    projectsBox.append(card);

    // lagay ang unang picture na totoong nag-load, at clickable ito
    p._ok.then(list => {
        if (!list.length) return;
        const img = document.createElement('img');
        img.src = list[0];
        img.alt = p.title;
        img.loading = 'lazy';
        ph.remove();
        imgBox.append(img);
        imgBox.classList.add('zoomable');
        imgBox.title = 'Click to enlarge';
        imgBox.addEventListener('click', () => openLightbox(list, 0, p.title));
    });
});

// ============ PROJECT MODAL ============
const pm = document.getElementById('projectModal');
const pmTitle = document.getElementById('pmTitle');
const pmDesc = document.getElementById('pmDesc');
const pmList = document.getElementById('pmList');
const pmGallery = document.getElementById('pmGallery');
const pmLinks = document.getElementById('pmLinks');

async function openProject(idx) {
    const p = PROJECTS[idx];
    pmTitle.textContent = p.title;
    pmDesc.textContent = p.desc;
    pmList.replaceChildren();
    (p.details || []).forEach(t => pmList.append(h('li', '', '✓ ' + t)));
    pmLinks.replaceChildren();
    if (p.url) {
        const a = h('a', 'modal-btn', 'Visit project →');
        a.href = p.url; a.target = '_blank'; a.rel = 'noopener';
        pmLinks.append(a);
    }
    const c = h('button', 'modal-btn', 'Contact me');
    c.type = 'button';
    c.addEventListener('click', () => { closeProject(); scrollToSection('contact'); });
    pmLinks.append(c);

    pmGallery.replaceChildren(h('p', 'gallery-note', 'Loading pictures…'));
    pm.classList.add('show');
    document.body.style.overflow = 'hidden';

    const list = await p._ok;
    pmGallery.replaceChildren();
    if (!list.length) {
        pmGallery.append(h('p', 'gallery-note', 'Pictures coming soon.'));
        return;
    }
    list.forEach((src, i) => {
        const item = h('div', 'gallery-item');
        const img = document.createElement('img');
        img.src = src;
        img.alt = p.title + ' ' + (i + 1);
        img.loading = 'lazy';
        item.append(img);
        item.title = 'Click to enlarge';
        item.addEventListener('click', () => openLightbox(list, i, p.title));
        pmGallery.append(item);
    });
}

function closeProject() {
    pm.classList.remove('show');
    document.body.style.overflow = 'auto';
}
document.getElementById('pmClose').addEventListener('click', closeProject);

// ============ SERVICE MODALS ============
function openServiceModal(idx) {
    document.getElementById(`service-modal-${idx}`).classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeServiceModal(idx) {
    document.getElementById(`service-modal-${idx}`).classList.remove('show');
    document.body.style.overflow = 'auto';
}

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

window.addEventListener('keydown', (e) => {
    if (lb.root.classList.contains('show')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') stepLightbox(1);
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        return;
    }
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(m => m.classList.remove('show'));
        document.body.style.overflow = 'auto';
    }
});

// ============ SCROLL ANIMATION OBSERVER ============
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

document.querySelectorAll('.hero-content, .hero-avatar, .about-image, .about-content, .services-title, .card, .portfolio-title, .project-card, .contact-title, .contact-info, .contact-form').forEach(el => {
    observer.observe(el);
});

// ============ NAV ON SCROLL ============
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.pageYOffset > 50) nav.classList.add('nav-scrolled');
    else nav.classList.remove('nav-scrolled');
});

// ============ TYPING ANIMATION ============
const typingTexts = ['Web Developer', 'Web Designer', 'Ballpen Artist', 'Digital Artist'];
let textIndex = 0, charIndex = 0;
const typingElement = document.getElementById('typingText');

function type() {
    if (charIndex < typingTexts[textIndex].length) {
        typingElement.textContent += typingTexts[textIndex].charAt(charIndex++);
        setTimeout(type, 80);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        typingElement.textContent = typingTexts[textIndex].substring(0, --charIndex);
        setTimeout(erase, 40);
    } else {
        textIndex = (textIndex + 1) % typingTexts.length;
        setTimeout(type, 500);
    }
}
typingElement.textContent = '';
type();

// ============ SMOOTH SCROLL ============
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// ============ CONTACT FORM (Web3Forms) ============
const form = document.getElementById('form');

if (form) {
    const submitBtn = document.getElementById('submitBtn');
    const statusMessage = document.getElementById('statusMessage');
    let hideTimer = null;

    // ito ang dating kulang: dapat may class na success/error para lumabas ang mensahe
    function showStatus(kind, text) {
        clearTimeout(hideTimer);
        statusMessage.className = 'status-message ' + kind;
        statusMessage.textContent = text;
        statusMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        if (kind === 'success') {
            hideTimer = setTimeout(() => {
                statusMessage.className = 'status-message';
                statusMessage.textContent = '';
            }, 10000);
        }
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        formData.append('access_key', '175b318e-0bce-4c20-b9e8-0efeb74c3262');
        formData.append('from_name', 'Portfolio website');

        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        statusMessage.className = 'status-message';
        statusMessage.textContent = '';

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                showStatus('success', '✅ Thank you! Your message has been sent. I will reply to your email soon.');
                form.reset();
            } else {
                showStatus('error', '❌ Could not send: ' + (data.message || 'please try again.'));
                console.error('Web3Forms error:', data);
            }
        } catch (error) {
            console.error('Error:', error);
            showStatus('error', '❌ Something went wrong. Please check your internet and try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ============ DOWNLOAD CV ============
function downloadCV() {
    const link = document.createElement('a');
    link.href = 'machope.pdf';
    link.download = 'machope.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
