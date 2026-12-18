// Multi-page Navigation
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const navMenu = document.getElementById('navMenu');
const mobileToggle = document.getElementById('mobileToggle');

function switchPage(pageId) {
    pages.forEach(page => page.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));

    const targetPage = document.getElementById(pageId);
    const targetLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);

    if (targetPage) targetPage.classList.add('active');
    if (targetLink) targetLink.classList.add('active');

    navMenu.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        switchPage(link.getAttribute('data-page'));
    });
});

// Internal CTA Buttons & Index Strip Navigation
document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => {
        switchPage(el.getAttribute('data-goto'));
    });
});

// Mobile Menu Toggle
mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

// Interactive Personal Shield (Values, Traits, Passions, Vision)
const shieldContent = {
    values: {
        label: "QUADRANT I · CORE VALUES",
        title: "My Values",
        desc: "Communication loses its power without trust. My academic and professional ethics are anchored in intellectual honesty, fact-based verification, and respectful dialogue across diverse viewpoints.",
        items: [
            "Intellectual honesty and information verification",
            "Empathy and constructive conflict resolution",
            "Accountability in collaborative environments"
        ]
    },
    traits: {
        label: "QUADRANT II · PERSONAL TRAITS",
        title: "My Traits",
        desc: "In academic projects and team settings, I rely on composed judgment and structured problem solving—breaking down unfamiliar tools and complex assignments into clear, achievable steps.",
        items: [
            "Composed decision-making under tight deadlines",
            "Methodical approach to data and digital tools",
            "Candid self-reflection and continuous improvement"
        ]
    },
    passions: {
        label: "QUADRANT III · PASSIONS",
        title: "My Passions",
        desc: "I draw creative perspective from visual storytelling, contemporary fashion culture, urban photography, and the expressive depth of live theater—translating observation into strategic ideas.",
        items: [
            "Visual storytelling and editorial design aesthetics",
            "Fashion communication and cultural identity",
            "Everyday observation through photography and theater"
        ]
    },
    vision: {
        label: "QUADRANT IV · VISION",
        title: "My Vision",
        desc: "To build a career as a PR specialist within a major international organization—connecting creative vision, digital strategy, and cross-cultural understanding shaped by programs like Erasmus Virtual Voyage.",
        items: [
            "Expanding intercultural communication competence",
            "Leading digital PR and brand narrative campaigns",
            "Advancing into senior strategic roles within five years"
        ]
    }
};

const quadrants = document.querySelectorAll('.shield-quadrant');
const quadLabel = document.getElementById('quadLabel');
const quadTitle = document.getElementById('quadTitle');
const quadDesc = document.getElementById('quadDesc');
const quadList = document.getElementById('quadList');

quadrants.forEach(quad => {
    quad.addEventListener('click', () => {
        quadrants.forEach(q => q.classList.remove('active'));
        quad.classList.add('active');

        const data = shieldContent[quad.getAttribute('data-quad')];
        quadLabel.textContent = data.label;
        quadTitle.textContent = data.title;
        quadDesc.textContent = data.desc;
        quadList.innerHTML = data.items.map(item => `<li>${item}</li>`).join('');
    });
});

// Adjectives Filter on "How Others See Me" Page
const filterBtns = document.querySelectorAll('.filter-btn');
const adjCards = document.querySelectorAll('.adj-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        adjCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
