// attach captcha validation to contact form
const initCaptcha = () => {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', function(e) {
        const hCaptcha = form.querySelector('textarea[name=h-captcha-response]').value;
        if (!hCaptcha) {
            e.preventDefault();
            alert("Please fill out the captcha!")
            return;
        }
    });
}

const closeMenu = () => {
    state.menu.classList.remove('opacity-100');
    state.menu.classList.add('opacity-0', 'pointer-events-none', 'hidden');
    setTimeout(() => state.menu.classList.add('hidden', 300));
    state.menuIsOpen = false;
}

const openMenu = () => {
    state.menu.classList.remove('opacity-0', 'pointer-events-none', 'hidden');
    state.menu.classList.add('opacity-100');
    state.menuIsOpen = true;
    state.y0 = scrollY;
}

const initMenu = () => {
    state.menuBtn = document.getElementById('menuBtn');
    state.menu = document.getElementById('menuOverlay');
    // the dark gradient behind the nav row, shown once the page is scrolled
    state.navBg = document.getElementById('navBg');
    // the nav logo, which appears once the big logo in the hero (#heroLogo) has scrolled up past it
    state.navLogo = document.getElementById('navLogo');
    state.heroLogo = document.getElementById('heroLogo');
    menuBtn.addEventListener('click', () => {
        if (state.menuIsOpen)
            closeMenu();
        else
        openMenu();
});
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !state.menu.contains(e.target))
            closeMenu();
    });
    updateMenuButtonFromScroll();
}

// update release dates etc. on release elements
const updateReleases = () => {
    document.querySelectorAll('.coming-soon[data-release-date]').forEach(e => {
        // console.log
        if (Date.now() >= new Date(e.dataset.releaseDate).getTime()) {
            e.remove();
        }
    });
}

// DOM finished loading
window.addEventListener('DOMContentLoaded', (e) => {
    updateReleases();
    initCaptcha();
    initMenu();
    window.onscroll = scrollHandler;
    window.addEventListener('resize', updateMenuButtonFromScroll);
});

const updateMenuButtonFromScroll= () => {
    // the menu button always stays, and the dark gradient behind it shows as soon as the page is
    // scrolled. the nav logo only shows once the big logo in the hero has scrolled up past the nav row
    const scrolled = scrollY > 2;
    state.navBg.classList.toggle('opacity-0', !scrolled);
    state.navBg.classList.toggle('opacity-100', scrolled);
    const showLogo = !state.heroLogo
        || state.heroLogo.getBoundingClientRect().bottom < state.menuBtn.getBoundingClientRect().bottom;
    state.navLogo.classList.toggle('opacity-0', !showLogo);
    state.navLogo.classList.toggle('pointer-events-none', !showLogo);
    state.navLogo.classList.toggle('opacity-100', showLogo);
    state.navLogo.tabIndex = showLogo ? 0 : -1;
}


// page state
let state = {
    y0: 0,
    menu: null,
    menuIsOpen: false,
    main: null,
    menuBtn: null,
    navBg: null,
    navLogo: null,
    heroLogo: null,
};

const scrollHandler = () => {
    // close the menu for the user if they have scrolled a bit
    if (state.menuIsOpen) {
        const dY = Math.abs(scrollY - state.y0);
        if (dY > 10) 
            closeMenu();
    }   
    updateMenuButtonFromScroll();
}
