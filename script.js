/**
 * Bhuk Foods - Core Logic
 */

// --- Constants & Data ---

const PLANS = [
    {
      id: 'guest',
      type: 'onetime',
      name: 'Guest Meal (One-Time)',
      nameBn: 'গেস্ট মিল (একবার)',
      price: 75,
      features: ['Lunch or Dinner Choice', 'Fine Rice / Roti', 'Seasonal Sabji + Dal', 'Fish / Chicken / Egg'],
      featuresBn: ['দুপুর বা রাতের খাবার', 'সরু চালের ভাত / রুটি', 'সবজি + ডাল', 'মাছ / মাংস / ডিম'],
      bestFor: 'Trial / Guests',
      image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 'student',
      type: 'subscription',
      name: 'Student Saver',
      nameBn: 'স্টুডেন্ট সেভার',
      price: 2800,
      features: ['3 Meals (Bfast+Lunch+Dinner)', 'Rice/Roti', 'Seasonal Sabji', 'Dal', 'Egg (2x week)'],
      featuresBn: ['৩ বেলা খাবার (সকাল+দুপুর+রাত)', 'ভাত/রুটি', 'সবজি', 'ডাল', 'ডিম (সপ্তাহে ২ দিন)'],
      bestFor: 'Students',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 'professional',
      type: 'subscription',
      name: 'Office Ready',
      nameBn: 'অফিস রেডি',
      price: 3500,
      features: ['3 Meals (Bfast+Lunch+Dinner)', 'Rice/Roti', 'Chicken/Fish (Alt days)', 'Special Sabji', 'Salad'],
      featuresBn: ['৩ বেলা খাবার (সকাল+দুপুর+রাত)', 'ভাত/রুটি', 'মাছ/মাংস (একদিন অন্তর)', 'স্পেশাল সবজি', 'স্যালাড'],
      bestFor: 'Professionals',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1000&auto=format&fit=crop'
    },
    {
      id: 'senior',
      type: 'subscription',
      name: 'Senior Lite',
      nameBn: 'সিনিয়র লাইট',
      price: 3000,
      features: ['3 Meals (Bfast+Lunch+Dinner)', 'Soft Rice/Roti', 'Chicken/Fish (Light Stew)', 'Less Oil/Spice'],
      featuresBn: ['৩ বেলা খাবার (সকাল+দুপুর+রাত)', 'নরম ভাত/রুটি', 'মাছ/মাংস (হালকা ঝোল)', 'কম তেল-মসলা'],
      bestFor: 'Seniors',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1000&auto=format&fit=crop'
    }
];

const FAQS = [
    {
        id: '1',
        q: 'Where do you deliver?',
        a: 'We cover Agarpara, Sodepur, and Belgharia (From Station to Traffic More).'
    },
    {
        id: '2',
        q: 'Can I pause my subscription?',
        a: 'Yes! Inform us 24 hours in advance to carry forward your credits.'
    }
];

const MARKET_DATA = [
    { name: 'Chicken', price: 220, unit: 'kg', trend: 'up' },
    { name: 'Katla Fish', price: 350, unit: 'kg', trend: 'stable' },
    { name: 'Miniket Rice', price: 58, unit: 'kg', trend: 'up' },
    { name: 'Seasonal Veg', price: 40, unit: 'kg', trend: 'down' }
];

// --- State ---
let currentLang = 'en';
let filter = 'all';

// --- Initialization ---

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCalculator();
    renderAll();
    setupObservers();
    
    // Mobile Menu Toggle
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        const menu = document.getElementById('mobile-menu');
        menu.classList.toggle('hidden');
    });

    // Language Toggle
    document.getElementById('lang-toggle').addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'bn' : 'en';
        document.getElementById('lang-toggle').textContent = currentLang === 'en' ? 'EN/BN' : 'বাংলা';
        renderAll(); // Re-render content with new lang
    });

    // Active Link Highlighting
    highlightActiveLink();
});

// --- Rendering Functions ---

function renderAll() {
    renderPlans();
    renderMarketWidget();
    renderFAQ();
    renderTestimonialsLoader(); // Start with loader
}

function renderPlans() {
    const grid = document.getElementById('plans-grid');
    const filtersContainer = document.getElementById('plans-filters');
    
    // Render Filters
    const filters = ['all', 'student', 'professional', 'senior'];
    filtersContainer.innerHTML = filters.map(f => `
        <button onclick="setFilter('${f}')" class="px-4 py-2 text-sm font-medium rounded-lg capitalize transition-all ${filter === f ? 'bg-[#FFF8E1] dark:bg-slate-900 text-[#D32F2F] ring-1 ring-[#D32F2F]' : 'text-slate-500 hover:bg-slate-50'}">
            ${f}
        </button>
    `).join('');

    // Filter Logic
    const filteredPlans = PLANS.filter(p => {
        if (p.type === 'onetime') return true; // Always show onetime
        if (filter === 'all') return true;
        return p.id === filter;
    });

    // Render Grid
    grid.innerHTML = filteredPlans.map((plan, idx) => `
        <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden border border-orange-100 dark:border-slate-800 flex flex-col hover:-translate-y-2 transition-transform duration-300 animate-on-scroll" style="animation-delay: ${idx * 100}ms">
            <div class="h-48 overflow-hidden relative">
                <img src="${plan.image}" class="w-full h-full object-cover">
                <div class="absolute top-4 right-4 bg-[#388E3C] text-white text-xs font-bold px-3 py-1 rounded-full uppercase shadow-md">
                    ${plan.bestFor}
                </div>
            </div>
            <div class="p-6 flex-1 flex flex-col">
                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">${currentLang === 'bn' ? plan.nameBn : plan.name}</h3>
                <div class="flex items-baseline mb-6">
                    <span class="text-3xl font-bold text-[#D32F2F]">₹${plan.price}</span>
                    <span class="text-slate-500 text-sm ml-2">${plan.type === 'onetime' ? '/ meal' : '/ month'}</span>
                </div>
                <ul class="space-y-2 mb-6 flex-1">
                    ${(currentLang === 'bn' ? plan.featuresBn : plan.features).map(f => `
                        <li class="flex items-start text-sm text-slate-600 dark:text-slate-300">
                            <span class="text-green-500 mr-2">✓</span> ${f}
                        </li>
                    `).join('')}
                </ul>
                <button class="w-full bg-[#D32F2F] text-white font-bold py-3 rounded-xl hover:bg-[#b71c1c] transition-colors shadow-lg">
                    ${currentLang === 'bn' ? 'অর্ডার করুন' : 'Select Plan'}
                </button>
            </div>
        </div>
    `).join('');
    
    // Trigger animations for new elements
    document.querySelectorAll('.animate-on-scroll:not(.is-visible)').forEach(el => observer.observe(el));
}

function setFilter(f) {
    filter = f;
    renderPlans();
}

function renderMarketWidget() {
    const container = document.getElementById('market-widget-container');
    
    // Simulate Loading State
    container.innerHTML = getCookingLoaderHTML("Fetching Market Rates...");
    
    setTimeout(() => {
        container.innerHTML = `
        <div class="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-orange-200 dark:border-slate-800 p-6 transition-all hover:shadow-md animate-fade-in">
            <div class="flex justify-between items-end mb-4">
                <div>
                    <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                        <span class="text-[#D32F2F]">📊</span> Kolkata Market Watch
                    </h3>
                </div>
                <div class="text-xs text-slate-400">Updated Today</div>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${MARKET_DATA.map(item => `
                    <div class="bg-[#FFF8E1] dark:bg-slate-800 p-3 rounded-lg border border-orange-100 dark:border-slate-700 text-center">
                        <div class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">${item.name}</div>
                        <div class="text-xl font-bold text-slate-800 dark:text-slate-100">₹${item.price}</div>
                        <div class="text-xs text-slate-400 mt-1">/ ${item.unit} ${item.trend === 'up' ? '<span class="text-red-500">▲</span>' : '<span class="text-green-500">▼</span>'}</div>
                    </div>
                `).join('')}
            </div>
        </div>`;
    }, 1500);
}

function renderFAQ() {
    const container = document.getElementById('faq-container');
    container.innerHTML = FAQS.map(faq => `
        <div class="border border-orange-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 overflow-hidden shadow-sm">
            <div class="px-6 py-4 font-semibold text-slate-800 dark:text-slate-100">${faq.q}</div>
            <div class="px-6 pb-4 text-slate-600 dark:text-slate-400 text-sm border-t border-slate-100 dark:border-slate-700 pt-3 bg-slate-50 dark:bg-slate-900/50">
                ${faq.a}
            </div>
        </div>
    `).join('');
}

function renderTestimonialsLoader() {
    const container = document.getElementById('testimonials-container');
    container.innerHTML = `
        <div class="text-center">
            <h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-8">What Families Say</h2>
            ${getCookingLoaderHTML("Simmering Reviews...")}
        </div>
    `;
    
    setTimeout(() => {
        container.innerHTML = `
        <div class="text-center mb-12 animate-fade-in">
            <h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-2">Life After Quitting the Kitchen</h2>
            <p class="text-slate-600 dark:text-slate-300">Join 500+ happy families in Agarpara</p>
        </div>
        <div class="flex gap-6 overflow-x-auto pb-8 hide-scrollbar snap-x">
             <div class="min-w-[300px] bg-white dark:bg-slate-900 p-6 rounded-2xl border border-orange-50 dark:border-slate-800 shadow-sm snap-center">
                <p class="italic text-slate-600 dark:text-slate-300 mb-4">"Finally found a service that doesn't taste like hotel food. It's genuinely home-style."</p>
                <div class="font-bold text-slate-900 dark:text-white">- Sayan D.</div>
             </div>
             <div class="min-w-[300px] bg-white dark:bg-slate-900 p-6 rounded-2xl border border-orange-50 dark:border-slate-800 shadow-sm snap-center">
                <p class="italic text-slate-600 dark:text-slate-300 mb-4">"Cheaper than keeping a maid and buying groceries. Zero headache."</p>
                <div class="font-bold text-slate-900 dark:text-white">- Debanjan B.</div>
             </div>
             <div class="min-w-[300px] bg-white dark:bg-slate-900 p-6 rounded-2xl border border-orange-50 dark:border-slate-800 shadow-sm snap-center">
                <p class="italic text-slate-600 dark:text-slate-300 mb-4">"The Senior Lite plan is perfect for my parents. Low oil, very healthy."</p>
                <div class="font-bold text-slate-900 dark:text-white">- Anjali M.</div>
             </div>
        </div>`;
    }, 2000);
}

// --- Utility: Cooking Loader SVG ---
function getCookingLoaderHTML(text) {
    return `
    <div class="flex flex-col items-center justify-center py-12 w-full animate-fade-in">
      <div class="relative w-24 h-24">
        <div class="absolute -top-8 left-1/2 -translate-x-1/2 flex justify-center gap-2">
          <div class="w-1.5 h-6 bg-gray-300 rounded-full opacity-0 steam-particle" style="animation-delay: 0s"></div>
          <div class="w-1.5 h-6 bg-gray-300 rounded-full opacity-0 steam-particle" style="animation-delay: 0.3s"></div>
          <div class="w-1.5 h-6 bg-gray-300 rounded-full opacity-0 steam-particle" style="animation-delay: 0.6s"></div>
        </div>
        <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-xl">
          <path d="M20 45 H80 V75 C80 88 70 95 50 95 C30 95 20 88 20 75 Z" fill="#D32F2F" />
          <rect x="15" y="40" width="70" height="10" rx="3" fill="#B71C1C" />
          <path d="M42 40 V32 A8 8 0 0 1 58 32 V40" stroke="#B71C1C" strokeWidth="6" fill="none" />
        </svg>
      </div>
      <p class="mt-6 text-sm font-bold text-slate-500 animate-pulse uppercase tracking-wider">${text}</p>
    </div>`;
}

// --- Calculator Logic ---

function initCalculator() {
    const inputs = ['in-household', 'in-eating', 'in-maid'];
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', calculate);
    });
    calculate(); // Initial run
}

function calculate() {
    const household = parseInt(document.getElementById('in-household').value);
    const eatingOut = parseInt(document.getElementById('in-eating').value);
    const maidSalary = parseInt(document.getElementById('in-maid').value);

    // Update labels
    document.getElementById('val-household').innerText = `${household} People`;
    document.getElementById('val-eating').innerText = `₹${eatingOut}`;
    document.getElementById('val-maid').innerText = `₹${maidSalary}`;

    // Logic
    const GROCERY_PER_PERSON = 2500;
    const BHUK_PER_PERSON = 3500;
    const LPG = 850;
    const TIME_VALUE = 5600; // Approx value of 14hrs * 4 weeks * 100

    const currentCost = (GROCERY_PER_PERSON * household) + (eatingOut * 4) + maidSalary + LPG + TIME_VALUE;
    const bhukCost = BHUK_PER_PERSON * household;
    const savings = currentCost - bhukCost;

    const savingsEl = document.getElementById('res-savings');
    savingsEl.innerText = `${savings > 0 ? '+' : ''}₹${savings.toLocaleString()}`;
    savingsEl.className = `text-4xl md:text-5xl font-bold mb-2 ${savings > 0 ? 'text-[#388E3C]' : 'text-red-400'}`;
    
    document.getElementById('res-current').innerText = `₹${currentCost.toLocaleString()}`;
    document.getElementById('res-bhuk').innerText = `₹${bhukCost.toLocaleString()}`;
}

// --- Theme & Observers ---

function initTheme() {
    const btn = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    // Check saved
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
        btn.innerText = '☀️';
    }

    btn.addEventListener('click', () => {
        html.classList.toggle('dark');
        const isDark = html.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        btn.innerText = isDark ? '☀️' : '🌙';
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, { threshold: 0.1 });

function setupObservers() {
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

function highlightActiveLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-green-600', 'font-bold'); // Reset
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('text-green-600', 'font-bold'); // Green Glow Active
            }
        });
    });
}
window.setFilter = setFilter; // Expose to global scope for HTML onclick
