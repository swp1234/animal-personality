/**
 * Animal Personality - Wilderness Survival Journey
 * Immersive biome-based survival scenarios that reveal your spirit animal
 */

// =========== GAME DATA ===========
const BIOMES = {
    forest: { emoji: '🌲', color: '#2d6a4f' },
    ocean: { emoji: '🌊', color: '#0077b6' },
    mountain: { emoji: '🏔️', color: '#6c757d' },
    desert: { emoji: '🏜️', color: '#c17817' }
};

// 12 existing animals mapped to 4 biomes (3 per biome)
// Character art, one file per animal. The canvas cards draw the same files as the page.
const animalArt = (key) => '/portal/img/domains/persona/animals/' + key + '.svg';
const animalImg = (key) => `<img src="${animalArt(key)}" alt="" width="240" height="240" decoding="async">`;
const artCache = {};
function loadArt(keys) {
    return Promise.all(keys.map((key) => {
        artCache[key] = artCache[key] || new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = animalArt(key);
        });
        return artCache[key];
    }));
}
const ANIMALS = {
    wolf:      { emoji: '🐺', biome: 'forest',   traits: ['loyalty', 'instinct', 'independence', 'mystery'],   pack: ['bear', 'fox'],      rival: 'cat' },
    bear:      { emoji: '🐻', biome: 'forest',   traits: ['strength', 'protection', 'patience', 'warmth'],     pack: ['wolf', 'owl'],      rival: 'butterfly' },
    fox:       { emoji: '🦊', biome: 'forest',   traits: ['cleverness', 'adaptability', 'charm', 'creativity'],pack: ['eagle', 'butterfly'],rival: 'bear' },
    dolphin:   { emoji: '🐬', biome: 'ocean',    traits: ['empathy', 'social', 'harmony', 'playfulness'],      pack: ['rabbit', 'unicorn'],rival: 'lion' },
    cat:       { emoji: '🐱', biome: 'ocean',    traits: ['independence', 'elegance', 'intuition', 'mystery'], pack: ['owl', 'wolf'],      rival: 'dolphin' },
    owl:       { emoji: '🦉', biome: 'ocean',    traits: ['wisdom', 'insight', 'analysis', 'patience'],        pack: ['cat', 'eagle'],     rival: 'fox' },
    eagle:     { emoji: '🦅', biome: 'mountain', traits: ['vision', 'strategy', 'speed', 'objectivity'],       pack: ['lion', 'fox'],      rival: 'rabbit' },
    lion:      { emoji: '🦁', biome: 'mountain', traits: ['leadership', 'courage', 'charisma', 'determination'],pack: ['eagle', 'dragon'],  rival: 'owl' },
    dragon:    { emoji: '🐉', biome: 'mountain', traits: ['power', 'ambition', 'influence', 'mystery'],        pack: ['lion', 'unicorn'],  rival: 'rabbit' },
    rabbit:    { emoji: '🐰', biome: 'desert',   traits: ['sensitivity', 'speed', 'gentleness', 'intuition'], pack: ['dolphin', 'butterfly'],rival: 'dragon' },
    butterfly: { emoji: '🦋', biome: 'desert',   traits: ['transformation', 'creativity', 'freedom', 'beauty'],pack: ['rabbit', 'unicorn'],rival: 'bear' },
    unicorn:   { emoji: '🦄', biome: 'desert',   traits: ['idealism', 'uniqueness', 'purity', 'imagination'], pack: ['butterfly', 'dolphin'],rival: 'eagle' }
};

// Scenario scene icons per biome
const SCENARIO_ICONS = {
    forest:   ['🌙', '🐾', '💧', '👁️', '⛈️', '🍎'],
    ocean:    ['🌊', '🐟', '🏝️', '🌀', '🌙', '👀'],
    mountain: ['🔀', '❄️', '🦅', '⛰️', '🌫️', '🏔️'],
    desert:   ['☀️', '💧', '🌪️', '🐾', '✨', '🌵']
};

// Binary scoring: each choice maps to animal traits
// choiceA and choiceB each have scoring weights for the 3 animals of the chosen biome
const SCENARIOS = {
    forest: [
        { icon: 0, choiceA: { wolf: 0, bear: 2, fox: 1 }, choiceB: { wolf: 2, bear: 0, fox: 1 } },
        { icon: 1, choiceA: { wolf: 2, bear: 2, fox: 0 }, choiceB: { wolf: 0, bear: 0, fox: 2 } },
        { icon: 2, choiceA: { wolf: 1, bear: 0, fox: 2 }, choiceB: { wolf: 0, bear: 2, fox: 1 } },
        { icon: 3, choiceA: { wolf: 0, bear: 1, fox: 0 }, choiceB: { wolf: 2, bear: 0, fox: 2 } },
        { icon: 4, choiceA: { wolf: 0, bear: 2, fox: 1 }, choiceB: { wolf: 1, bear: 0, fox: 2 } },
        { icon: 5, choiceA: { wolf: 1, bear: 0, fox: 2 }, choiceB: { wolf: 0, bear: 2, fox: 0 } }
    ],
    ocean: [
        { icon: 0, choiceA: { dolphin: 2, cat: 1, owl: 0 }, choiceB: { dolphin: 0, cat: 2, owl: 1 } },
        { icon: 1, choiceA: { dolphin: 2, cat: 0, owl: 1 }, choiceB: { dolphin: 0, cat: 1, owl: 2 } },
        { icon: 2, choiceA: { dolphin: 2, cat: 1, owl: 0 }, choiceB: { dolphin: 0, cat: 2, owl: 1 } },
        { icon: 3, choiceA: { dolphin: 1, cat: 0, owl: 0 }, choiceB: { dolphin: 0, cat: 2, owl: 2 } },
        { icon: 4, choiceA: { dolphin: 2, cat: 1, owl: 0 }, choiceB: { dolphin: 0, cat: 0, owl: 2 } },
        { icon: 5, choiceA: { dolphin: 2, cat: 0, owl: 1 }, choiceB: { dolphin: 0, cat: 2, owl: 0 } }
    ],
    mountain: [
        { icon: 0, choiceA: { eagle: 0, lion: 1, dragon: 2 }, choiceB: { eagle: 2, lion: 1, dragon: 0 } },
        { icon: 1, choiceA: { eagle: 0, lion: 2, dragon: 1 }, choiceB: { eagle: 2, lion: 0, dragon: 0 } },
        { icon: 2, choiceA: { eagle: 2, lion: 1, dragon: 0 }, choiceB: { eagle: 0, lion: 2, dragon: 1 } },
        { icon: 3, choiceA: { eagle: 1, lion: 0, dragon: 2 }, choiceB: { eagle: 0, lion: 2, dragon: 1 } },
        { icon: 4, choiceA: { eagle: 0, lion: 1, dragon: 2 }, choiceB: { eagle: 2, lion: 1, dragon: 0 } },
        { icon: 5, choiceA: { eagle: 0, lion: 0, dragon: 1 }, choiceB: { eagle: 1, lion: 2, dragon: 0 } }
    ],
    desert: [
        { icon: 0, choiceA: { rabbit: 0, butterfly: 1, unicorn: 2 }, choiceB: { rabbit: 2, butterfly: 0, unicorn: 1 } },
        { icon: 1, choiceA: { rabbit: 0, butterfly: 2, unicorn: 1 }, choiceB: { rabbit: 2, butterfly: 0, unicorn: 1 } },
        { icon: 2, choiceA: { rabbit: 2, butterfly: 0, unicorn: 1 }, choiceB: { rabbit: 0, butterfly: 1, unicorn: 2 } },
        { icon: 3, choiceA: { rabbit: 0, butterfly: 2, unicorn: 1 }, choiceB: { rabbit: 1, butterfly: 0, unicorn: 2 } },
        { icon: 4, choiceA: { rabbit: 1, butterfly: 0, unicorn: 2 }, choiceB: { rabbit: 2, butterfly: 1, unicorn: 0 } },
        { icon: 5, choiceA: { rabbit: 0, butterfly: 2, unicorn: 0 }, choiceB: { rabbit: 2, butterfly: 0, unicorn: 1 } }
    ]
};

// Choices that move first (the other choice stops, waits or looks), per scene. Used for the pace reading.
const MOVES_FIRST = { forest: ['b', 'a', 'a', 'b', 'b', 'a'], ocean: ['a', 'a', 'a', 'b', 'b', 'a'], mountain: ['a', 'a', 'ab', 'b', 'a', 'b'], desert: ['b', 'a', 'b', 'ab', 'a', 'a'] };

// i18n keys for animal data (names, descriptions, etc.)
// These map to locale JSON keys like "animals.wolf.name", "animals.wolf.description", etc.


// =========== APP CLASS ===========
class WildernessSurvivalApp {
    constructor() {
        this.selectedBiome = null;
        this.currentScenario = 0;
        this.scores = {};
        this.choices = [];
        this.result = null;
        this.resultInlineAdLoaded = false;
        this.resultShareUrl = '';
        this.introCtaViewed = false;
        this.recommendationPriority = {
            wolf: ['stress-check', 'hsp-test', 'future-self', 'attachment-style', 'iq-test', 'soul-age', 'kpop-position'],
            bear: ['stress-check', 'hsp-test', 'attachment-style', 'future-self', 'soul-age', 'iq-test', 'kpop-position'],
            fox: ['future-self', 'iq-test', 'kpop-position', 'stress-check', 'attachment-style', 'hsp-test', 'soul-age'],
            dolphin: ['attachment-style', 'hsp-test', 'kpop-position', 'future-self', 'stress-check', 'soul-age', 'iq-test'],
            cat: ['hsp-test', 'attachment-style', 'future-self', 'stress-check', 'soul-age', 'iq-test', 'kpop-position'],
            owl: ['iq-test', 'hsp-test', 'future-self', 'stress-check', 'soul-age', 'attachment-style', 'kpop-position'],
            eagle: ['future-self', 'iq-test', 'stress-check', 'attachment-style', 'kpop-position', 'soul-age', 'hsp-test'],
            lion: ['future-self', 'kpop-position', 'attachment-style', 'stress-check', 'iq-test', 'soul-age', 'hsp-test'],
            dragon: ['future-self', 'iq-test', 'stress-check', 'attachment-style', 'soul-age', 'kpop-position', 'hsp-test'],
            rabbit: ['hsp-test', 'attachment-style', 'stress-check', 'future-self', 'soul-age', 'kpop-position', 'iq-test'],
            butterfly: ['future-self', 'kpop-position', 'attachment-style', 'hsp-test', 'soul-age', 'stress-check', 'iq-test'],
            unicorn: ['future-self', 'soul-age', 'attachment-style', 'hsp-test', 'kpop-position', 'stress-check', 'iq-test']
        };
        this.init();
    }

    async init() {
        try {
            try {
                await i18n.loadTranslations(i18n.getCurrentLanguage());
                i18n.updateUI();
            } catch (e) {
                console.warn('i18n init failed:', e);
            }

            this.cacheElements();
            this.attachEventListeners();
            this.loadRecommendations();
            this.setupTheme();
            this.renderBiomeCards();
            this.showFriendInvite();
            this.startResultCarousel();
            this.trackIntroView();
            this.trackIntroCtaView();
            if (new URLSearchParams(window.location.search).get('start') === '1') this.startJourney();
        } catch (e) {
            console.error('App init error:', e);
        } finally {
            const loader = document.getElementById('appLoader');
            if (loader) {
                loader.classList.add('hidden');
                setTimeout(() => loader.remove(), 300);
            }
            this.engagementTracked = false;
            this.trackFirstInteraction();
        }
    }

    trackFirstInteraction() {
        const handler = () => {
            this.trackEngagement('first_interaction');
            document.removeEventListener('click', handler);
            document.removeEventListener('keydown', handler);
        };
        document.addEventListener('click', handler, { once: true });
        document.addEventListener('keydown', handler, { once: true });
    }

    trackEngagement(label) {
        if (this.engagementTracked) return;
        this.engagementTracked = true;
        if (typeof gtag === 'function') {
            gtag('event', 'engagement', {
                event_category: 'animal_personality',
                event_label: label
            });
        }
    }

    trackEvent(name, params = {}) {
        if (typeof gtag !== 'function') return;
        // Answers and results stay in the browser, as the page promises. The share address names the animal too.
        const { choice, biome, result_key, result_type, utm_content, share_url, ...safe } = params;
        gtag('event', name, safe);
    }

    trackIntroView() {
        this.trackEvent('animal_intro_view', {
            app_name: 'animal-personality',
            surface: 'home',
            lang: this.getCurrentLang()
        });
    }

    trackIntroCtaView() {
        if (!this.startBtn || this.introCtaViewed) return;

        const sendView = () => {
            if (this.introCtaViewed) return;
            this.introCtaViewed = true;
            this.trackEvent('animal_intro_cta_view', {
                app_name: 'animal-personality',
                surface: 'home_start',
                lang: this.getCurrentLang()
            });
        };

        if (!('IntersectionObserver' in window)) {
            sendView();
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            if (entries.some(entry => entry.isIntersecting)) {
                sendView();
                observer.disconnect();
            }
        }, { threshold: 0.6 });

        observer.observe(this.startBtn);
    }

    getCurrentLang() {
        return i18n?.getCurrentLanguage?.() || document.documentElement.lang || 'ko';
    }

    getShareUrl() {
        const lang = this.getCurrentLang();
        const resultKey = this.result?.key || 'unknown';
        const baseHref = typeof i18n?.getSeoHref === 'function'
            ? i18n.getSeoHref(lang)
            : (lang ? `https://dopabrain.com/animal-personality/?lang=${lang}` : 'https://dopabrain.com/animal-personality/');

        try {
            const url = new URL(baseHref);
            url.searchParams.set('utm_source', 'share');
            url.searchParams.set('utm_medium', 'animal_result');
            url.searchParams.set('utm_campaign', 'animal_mx');
            if (resultKey !== 'unknown') url.searchParams.set('animal_result', resultKey);
            return url.toString();
        } catch (error) {
            console.warn('Share URL build failed:', error.message);
        }

        if (typeof i18n?.getSeoHref === 'function') {
            return i18n.getSeoHref(lang);
        }

        return lang ? `https://dopabrain.com/animal-personality/?lang=${lang}` : 'https://dopabrain.com/animal-personality/';
    }

    getShareEventParams(method, extra = {}) {
        const resultKey = this.result?.key || 'unknown';

        return {
            app_name: 'animal-personality',
            content_type: 'test_result',
            surface: 'result_actions',
            method,
            result_key: resultKey,
            biome: this.selectedBiome || this.result?.data?.biome || '',
            lang: this.getCurrentLang(),
            utm_source: 'share',
            utm_medium: 'animal_result',
            utm_campaign: 'animal_mx',
            utm_content: resultKey,
            ...extra
        };
    }

    showTemporaryButtonText(button, textKey, duration = 2000) {
        if (!button) return;
        const originalText = button.textContent;
        button.textContent = i18n.t(textKey);
        setTimeout(() => { button.textContent = originalText; }, duration);
    }

    copyShareUrl(shareUrl, method = 'clipboard', button = this.shareUrlBtn) {
        const params = this.getShareEventParams(method, { share_url: shareUrl });
        const onSuccess = () => {
            this.trackEvent('animal_copy_link', params);
            this.showTemporaryButtonText(button, 'share.copied');
        };

        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(shareUrl)
                .then(onSuccess)
                .catch((error) => {
                    this.trackEvent('animal_copy_link_error', {
                        ...params,
                        error_name: error?.name || 'clipboard_error'
                    });
                });
            return;
        }

        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand('copy');
            onSuccess();
        } catch (error) {
            this.trackEvent('animal_copy_link_error', {
                ...params,
                error_name: error?.name || 'exec_copy_error'
            });
        } finally {
            textarea.remove();
        }
    }

    prioritizeRelatedCards() {
        if (!this.relatedGrid || !this.relatedCards?.length || !this.result) return;

        const priority = this.recommendationPriority[this.result.key] || [];
        const rankMap = new Map(priority.map((key, index) => [key, index]));
        const orderedCards = [...this.relatedCards].sort((a, b) => {
            const aRank = rankMap.get(a.dataset.relatedKey) ?? Number.MAX_SAFE_INTEGER;
            const bRank = rankMap.get(b.dataset.relatedKey) ?? Number.MAX_SAFE_INTEGER;
            return aRank - bRank;
        });

        const currentLang = this.getCurrentLang();
        orderedCards.forEach((card, index) => {
            card.dataset.relatedRank = String(index + 1);
            card.classList.toggle('is-featured', index === 0);
            const baseHref = (card.getAttribute('data-base-href') || card.getAttribute('href') || '').split('?')[0];
            if (baseHref && !baseHref.startsWith('http')) {
                card.setAttribute('data-base-href', baseHref);
                card.setAttribute('href', `${baseHref}?lang=${encodeURIComponent(currentLang)}&source=animal_personality_result`);
            }
            this.relatedGrid.appendChild(card);
        });
    }

    updatePrimaryRecommendation() {
        if (!this.primaryRelatedCta || !this.relatedGrid) return;

        const featuredCard = this.relatedGrid.querySelector('.related-card.is-featured') || this.relatedGrid.querySelector('.related-card');
        if (!featuredCard) return;

        const emojiEl = featuredCard.querySelector('.related-emoji');
        const titleEl = featuredCard.querySelector('.related-name');

        this.primaryRelatedCta.href = featuredCard.href;
        this.primaryRelatedCta.dataset.relatedKey = featuredCard.dataset.relatedKey || '';
        this.primaryRelatedCta.dataset.relatedRank = featuredCard.dataset.relatedRank || '1';

        if (emojiEl && this.primaryRelatedEmoji) this.primaryRelatedEmoji.textContent = emojiEl.textContent;
        if (titleEl && this.primaryRelatedTitle) this.primaryRelatedTitle.textContent = titleEl.textContent;
        this.relatedCards.forEach((card) => { card.hidden = card === featuredCard; });
        if (this.primaryRelatedDesc) {
            this.primaryRelatedDesc.textContent = i18n.t('result.nextStepDesc');
        }
        if (this.primaryRelatedCtaText) {
            this.primaryRelatedCtaText.textContent = i18n.t('result.nextStepCta');
        }
    }

    ensureResultAdLoaded() {
        // Auto Ads owns placement and paid-impression measurement.
    }

    setupTheme() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            const savedTheme = localStorage.getItem('theme') || 'dark';
            document.documentElement.setAttribute('data-theme', savedTheme);
            themeToggle.textContent = savedTheme === 'light' ? '🌙' : '☀️';
            themeToggle.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme');
                const next = current === 'light' ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', next);
                localStorage.setItem('theme', next);
                themeToggle.textContent = next === 'light' ? '🌙' : '☀️';
            });
        }
    }

    cacheElements() {
        this.homeScreen = document.getElementById('homeScreen');
        this.biomeScreen = document.getElementById('biomeScreen');
        this.scenarioScreen = document.getElementById('scenarioScreen');
        this.resultScreen = document.getElementById('resultScreen');
        this.startBtn = document.getElementById('startBtn');
        this.retakeBtn = document.getElementById('retakeBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.shareKakaoBtn = document.getElementById('shareKakaoBtn');
        this.shareTwitterBtn = document.getElementById('shareTwitterBtn');
        this.shareUrlBtn = document.getElementById('shareUrlBtn');
        this.sendFriendBtn = document.getElementById('sendFriendBtn');
        this.langToggle = document.getElementById('lang-toggle');
        this.langMenu = document.getElementById('lang-menu');
        this.langOptions = document.querySelectorAll('.lang-option');
        this.biomeGrid = document.getElementById('biomeGrid');
        this.scenarioBg = document.getElementById('scenarioBg');
        this.scenarioProgressFill = document.getElementById('scenarioProgressFill');
        this.scenarioStep = document.getElementById('scenarioStep');
        this.scenarioScene = document.getElementById('scenarioScene');
        this.scenarioIcon = document.getElementById('scenarioIcon');
        this.scenarioText = document.getElementById('scenarioText');
        this.scenarioChoices = document.getElementById('scenarioChoices');
        this.resultCanvas = document.getElementById('resultCanvas');
        this.recGrid = document.getElementById('recGrid');
        this.relatedGrid = document.getElementById('related-grid');
        this.relatedCards = Array.from(document.querySelectorAll('.related-card'));
        this.primaryRelatedEmoji = document.getElementById('primary-related-emoji');
        this.primaryRelatedTitle = document.getElementById('primary-related-title');
        this.primaryRelatedDesc = document.getElementById('primary-related-desc');
        this.primaryRelatedCta = document.getElementById('primary-related-cta');
        this.primaryRelatedCtaText = document.getElementById('primary-related-cta-text');
        this.relatedJumpBtn = document.getElementById('related-jump-btn');
    }

    attachEventListeners() {
        this.startBtn.addEventListener('click', () => this.startJourney());
        this.retakeBtn.addEventListener('click', () => this.resetJourney());
        this.downloadBtn.addEventListener('click', () => this.downloadResultImage());
        this.shareKakaoBtn.addEventListener('click', () => this.shareKakao());
        this.shareTwitterBtn.addEventListener('click', () => this.shareTwitter());
        this.shareUrlBtn.addEventListener('click', () => this.shareUrl());
        this.sendFriendBtn.addEventListener('click', () => this.sendToFriend());
        // Without the Kakao SDK this button only copies the link; the send button covers that.
        this.shareKakaoBtn.hidden = !window.Kakao;
        this.primaryRelatedCta?.addEventListener('click', () => {
            this.trackEvent('animal_primary_cta_click', {
                app_name: 'animal-personality',
                result_key: this.result?.key || '',
                related_key: this.primaryRelatedCta.dataset.relatedKey || '',
                related_rank: Number(this.primaryRelatedCta.dataset.relatedRank || 1)
            });
            this.trackEvent('content_cta_click', {
                link_id: 'animal_personality_primary_' + (this.primaryRelatedCta.dataset.relatedKey || 'companion'),
                link_text: (this.primaryRelatedCtaText?.textContent || this.primaryRelatedCta.textContent || '').trim().slice(0, 40),
                target_url: this.primaryRelatedCta.href || '',
                source_page: 'animal_personality_result'
            });
        });
        this.relatedJumpBtn?.addEventListener('click', () => {
            this.relatedGrid?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            this.trackEvent('animal_related_jump_click', {
                app_name: 'animal-personality',
                result_key: this.result?.key || ''
            });
        });
        this.relatedCards.forEach((card) => {
            card.addEventListener('click', () => {
                this.trackEvent('animal_related_click', {
                    app_name: 'animal-personality',
                    result_key: this.result?.key || '',
                    related_key: card.dataset.relatedKey || '',
                    related_rank: Number(card.dataset.relatedRank || 0)
                });
                this.trackEvent('content_cta_click', {
                    link_id: 'animal_personality_related_' + (card.dataset.relatedKey || 'companion'),
                    link_text: (card.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40),
                    target_url: card.href || '',
                    source_page: 'animal_personality_result'
                });
            });
        });
        this.langToggle.addEventListener('click', () => this.toggleLanguageMenu());
        this.langOptions.forEach(option => {
            option.addEventListener('click', (e) => this.changeLanguage(e.target.dataset.lang));
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.language-selector')) {
                this.langMenu.classList.add('hidden');
            }
        });
    }

    // =========== PHASE 0: START ===========
    startJourney() {
        this.trackEvent('animal_intro_start_click', {
            app_name: 'animal-personality',
            surface: 'home_start',
            lang: this.getCurrentLang()
        });
        this.trackEvent('quiz_start', { app_name: 'animal-personality', content_type: 'wilderness_survival' });
        this.trackEvent('test_start', { app_name: 'animal-personality', content_type: 'wilderness_survival' });
        this.trackEngagement('test_start');
        this.switchScreen(this.homeScreen, this.biomeScreen);
    }

    // =========== PHASE 1: BIOME SELECTION ===========
    renderBiomeCards() {
        this.biomeGrid.innerHTML = '';
        const biomeKeys = Object.keys(BIOMES);
        biomeKeys.forEach(key => {
            const card = document.createElement('button');
            card.className = 'biome-card';
            card.setAttribute('data-biome', key);
            card.innerHTML = `
                <div class="biome-emoji">${BIOMES[key].emoji}</div>
                <div class="biome-name" data-i18n="biome.${key}">${i18n.t('biome.' + key)}</div>
                <div class="biome-desc" data-i18n="biome.${key}_desc">${i18n.t('biome.' + key + '_desc')}</div>
            `;
            card.addEventListener('click', () => this.selectBiome(key));
            this.biomeGrid.appendChild(card);
        });
    }

    selectBiome(biome) {
        this.selectedBiome = biome;
        this.currentScenario = 0;
        this.scores = {};
        this.choices = [];

        // Initialize scores for the 3 animals of this biome
        const biomeAnimals = Object.keys(ANIMALS).filter(a => ANIMALS[a].biome === biome);
        biomeAnimals.forEach(a => { this.scores[a] = 0; });

        this.trackEvent('animal_biome_select', { app_name: 'animal-personality', biome });
        this.trackEvent('biome_selected', { app_name: 'animal-personality', biome });

        // Set biome background
        this.scenarioBg.className = 'scenario-bg ' + biome;

        this.switchScreen(this.biomeScreen, this.scenarioScreen);
        this.displayScenario();
    }

    // =========== PHASE 2: SURVIVAL SCENARIOS ===========
    displayScenario() {
        const scenarios = SCENARIOS[this.selectedBiome];
        const scenario = scenarios[this.currentScenario];
        const icons = SCENARIO_ICONS[this.selectedBiome];

        // Update progress
        const progress = ((this.currentScenario + 1) / scenarios.length) * 100;
        this.scenarioProgressFill.style.width = progress + '%';
        this.scenarioStep.textContent = `${this.currentScenario + 1} / ${scenarios.length}`;

        // Scene icon
        this.scenarioIcon.textContent = icons[scenario.icon];

        // Scene text from i18n
        const scenarioKey = `scenarios.${this.selectedBiome}.${this.currentScenario}`;
        this.scenarioText.textContent = i18n.t(scenarioKey + '.text');

        // Render two binary choices
        this.scenarioChoices.innerHTML = '';

        const choiceABtn = document.createElement('button');
        choiceABtn.className = 'scenario-choice';
        choiceABtn.textContent = i18n.t(scenarioKey + '.a');
        choiceABtn.addEventListener('click', () => this.makeChoice('A', scenario));

        const choiceBBtn = document.createElement('button');
        choiceBBtn.className = 'scenario-choice';
        choiceBBtn.textContent = i18n.t(scenarioKey + '.b');
        choiceBBtn.addEventListener('click', () => this.makeChoice('B', scenario));

        this.scenarioChoices.appendChild(choiceABtn);
        this.scenarioChoices.appendChild(choiceBBtn);

        // Animate scene in
        this.scenarioScene.style.animation = 'none';
        // Force reflow
        void this.scenarioScene.offsetHeight;
        this.scenarioScene.style.animation = 'sceneFadeIn 0.5s ease';
    }

    makeChoice(choice, scenario) {
        const scoring = choice === 'A' ? scenario.choiceA : scenario.choiceB;
        this.trackEvent('animal_choice_select', {
            app_name: 'animal-personality',
            biome: this.selectedBiome,
            scenario_index: this.currentScenario + 1,
            choice
        });

        this.choices[this.currentScenario] = choice.toLowerCase();

        // Add scores
        for (const animal in scoring) {
            this.scores[animal] = (this.scores[animal] || 0) + scoring[animal];
        }

        // Mark selected
        const buttons = this.scenarioChoices.querySelectorAll('.scenario-choice');
        buttons.forEach((btn, i) => {
            if ((choice === 'A' && i === 0) || (choice === 'B' && i === 1)) {
                btn.classList.add('selected');
            }
            btn.style.pointerEvents = 'none';
        });

        // Flash a random animal silhouette from this biome
        this.flashAnimalSilhouette();

        // Next scenario after delay
        setTimeout(() => {
            if (this.currentScenario < SCENARIOS[this.selectedBiome].length - 1) {
                this.currentScenario++;
                this.displayScenario();
            } else {
                this.finishJourney();
            }
        }, 600);
    }

    flashAnimalSilhouette() {
        const biomeAnimals = Object.keys(ANIMALS).filter(a => ANIMALS[a].biome === this.selectedBiome);
        const randomAnimal = biomeAnimals[Math.floor(Math.random() * biomeAnimals.length)];

        const flash = document.createElement('div');
        flash.className = 'animal-flash';
        flash.innerHTML = animalImg(randomAnimal);
        document.body.appendChild(flash);

        setTimeout(() => flash.remove(), 900);
    }

    // =========== PHASE 3: RESULT ===========
    finishJourney() {
        this.calculateResult();
        this.switchScreen(this.scenarioScreen, this.resultScreen);
        this.displayResult();
        if (this.getFriendKey()) this.trackEvent('animal_friend_match', { app_name: 'animal-personality' });

        this.trackEvent('result_view', {
            app_name: 'animal-personality',
            result_key: this.result.key,
            biome: this.selectedBiome
        });
        this.trackEvent('quiz_complete', {
            app_name: 'animal-personality',
            result_key: this.result.key,
            biome: this.selectedBiome
        });
        this.trackEvent('test_complete', {
            app_name: 'animal-personality',
            result_type: this.result.key,
            biome: this.selectedBiome
        });
    }

    calculateResult() {
        const rank = Object.keys(this.scores).sort((x, y) => this.scores[y] - this.scores[x]);
        const key = rank[0];
        const scenes = SCENARIOS[this.selectedBiome].map((scene, i) => {
            const pick = this.choices[i];
            const points = pick === 'a' ? scene.choiceA : scene.choiceB;
            const best = Math.max(...Object.values(points));
            return { i, pick, points: points[key], lead: points[key] - Math.max(...rank.slice(1).map((k) => points[k])), best };
        });
        this.result = {
            key,
            data: ANIMALS[key],
            rank,
            gap: this.scores[key] - this.scores[rank[1]],
            // The answers that set this animal apart most, and the one that pointed elsewhere.
            why: scenes.filter((s) => s.points > 0).sort((x, y) => y.lead - x.lead || y.points - x.points || x.i - y.i).slice(0, 3).sort((x, y) => x.i - y.i),
            twist: scenes.filter((s) => s.points === 0).sort((x, y) => y.best - x.best || x.i - y.i)[0] || null,
            moves: scenes.filter((s) => MOVES_FIRST[this.selectedBiome][s.i].includes(s.pick)).length
        };
    }

    getMixText() {
        return i18n.t(`reading.mix.${this.result.rank[0]}_${this.result.rank[1]}`);
    }

    renderReading() {
        const { rank, gap, why, twist, moves } = this.result;
        const t = (k) => i18n.t('reading.' + k);
        const make = (tag, className, text) => {
            const e = document.createElement(tag);
            e.className = className;
            if (text) e.textContent = text;
            return e;
        };
        document.getElementById('readingMix').textContent = this.getMixText();
        const note = document.getElementById('readingGap');
        note.textContent = gap === 0 ? t('tie') : gap === 1 ? t('close') : gap >= 4 ? t('clear') : '';
        note.hidden = !note.textContent;
        const top = Math.max(...rank.map((k) => this.scores[k]), 1);
        document.getElementById('readingScores').replaceChildren(...rank.map((k) => {
            const row = make('li', 'reading-score');
            const bar = make('span', 'reading-bar');
            bar.setAttribute('aria-hidden', 'true');
            const fill = make('span', 'reading-bar-fill');
            fill.style.width = (this.scores[k] / top * 100) + '%';
            bar.append(fill);
            row.append(make('span', 'reading-score-name', i18n.t(`animals.${k}.name`)), bar, make('b', '', String(this.scores[k])));
            return row;
        }));
        document.getElementById('readingTry').textContent = t('try.' + rank[2]);
        document.getElementById('readingPaceCount').textContent = moves + ' / 6';
        document.getElementById('readingPace').textContent = t('pace.' + (moves >= 5 ? 'fast' : moves <= 1 ? 'slow' : 'mixed'));
        const scene = ({ i, pick }) => {
            const item = make('li', 'reading-scene');
            const at = `scenarios.${this.selectedBiome}.${i}.`;
            item.append(make('span', 'reading-scene-text', i18n.t(at + 'text')), make('strong', '', i18n.t(at + pick)), make('p', '', t(`reads.${this.selectedBiome}.${i}.${pick}`)));
            return item;
        };
        document.getElementById('readingWhy').replaceChildren(...why.map(scene));
        document.getElementById('readingTwist').replaceChildren(twist ? scene(twist) : make('li', '', t('noTwist')));
    }

    displayResult() {
        const animal = this.result.data;
        const key = this.result.key;
        this.resultShareUrl = this.getShareUrl();
        this.showFriendMatch();

        // Set biome background
        const resultBg = document.getElementById('resultBg');
        resultBg.className = 'result-bg ' + this.selectedBiome;

        // Animal icon
        document.getElementById('resultAnimalIcon').innerHTML = animalImg(key);

        // Title and subtitle
        document.getElementById('resultTitle').textContent = i18n.t('animals.' + key + '.name');
        this.renderReading();

        // Characteristics
        document.getElementById('resultCharacteristics').textContent = i18n.t('animals.' + key + '.characteristics');

        // Trait cards
        const traitCards = document.getElementById('traitCards');
        traitCards.innerHTML = '';
        const traitEmojis = {
            loyalty: '🤝', instinct: '⚡', independence: '🐺', mystery: '🌙',
            strength: '💪', protection: '🛡️', patience: '⏳', warmth: '❤️',
            cleverness: '🧠', adaptability: '🔄', charm: '✨', creativity: '🎨',
            empathy: '💕', social: '👥', harmony: '☯️', playfulness: '🎭',
            elegance: '👑', intuition: '🔮', wisdom: '📚', insight: '🔍',
            analysis: '📊', vision: '👁️', strategy: '♟️', speed: '⚡',
            objectivity: '⚖️', leadership: '🏛️', courage: '🦁', charisma: '🌟',
            determination: '🎯', power: '🔥', ambition: '🚀', influence: '🌐',
            sensitivity: '🌸', gentleness: '🕊️', transformation: '🦋', freedom: '🕊️',
            beauty: '💎', idealism: '🌈', uniqueness: '⭐', purity: '🤍',
            imagination: '💭'
        };

        animal.traits.forEach(trait => {
            const card = document.createElement('div');
            card.className = 'trait-card';
            card.innerHTML = `
                <div class="trait-emoji">${traitEmojis[trait] || '✨'}</div>
                <div class="trait-label" data-i18n="traits.${trait}">${i18n.t('traits.' + trait)}</div>
            `;
            traitCards.appendChild(card);
        });

        // Compatible animals (pack)
        const compatContainer = document.getElementById('compatAnimals');
        compatContainer.innerHTML = '';
        animal.pack.forEach(packKey => {
            const div = document.createElement('div');
            div.className = 'compat-animal';
            div.innerHTML = `
                <span class="compat-animal-emoji" aria-hidden="true">${animalImg(packKey)}</span>
                <span data-i18n="animals.${packKey}.name">${i18n.t('animals.' + packKey + '.name')}</span>
            `;
            compatContainer.appendChild(div);
        });

        // Rival animal
        const rivalContainer = document.getElementById('rivalAnimal');
        rivalContainer.innerHTML = '';
        const rivalKey = animal.rival;
        const rivalDiv = document.createElement('div');
        rivalDiv.className = 'compat-animal rival-animal';
        rivalDiv.innerHTML = `
            <span class="compat-animal-emoji" aria-hidden="true">${animalImg(rivalKey)}</span>
            <span data-i18n="animals.${rivalKey}.name">${i18n.t('animals.' + rivalKey + '.name')}</span>
        `;
        rivalContainer.appendChild(rivalDiv);

        // Canvas share image
        this.generateResultCanvas();
        this.prioritizeRelatedCards();
        this.updatePrimaryRecommendation();
        this.updateCuratedResources(this.getCurrentLang());
        this.ensureResultAdLoaded();
    }

    async generateResultCanvas() {
        const canvas = this.resultCanvas;
        canvas.width = 1080;
        canvas.height = 1350;
        await this.paintPoster(canvas);
    }

    async generateStoryCardCanvas() {
        const story = document.createElement('canvas');
        story.width = 1080;
        story.height = 1920;
        await this.paintPoster(story);
        return story;
    }

    async paintPoster(canvas) {
        const key = this.result.key;
        const biome = this.selectedBiome;
        const animal = this.result.data;
        const [art, ...pack] = await loadArt([key, ...animal.pack]);
        const headFont = "'Black Han Sans', 'Arial Black', Impact, sans-serif";
        const headWeight = /^(zh|ja|hi|ru)/.test(document.documentElement.lang) ? '800 ' : '';
        const bodyFont = "'Noto Sans KR', Arial, sans-serif";
        const name = i18n.t('animals.' + key + '.name');
        if (document.fonts && document.fonts.load) await document.fonts.load("100px 'Black Han Sans'", name).catch(() => {});
        const ctx = canvas.getContext('2d');
        const W = canvas.width;
        const H = canvas.height;
        const tall = H > 1500;
        ctx.fillStyle = { forest: '#FFD21F', ocean: '#8FD3FF', mountain: '#FF9EC4', desert: '#C8F0D4' }[biome] || '#FFD21F';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(17, 17, 17, 0.13)';
        for (let y = 0; y < H; y += 30) for (let x = 0; x < W; x += 30) { ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); }
        const size = tall ? 900 : 700;
        const top = tall ? 170 : 60;
        if (art) ctx.drawImage(art, (W - size) / 2, top, size, size);

        const boxTop = top + size - 6;
        const boxHeight = H - boxTop - (tall ? 190 : 110);
        ctx.fillStyle = '#111111';
        ctx.fillRect(72, boxTop + 16, W - 120, boxHeight);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(56, boxTop, W - 120, boxHeight);
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#111111';
        ctx.strokeRect(56, boxTop, W - 120, boxHeight);

        const left = 100;
        const width = W - 210;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = '#111111';
        let nameSize = 150;
        do { ctx.font = headWeight + nameSize + 'px ' + headFont; nameSize -= 6; } while (ctx.measureText(name).width > width - 250 && nameSize > 60);
        ctx.fillText(name, left, boxTop + 160);
        pack.forEach((img, i) => { if (img) ctx.drawImage(img, W - 330 + i * 120, boxTop + 40, 112, 112); });

        const wrap = (text, y, font, step, maxLines) => {
            ctx.font = font;
            const units = /\s/.test(text.trim()) ? text.split(/(\s+)/) : Array.from(text);
            let line = '';
            let lines = 0;
            for (const unit of units) {
                if (ctx.measureText(line + unit).width > width && line) {
                    lines += 1;
                    ctx.fillText(line.trim(), left, y);
                    y += step;
                    line = '';
                    if (lines === maxLines) return y;
                }
                line += unit;
            }
            if (line.trim()) { ctx.fillText(line.trim(), left, y); y += step; }
            return y;
        };
        ctx.fillStyle = '#1F3FBF';
        let y = wrap(animal.traits.map(t => '#' + i18n.t('traits.' + t).replace(/\s+/g, '')).join('  '), boxTop + 226, '700 36px ' + bodyFont, 48, 2);
        ctx.fillStyle = '#111111';
        wrap(this.getMixText(), y + 18, '700 42px ' + bodyFont, 58, Math.floor((boxTop + boxHeight - y - 40) / 58));
        ctx.textAlign = 'center';
        ctx.font = '700 34px ' + bodyFont;
        ctx.fillText('dopabrain.com/animal-personality', W / 2, H - (tall ? 90 : 34));
    }

    async downloadResultImage() {
        const storyCanvas = await this.generateStoryCardCanvas();
        const link = document.createElement('a');
        link.href = storyCanvas.toDataURL('image/png');
        link.download = `spirit-animal-${this.result.key}-story.png`;
        link.click();

        const params = this.getShareEventParams('download', { save_surface: 'result_story_1080x1920' });
        this.trackEvent('save_image', params);
        this.trackEvent('animal_save_click', params);

        this.showTemporaryButtonText(this.downloadBtn, 'share.download_success');
    }

    shareKakao() {
        const key = this.result.key;
        const shareUrl = this.resultShareUrl || this.getShareUrl();
        const params = this.getShareEventParams('kakao', { share_url: shareUrl });
        this.trackEvent('animal_share_open', params);

        if (!window.Kakao) {
            this.copyShareUrl(shareUrl, 'kakao_fallback', this.shareKakaoBtn);
            return;
        }

        this.trackEvent('share', { ...params, method: 'kakao' });
        this.trackEvent('animal_share_click', params);
        Kakao.Share.sendDefault({
            objectType: 'feed',
            content: {
                title: i18n.t('animals.' + key + '.name') + ' ' + ANIMALS[key].emoji,
                description: i18n.t('animals.' + key + '.description'),
                imageUrl: window.location.origin + '/animal-personality/icon-512.svg',
                link: { webUrl: shareUrl, mobileWebUrl: shareUrl }
            }
        });
    }

    shareTwitter() {
        const key = this.result.key;
        const shareUrl = this.resultShareUrl || this.getShareUrl();
        const params = this.getShareEventParams('twitter', { share_url: shareUrl });
        this.trackEvent('animal_share_open', params);
        this.trackEvent('share', { ...params, method: 'twitter' });
        this.trackEvent('animal_share_click', params);
        const name = i18n.t('animals.' + key + '.name');
        const text = i18n.t('share.twitter_text').replace('{animal}', name + ' ' + ANIMALS[key].emoji);
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
        window.open(url, '_blank');
    }

    shareUrl() {
        const shareUrl = this.resultShareUrl || this.getShareUrl();
        const params = this.getShareEventParams('clipboard', { share_url: shareUrl });
        this.trackEvent('animal_copy_open', params);
        this.copyShareUrl(shareUrl, 'clipboard', this.shareUrlBtn);
    }

    async sendToFriend() {
        const url = this.resultShareUrl || this.getShareUrl();
        const animal = i18n.t('animals.' + this.result.key + '.name') + ' ' + this.result.data.emoji;
        const text = i18n.t('share.twitter_text').replace('{animal}', animal);
        if (!navigator.share) {
            this.copyShareUrl(url, 'friend_copy', this.sendFriendBtn);
            return;
        }
        try {
            await navigator.share({ text, url });
            this.trackEvent('share', this.getShareEventParams('friend_native'));
        } catch (error) {
            if (error.name !== 'AbortError') this.copyShareUrl(url, 'friend_copy', this.sendFriendBtn);
        }
    }

    // =========== FRIEND COMPARISON ===========
    getFriendKey() {
        const key = new URLSearchParams(window.location.search).get('animal_result');
        return Object.hasOwn(ANIMALS, key) ? key : null;
    }

    getRelation(a, b) {
        if (a === b) return 'same';
        const pack = ANIMALS[a].pack.includes(b) || ANIMALS[b].pack.includes(a);
        const rival = ANIMALS[a].rival === b || ANIMALS[b].rival === a;
        if (pack && rival) return 'mixed';
        return pack ? 'pack' : rival ? 'rival' : 'other';
    }

    friendAnimalMarkup(key) {
        return `<span class="friend-animal"><span class="friend-emoji" aria-hidden="true">${animalImg(key)}</span><span data-i18n="animals.${key}.name">${i18n.t('animals.' + key + '.name')}</span></span>`;
    }

    showFriendInvite() {
        const friend = this.getFriendKey();
        if (!friend) return;
        document.getElementById('friendInviteAnimals').innerHTML = this.friendAnimalMarkup(friend);
        document.getElementById('friendInvite').hidden = false;
        this.trackEvent('animal_friend_open', { app_name: 'animal-personality' });
    }

    showFriendMatch() {
        const friend = this.getFriendKey();
        if (!friend) return null;
        const relation = this.getRelation(this.result.key, friend);
        document.getElementById('friendMatchAnimals').innerHTML = this.friendAnimalMarkup(this.result.key) + this.friendAnimalMarkup(friend);
        const text = document.getElementById('friendMatchText');
        text.dataset.i18n = 'friend.' + relation;
        text.textContent = i18n.t('friend.' + relation);
        document.getElementById('friendMatchWith').textContent = i18n.t('reading.with.' + friend);
        document.getElementById('friendMatch').hidden = false;
        return relation;
    }

    // =========== NAVIGATION ===========
    switchScreen(from, to) {
        from.classList.remove('active');
        to.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    resetJourney() {
        this.resultScreen.classList.remove('active');
        this.homeScreen.classList.add('active');
        this.trackEvent('animal_retry_click', {
            app_name: 'animal-personality',
            result_key: this.result?.key || ''
        });
        this.selectedBiome = null;
        this.currentScenario = 0;
        this.scores = {};
        this.choices = [];
        this.result = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    updateCuratedResources(lang) {
        const asins = { manAndSymbols: '0440351839', quietPower: '0307352153' };
        const koQueries = {
            manAndSymbols: '인간과 상징 칼 융',
            quietPower: '콰이어트 수전 케인'
        };
        const amazonDomains = {
            en: { domain: 'amazon.com', tag: 'dopabrain-20' },
            de: { domain: 'amazon.de', tag: '' },
            fr: { domain: 'amazon.fr', tag: '' },
            es: { domain: 'amazon.es', tag: '' },
            pt: { domain: 'amazon.com', tag: 'dopabrain-20' },
            ja: { domain: 'amazon.co.jp', tag: '' }
        };
        const resolvedLang = lang || this.getCurrentLang() || 'en';
        document.querySelectorAll('#curated-resources-card .curated-item').forEach(item => {
            const key = item.dataset.curatedKey;
            const asin = asins[key];
            if (!asin) return;
            if (resolvedLang === 'ko') {
                item.href = 'https://search.kyobobook.co.kr/search?keyword=' + encodeURIComponent(koQueries[key] || key);
            } else {
                const market = amazonDomains[resolvedLang] || amazonDomains.en;
                item.href = 'https://www.' + market.domain + '/dp/' + asin + (market.tag ? ('?tag=' + market.tag) : '');
            }
            if (!item.dataset.curatedTracked) {
                item.dataset.curatedTracked = 'true';
                item.addEventListener('click', () => {
                    const activeLang = this.getCurrentLang() || resolvedLang;
                    this.trackEvent('curated_resource_click', {
                        app_name: 'animal-personality',
                        resource_key: key,
                        result_key: this.result?.key || '',
                        content_locale: activeLang,
                        cta_surface: 'curated_resources'
                    });
                    this.trackEvent('content_cta_click', {
                        cta_type: 'curated_book',
                        destination: item.href,
                        source: 'animal_personality'
                    });
                });
            }
        });
    }

    loadRecommendations() {
        const currentLang = this.getCurrentLang();
        this.updateCuratedResources(currentLang);
        const recommendations = [
            { name: i18n.t('rec.stress_check') || '스트레스 체크', emoji: '🧱', link: `/stress-check/?lang=${encodeURIComponent(currentLang)}` },
            { name: i18n.t('rec.attachment_style') || '애착유형 테스트', emoji: '💞', link: `/attachment-style/?lang=${encodeURIComponent(currentLang)}` },
            { name: i18n.t('rec.future_self') || '미래의 나', emoji: '🚀', link: `/future-self/?lang=${encodeURIComponent(currentLang)}` },
            { name: i18n.t('rec.hsp_test') || 'HSP 검사', emoji: '✨', link: `/hsp-test/?lang=${encodeURIComponent(currentLang)}` }
        ];

        this.recGrid.innerHTML = '';
        recommendations.forEach(rec => {
            const card = document.createElement('a');
            try {
                const u = new URL(rec.link, window.location.origin);
                u.searchParams.set('source', 'animal_personality_rec');
                card.href = u.pathname + u.search;
            } catch (_) {
                card.href = rec.link;
            }
            card.className = 'rec-card';
            card.innerHTML = `
                <div class="rec-emoji">${rec.emoji}</div>
                <div class="rec-name">${rec.name}</div>
            `;
            card.addEventListener('click', () => {
                this.trackEvent('content_cta_click', {
                    link_id: 'animal_personality_rec_' + (card.getAttribute('href').split('/')[1] || 'item'),
                    link_text: rec.name,
                    target_url: card.href,
                    source_page: 'animal_personality_result',
                    cta_surface: 'animal_personality_rec',
                    destination: card.href,
                    source: 'animal_personality_result',
                    lang: currentLang
                });
            });
            this.recGrid.appendChild(card);
        });
    }

    startResultCarousel() {
        const carousel = document.getElementById('resultCarousel');
        if (!carousel) return;
        const cards = carousel.querySelectorAll('.carousel-card');
        if (cards.length < 2) return;
        let current = 0;
        this.carouselInterval = setInterval(() => {
            cards[current].classList.remove('active');
            current = (current + 1) % cards.length;
            cards[current].classList.add('active');
        }, 3000);
    }

    toggleLanguageMenu() {
        this.langMenu.classList.toggle('hidden');
    }

    changeLanguage(lang) {
        i18n.setLanguage(lang).then(() => {
            this.langMenu.classList.add('hidden');
            this.renderBiomeCards();
            this.loadRecommendations();
            this.updateCuratedResources(lang);
            // Re-render current scenario if in scenario phase
            if (this.scenarioScreen.classList.contains('active') && this.selectedBiome) {
                this.displayScenario();
            }
            // Re-render result if showing
            if (this.resultScreen.classList.contains('active') && this.result) {
                this.displayResult();
            }
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.app = new WildernessSurvivalApp();
});
