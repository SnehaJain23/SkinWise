/* ==========================================================================
   SKINWISE — EDITORIAL CLINICAL ENGINE & INTERACTIVE SPA CONTROLLER
   100% Wired-Up State (localStorage synced), Real Algorithmic Engines,
   Live WebRTC Webcam Preview, PAO Countdowns & Prescription Sync
   ========================================================================== */

(function () {
    'use strict';

    const STORAGE_KEY = 'skinwise_studio_state_v2';
    const Engine = window.SkinWiseEngine;

    function daysAgoISO(days) {
        const d = new Date();
        d.setDate(d.getDate() - days);
        return d.toISOString().split('T')[0];
    }

    function createDefaultPersistedState() {
        const defaultProfile = {
            skinType: 'Combination',
            texture: 'Bumpy / Closed Comedones',
            barrier: 'Compromised / Dehydrated',
            concerns: ['Acne & Blemishes', 'Hyperpigmentation'],
            sensitivity: 'Moderate',
            allergies: ['Synthetic Fragrance', 'Essential Oils'],
            uv: 'Moderate (1-2 hrs daily)',
            climate: 'Arid / Dry Air',
            stress: 'Moderate Stress',
            sleep: '6 - 7 Hours',
            budget: 'Mid ($$)',
            ethos: ['Fragrance-Free', 'Cruelty-Free']
        };

        return {
            userProfile: defaultProfile,
            activeRoutine: Engine.generateRoutine(defaultProfile),
            pantryShelf: [
                {
                    id: 'pantry-1',
                    name: 'SkinCeuticals C E Ferulic',
                    brand: 'SkinCeuticals',
                    category: 'Serum',
                    openedDate: daysAgoISO(74), // ~16 days remaining on 3M PAO
                    paoMonths: 3
                },
                {
                    id: 'pantry-2',
                    name: 'CeraVe Hydrating Facial Cleanser',
                    brand: 'CeraVe',
                    category: 'Cleanser',
                    openedDate: daysAgoISO(120),
                    paoMonths: 12
                },
                {
                    id: 'pantry-3',
                    name: "Paula's Choice 2% BHA Liquid Exfoliant",
                    brand: "Paula's Choice",
                    category: 'Serum',
                    openedDate: daysAgoISO(95),
                    paoMonths: 12
                },
                {
                    id: 'pantry-4',
                    name: 'La Roche-Posay Anthelios Mineral SPF 50',
                    brand: 'La Roche-Posay',
                    category: 'SPF',
                    openedDate: daysAgoISO(40),
                    paoMonths: 6
                }
            ],
            journalLogs: [
                {
                    id: 'log-1',
                    week: 'Week 1',
                    date: daysAgoISO(21),
                    acneScore: 6,
                    rednessScore: 7,
                    hydrationScore: 4,
                    notes: 'Initial baseline evaluation. Barrier stung upon applying AHA.'
                },
                {
                    id: 'log-2',
                    week: 'Week 2',
                    date: daysAgoISO(14),
                    acneScore: 4,
                    rednessScore: 5,
                    hydrationScore: 6,
                    notes: 'Switched to Ceramide cleanser and paused glycolic acid.'
                },
                {
                    id: 'log-3',
                    week: 'Week 3',
                    date: daysAgoISO(7),
                    acneScore: 3,
                    rednessScore: 4,
                    hydrationScore: 7,
                    notes: 'Added Niacinamide + Ceramide buffer. Redness visibly reduced.'
                },
                {
                    id: 'log-4',
                    week: 'Week 4',
                    date: daysAgoISO(0),
                    acneScore: 2,
                    rednessScore: 3,
                    hydrationScore: 8,
                    notes: 'Barrier feeling significantly calmer after consistent ceramide cream.'
                }
            ],
            appointments: []
        };
    }

    const DOCTORS = {
        vance: {
            id: 'vance',
            name: 'Dr. Evelyn Vance, MD, FAAD',
            displayShort: 'Dr. Evelyn Vance, MD',
            subTitle: 'Board-Certified Dermatologist • Lic #NY-48921',
            fellowship: 'Senior Dermatopathologist • Johns Hopkins Fellow',
            license: 'Lic #NY-48921 • Board Certified',
            avatar: 'assets/dr_evelyn_vance.jpg',
            feedImg: 'assets/dr_evelyn_call_feed.jpg',
            signature: 'Dr. Evelyn Vance, MD',
            signatureSub: 'Evelyn Vance, MD, FAAD • Lic #NY-48921 • Board Certified',
            directive: '"I can see localized stratum corneum erosion along the left cheek. Let\'s discontinue direct acids for 14 days and initiate Azelaic Acid 15% with a 3:1:1 ceramide lipid recovery buffer."'
        },
        thorne: {
            id: 'thorne',
            name: 'Dr. Julian Thorne, MD',
            displayShort: 'Dr. Julian Thorne, MD',
            subTitle: 'Clinical Aesthetic Dermatologist • Harvard Faculty • Lic #MA-33108',
            fellowship: 'Associate Professor • Massachusetts General Hospital Lead',
            license: 'Lic #MA-33108 • Board Certified',
            avatar: 'assets/dr_julian_thorne.jpg',
            feedImg: 'assets/dr_evelyn_call_feed.jpg',
            signature: 'Dr. Julian Thorne, MD',
            signatureSub: 'Julian Thorne, MD • Lic #MA-33108 • Board Certified',
            directive: '"Your collision between direct AHA and Retinol is causing classic transepidermal moisture stripping. We will substitute anti-inflammatory Azelaic Acid 15% and ceramides."'
        },
        lin: {
            id: 'lin',
            name: 'Dr. Maya Lin-Sloan, MD, PhD',
            displayShort: 'Dr. Maya Lin-Sloan, MD',
            subTitle: 'Photobiology Specialist • Stanford Medicine • Lic #CA-90214',
            fellowship: 'Director of Cutaneous Photobiology • Stanford Medicine',
            license: 'Lic #CA-90214 • Board Certified',
            avatar: 'assets/dr_maya_lin.jpg',
            feedImg: 'assets/dr_evelyn_call_feed.jpg',
            signature: 'Dr. Maya Lin-Sloan, MD, PhD',
            signatureSub: 'Maya Lin-Sloan, MD, PhD • Lic #CA-90214 • Board Certified',
            directive: '"The burning sensation indicates acute neurosensory reactivity. We need an immediate pause on harsh exfoliants, transitioning to Azelaic Acid 15%, ceramides, and micronized Zinc SPF 50+."'
        }
    };

    // Main Application Runtime State
    const AppState = {
        currentStep: 1,
        activeTab: 'tab-home',
        routineView: 'am', // 'am', 'pm', 'cycling'
        expandedStepIds: {},
        catalogFilterBudget: 'all',
        catalogFilterTexture: 'all',
        catalogSearchQuery: '',
        chartInstance: null,

        // Persisted Core Domain State (mirrors SkinWiseContext.tsx)
        userProfile: null,
        activeRoutine: null,
        pantryShelf: [],
        journalLogs: [],
        appointments: [],

        // Live Telehealth Session Runtime
        telehealth: {
            selectedDoctor: 'vance',
            selectedDate: 'Today',
            selectedSlot: '03:30 PM',
            activeStage: 'stage-directory',
            activeAppointmentId: null,
            latestPrescription: null,
            callActive: false,
            callDuration: 0,
            callTimerInterval: null,
            isMicMuted: false,
            isCameraOff: false,
            isDermLightOn: false,
            snapshots: [],
            zonePhotos: [null, null, null],
            chatMessages: [
                {
                    sender: 'doc',
                    author: 'Dr. Evelyn Vance, MD',
                    time: 'Live',
                    text: 'Hello! I have synced your SkinWise diagnostic dossier. Let\'s examine your barrier comfort and any active ingredient clashes together.'
                }
            ],
            patientMediaStream: null
        }
    };

    /* ======================================================================
       TOAST NOTIFICATIONS (Non-blocking Editorial Feedback)
       ====================================================================== */
    function showToast(message, type) {
        const container = document.getElementById('skinwise-toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `sw-toast sw-toast-${type || 'info'}`;
        toast.innerHTML = `
            <span class="sw-toast-msg">${escapeHtml(message)}</span>
            <button type="button" class="sw-toast-close" aria-label="Dismiss">&times;</button>
        `;
        const closeBtn = toast.querySelector('.sw-toast-close');
        closeBtn.addEventListener('click', () => {
            toast.classList.add('sw-toast-hide');
            setTimeout(() => toast.remove(), 220);
        });

        container.appendChild(toast);
        setTimeout(() => {
            if (toast.parentNode) {
                toast.classList.add('sw-toast-hide');
                setTimeout(() => toast.remove(), 250);
            }
        }, 4200);
    }

    /* ======================================================================
       LOCALSTORAGE PERSISTENCE
       ====================================================================== */
    function saveLocalStorage() {
        try {
            const payload = {
                userProfile: AppState.userProfile,
                activeRoutine: AppState.activeRoutine,
                pantryShelf: AppState.pantryShelf,
                journalLogs: AppState.journalLogs,
                appointments: AppState.appointments,
                selectedDoctor: AppState.telehealth.selectedDoctor
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        } catch (e) {
            console.error('LocalStorage save error:', e);
        }
    }

    function loadLocalStorage() {
        const defaults = createDefaultPersistedState();
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (!saved) {
                AppState.userProfile = defaults.userProfile;
                AppState.activeRoutine = defaults.activeRoutine;
                AppState.pantryShelf = defaults.pantryShelf;
                AppState.journalLogs = defaults.journalLogs;
                AppState.appointments = defaults.appointments;
                saveLocalStorage();
                return;
            }
            const parsed = JSON.parse(saved);
            AppState.userProfile = parsed.userProfile
                ? Object.assign({}, defaults.userProfile, parsed.userProfile)
                : defaults.userProfile;

            AppState.activeRoutine =
                parsed.activeRoutine && Array.isArray(parsed.activeRoutine.am) && Array.isArray(parsed.activeRoutine.pm)
                    ? parsed.activeRoutine
                    : Engine.generateRoutine(AppState.userProfile);

            AppState.pantryShelf = Array.isArray(parsed.pantryShelf) ? parsed.pantryShelf : defaults.pantryShelf;
            AppState.journalLogs = Array.isArray(parsed.journalLogs) ? parsed.journalLogs : defaults.journalLogs;
            AppState.appointments = Array.isArray(parsed.appointments) ? parsed.appointments : defaults.appointments;

            if (parsed.selectedDoctor && DOCTORS[parsed.selectedDoctor]) {
                AppState.telehealth.selectedDoctor = parsed.selectedDoctor;
            }
        } catch (e) {
            console.error('LocalStorage load error, falling back to defaults:', e);
            AppState.userProfile = defaults.userProfile;
            AppState.activeRoutine = defaults.activeRoutine;
            AppState.pantryShelf = defaults.pantryShelf;
            AppState.journalLogs = defaults.journalLogs;
            AppState.appointments = defaults.appointments;
        }
    }

    function resetDemoData() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem('skinwise_editorial_state');
        } catch (e) { }

        stopCallTimer();
        stopPatientCameraStream();

        const defaults = createDefaultPersistedState();
        AppState.userProfile = defaults.userProfile;
        AppState.activeRoutine = defaults.activeRoutine;
        AppState.pantryShelf = defaults.pantryShelf;
        AppState.journalLogs = defaults.journalLogs;
        AppState.appointments = defaults.appointments;
        AppState.currentStep = 1;
        AppState.routineView = 'am';
        AppState.expandedStepIds = {};
        AppState.telehealth.selectedDoctor = 'vance';
        AppState.telehealth.callDuration = 0;
        AppState.telehealth.snapshots = [];
        AppState.telehealth.latestPrescription = null;
        AppState.telehealth.activeAppointmentId = null;

        saveLocalStorage();
        syncWizardUIFromState();
        updateWizardUI();
        renderAllViews();
        applyDoctorSelectionUI('vance');
        switchTelehealthStage('stage-directory');
        showToast('Demo data reset to fresh dermatologist baseline.', 'success');
    }

    /* ======================================================================
       APP BOOTSTRAP
       ====================================================================== */
    document.addEventListener('DOMContentLoaded', () => {
        if (window.lucide) window.lucide.createIcons();
        initApp();
    });

    function initApp() {
        loadLocalStorage();
        bindNavigationTabs();
        bindWizardEvents();
        syncWizardUIFromState();
        updateWizardUI();
        bindRoutineToggles();
        bindConflictChecker();
        bindINCIDecoder();
        bindCatalogFilters();
        bindJournalEvents();
        bindShelfEvents();
        bindChatDrawer();
        bindModals();
        initTelehealthModule();

        renderAllViews();

        function checkHashRoute() {
            const hash = (window.location.hash || '').replace('#', '').toLowerCase();
            if (!hash) return;
            if (hash === 'telehealth' || hash === 'live-consult' || hash === 'consult' || hash === 'tab-telehealth') {
                switchTab('tab-telehealth');
            } else if (['living-hero', 'bento-moodboard', 'biome-methodology', 'pantry-shelf-preview'].includes(hash)) {
                navigateHomeSection(hash);
            } else if (document.getElementById('tab-' + hash)) {
                switchTab('tab-' + hash);
            } else if (document.getElementById(hash) && document.getElementById(hash).classList.contains('tab-pane')) {
                switchTab(hash);
            }
        }
        window.addEventListener('hashchange', checkHashRoute);
        checkHashRoute();
    }

    function renderAllViews() {
        renderHomeLiveWidgets();
        renderDashboardMetrics();
        renderRoutineCards();
        renderSkinCycling();
        renderRoutineConflictAudit();
        renderCatalogGrid();
        renderJournalChart();
        renderShelfGrid();
        syncTelehealthDossier();
        renderAppointmentsHistory();
        if (window.lucide) window.lucide.createIcons();
    }

    /* ======================================================================
       NAVIGATION & ROUTING
       ====================================================================== */
    function bindNavigationTabs() {
        document.addEventListener('click', (e) => {
            const tabBtn = e.target.closest('[data-tab]');
            if (tabBtn) {
                const targetId = tabBtn.dataset.tab;
                if (targetId) {
                    e.preventDefault();
                    switchTab(targetId);
                }
            }
        });

        const editTrig = document.getElementById('edit-diagnosis-trigger');
        if (editTrig) {
            editTrig.addEventListener('click', () => {
                AppState.currentStep = 1;
                syncWizardUIFromState();
                updateWizardUI();
                switchTab('tab-assessment');
            });
        }

        const demoBtn = document.getElementById('load-demo-btn');
        if (demoBtn) {
            demoBtn.addEventListener('click', () => loadDemoProfile());
        }
    }

    function switchTab(tabId, skipScroll) {
        if (!tabId) return;
        const targetPane = document.getElementById(tabId);
        if (!targetPane) return;

        // If leaving telehealth video call while camera is running, keep or cleanly pause timer?
        // Keep active call running in background only if user explicitly stays in telehealth, otherwise pause timer cleanly.
        if (AppState.activeTab === 'tab-telehealth' && tabId !== 'tab-telehealth') {
            stopCallTimer();
        }

        AppState.activeTab = tabId;

        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

        document.querySelectorAll(`[data-tab="${tabId}"]`).forEach(t => t.classList.add('active'));
        targetPane.classList.add('active');

        if (tabId === 'tab-home') {
            renderHomeLiveWidgets();
        } else if (tabId === 'tab-assessment') {
            syncWizardUIFromState();
            updateWizardUI();
        } else if (tabId === 'tab-dashboard') {
            renderDashboardMetrics();
        } else if (tabId === 'tab-routine') {
            renderRoutineCards();
            renderSkinCycling();
        } else if (tabId === 'tab-conflicts') {
            evaluateConflict();
            renderRoutineConflictAudit();
        } else if (tabId === 'tab-catalog') {
            renderCatalogGrid();
        } else if (tabId === 'tab-journal') {
            setTimeout(renderJournalChart, 80);
        } else if (tabId === 'tab-shelf') {
            renderShelfGrid();
        } else if (tabId === 'tab-telehealth') {
            syncTelehealthDossier();
            renderAppointmentsHistory();
            if (AppState.telehealth.activeStage === 'stage-room') {
                startCallTimer();
            }
        }

        if (window.lucide) window.lucide.createIcons();
        if (!skipScroll) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        if (window.history && window.history.replaceState) {
            const hashName = tabId === 'tab-telehealth' ? 'telehealth' : (tabId === 'tab-home' ? '' : tabId.replace('tab-', ''));
            window.history.replaceState(null, '', hashName ? '#' + hashName : window.location.pathname);
        }
    }

    function navigateHomeSection(sectionId) {
        switchTab('tab-home', true);
        setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 40);
    }

    function loadDemoProfile() {
        AppState.userProfile = {
            skinType: 'Combination',
            texture: 'Bumpy / Closed Comedones',
            barrier: 'Compromised / Dehydrated',
            concerns: ['Acne & Blemishes', 'Hyperpigmentation'],
            sensitivity: 'Moderate',
            allergies: ['Synthetic Fragrance', 'Essential Oils'],
            uv: 'Moderate (1-2 hrs daily)',
            climate: 'Arid / Dry Air',
            stress: 'High Cortisol / High Stress',
            sleep: '6 - 7 Hours',
            budget: 'Mid ($$)',
            ethos: ['Fragrance-Free', 'Cruelty-Free'],
            completedAt: new Date().toISOString()
        };
        AppState.activeRoutine = Engine.generateRoutine(AppState.userProfile);
        saveLocalStorage();
        syncWizardUIFromState();
        renderAllViews();
        showToast('Loaded Dermatologist-Approved Demo Profile & regenerated your AM/PM routine!', 'success');
        switchTab('tab-dashboard');
    }

    /* ======================================================================
       MODULE 0: HOME DYNAMIC WIDGETS
       ====================================================================== */
    function renderHomeLiveWidgets() {
        const metrics = Engine.calculateDashboardMetrics(AppState.userProfile);

        const sensTag = document.getElementById('home-bio-sens-tag');
        if (sensTag) sensTag.textContent = `SENS-INDEX: ${(metrics.sensitivityScore / 100).toFixed(2)}`;

        const resEl = document.getElementById('home-bio-resilience');
        if (resEl) resEl.textContent = `${metrics.barrierResilience}% Resilient`;

        const tewlEl = document.getElementById('home-bio-tewl');
        if (tewlEl) {
            const climateShort = (AppState.userProfile.climate || 'Arid').split('/')[0].trim();
            tewlEl.textContent = `${climateShort} / ${AppState.userProfile.sensitivity}`;
        }

        // Bento Card 6 Journal Stats
        if (AppState.journalLogs.length >= 2) {
            const first = AppState.journalLogs[0];
            const last = AppState.journalLogs[AppState.journalLogs.length - 1];
            const hydGain = Math.round(((last.hydrationScore - first.hydrationScore) / Math.max(1, first.hydrationScore)) * 100);
            const acneDelta = Math.round(((last.acneScore - first.acneScore) / Math.max(1, first.acneScore)) * 100);

            const hEl = document.getElementById('bento-stat-hydration');
            const bEl = document.getElementById('bento-stat-breakouts');
            if (hEl) hEl.textContent = `${hydGain >= 0 ? '+' : ''}${hydGain}%`;
            if (bEl) bEl.textContent = `${acneDelta > 0 ? '+' : ''}${acneDelta}%`;
        }

        // Home Digital Cosmetic Shelf Preview (live PAO countdowns)
        const shelfRow = document.getElementById('home-shelf-preview-row');
        if (shelfRow) {
            const previewItems = AppState.pantryShelf.slice(0, 4);
            if (previewItems.length === 0) {
                shelfRow.innerHTML = `<p style="color:var(--text-muted); padding:24px;">Your shelf is empty. Add products in Module 08 to track live PAO expirations.</p>`;
            } else {
                const artClasses = {
                    Serum: { wrap: 'bottle-serum', top: 'dropper-top', glass: 'bottle-glass' },
                    Cleanser: { wrap: 'bottle-cleanser', top: 'pump-top', glass: 'bottle-glass tall' },
                    Exfoliant: { wrap: 'bottle-exfoliant', top: 'cap-top', glass: 'bottle-glass' },
                    Moisturizer: { wrap: 'bottle-exfoliant', top: 'cap-top', glass: 'bottle-glass' },
                    SPF: { wrap: 'bottle-spf', top: 'tube-top', glass: 'bottle-glass tube' }
                };

                shelfRow.innerHTML = previewItems.map(item => {
                    const pao = Engine.calculatePAOStatus(item.openedDate, item.paoMonths);
                    const art = artClasses[item.category] || artClasses.Serum;
                    const pillClass = pao.status === 'ok' ? 'safe' : (pao.status === 'expired' ? 'expired' : 'warn');
                    return `
                        <div class="shelf-bottle-item" style="cursor:pointer;" onclick="window.switchTab('tab-shelf')" title="Click to manage in Pantry Shelf">
                            <div class="bottle-silhouette-art ${art.wrap}">
                                <span class="${art.top}"></span>
                                <span class="${art.glass}"></span>
                            </div>
                            <div class="shelf-item-meta">
                                <strong>${escapeHtml(item.name)}</strong>
                                <span class="shelf-pao-pill ${pillClass}">${escapeHtml(pao.label)} (${item.paoMonths}M PAO)</span>
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }
    }

    /* ======================================================================
       MODULE 1: 5-STEP DIAGNOSTIC QUIZ
       ====================================================================== */
    function bindWizardEvents() {
        const prevBtn = document.getElementById('wizard-prev-btn');
        const nextBtn = document.getElementById('wizard-next-btn');
        const submitBtn = document.getElementById('wizard-submit-btn');

        bindCardSelect('opt-skin-type', (val) => { AppState.userProfile.skinType = val; });
        bindCardSelect('opt-sensitivity', (val) => { AppState.userProfile.sensitivity = val; });
        bindCardSelect('opt-budget', (val) => { AppState.userProfile.budget = val; });

        bindChipToggle('opt-concerns', (vals) => { AppState.userProfile.concerns = vals; });
        bindChipToggle('opt-allergies', (vals) => { AppState.userProfile.allergies = vals; });
        bindChipToggle('opt-ethos', (vals) => { AppState.userProfile.ethos = vals; });

        const bindSelect = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', (e) => {
                    AppState.userProfile[key] = e.target.value;
                    saveLocalStorage();
                });
            }
        };
        bindSelect('field-texture', 'texture');
        bindSelect('field-barrier', 'barrier');
        bindSelect('field-uv', 'uv');
        bindSelect('field-climate', 'climate');
        bindSelect('field-stress', 'stress');
        bindSelect('field-sleep', 'sleep');

        // Make step labels clickable
        document.querySelectorAll('.stepper-labels .step-lbl').forEach(lbl => {
            lbl.style.cursor = 'pointer';
            lbl.addEventListener('click', () => {
                const targetStep = parseInt(lbl.dataset.step, 10);
                if (targetStep >= 1 && targetStep <= 5) {
                    AppState.currentStep = targetStep;
                    updateWizardUI();
                }
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (AppState.currentStep > 1) {
                    AppState.currentStep--;
                    updateWizardUI();
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (AppState.currentStep < 5) {
                    AppState.currentStep++;
                    updateWizardUI();
                }
            });
        }

        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                AppState.userProfile.completedAt = new Date().toISOString();
                // Run REAL Deterministic Routine Generator!
                AppState.activeRoutine = Engine.generateRoutine(AppState.userProfile);
                saveLocalStorage();
                renderAllViews();
                showToast(
                    `Profile saved! Generated ${AppState.activeRoutine.am.length} AM & ${AppState.activeRoutine.pm.length} PM conflict-free steps for ${AppState.userProfile.skinType} skin (${AppState.userProfile.budget}).`,
                    'success'
                );
                switchTab('tab-dashboard');
            });
        }
    }

    function syncWizardUIFromState() {
        const p = AppState.userProfile;
        if (!p) return;

        const syncCards = (containerId, activeVal) => {
            const container = document.getElementById(containerId);
            if (!container) return;
            container.querySelectorAll('.select-card').forEach(card => {
                card.classList.toggle('active', card.dataset.value === activeVal);
            });
        };

        const syncChips = (containerId, activeVals) => {
            const container = document.getElementById(containerId);
            if (!container) return;
            const list = activeVals || [];
            container.querySelectorAll('.chip-toggle').forEach(chip => {
                chip.classList.toggle('active', list.includes(chip.dataset.value));
            });
        };

        const syncField = (id, val) => {
            const el = document.getElementById(id);
            if (el && val) el.value = val;
        };

        syncCards('opt-skin-type', p.skinType);
        syncCards('opt-sensitivity', p.sensitivity);
        syncCards('opt-budget', p.budget);

        syncChips('opt-concerns', p.concerns);
        syncChips('opt-allergies', p.allergies);
        syncChips('opt-ethos', p.ethos);

        syncField('field-texture', p.texture);
        syncField('field-barrier', p.barrier);
        syncField('field-uv', p.uv);
        syncField('field-climate', p.climate);
        syncField('field-stress', p.stress);
        syncField('field-sleep', p.sleep);
    }

    function bindCardSelect(containerId, callback) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const cards = container.querySelectorAll('.select-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                cards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                callback(card.dataset.value);
                saveLocalStorage();
            });
        });
    }

    function bindChipToggle(containerId, callback) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const chips = container.querySelectorAll('.chip-toggle');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chip.classList.toggle('active');
                const selected = Array.from(container.querySelectorAll('.chip-toggle.active')).map(c => c.dataset.value);
                callback(selected);
                saveLocalStorage();
            });
        });
    }

    function updateWizardUI() {
        const step = AppState.currentStep;
        const fill = document.getElementById('wizard-progress-fill');
        if (fill) fill.style.width = `${step * 20}%`;

        document.querySelectorAll('.stepper-labels .step-lbl').forEach(item => {
            const itemStep = parseInt(item.dataset.step, 10);
            item.classList.toggle('active', itemStep <= step);
        });

        document.querySelectorAll('.wizard-step-pane').forEach((pane, idx) => {
            pane.classList.toggle('active', idx + 1 === step);
        });

        const prevBtn = document.getElementById('wizard-prev-btn');
        const nextBtn = document.getElementById('wizard-next-btn');
        const submitBtn = document.getElementById('wizard-submit-btn');

        if (prevBtn) prevBtn.disabled = (step === 1);
        if (step === 5) {
            if (nextBtn) nextBtn.classList.add('hidden');
            if (submitBtn) submitBtn.classList.remove('hidden');
        } else {
            if (nextBtn) nextBtn.classList.remove('hidden');
            if (submitBtn) submitBtn.classList.add('hidden');
        }
    }

    /* ======================================================================
       MODULE 2: DYNAMIC SKIN PROFILE DASHBOARD
       ====================================================================== */
    function renderDashboardMetrics() {
        const metrics = Engine.calculateDashboardMetrics(AppState.userProfile);

        const dashSummary = document.getElementById('dashboard-ai-summary');
        const dashBody = document.getElementById('dashboard-ai-body');
        if (dashSummary) dashSummary.textContent = metrics.summaryHeadline;
        if (dashBody) dashBody.textContent = metrics.summaryBody;

        const setMetric = (valId, barId, valText, widthPct) => {
            const vEl = document.getElementById(valId);
            const bEl = document.getElementById(barId);
            if (vEl) vEl.textContent = valText;
            if (bEl) bEl.style.width = `${widthPct}%`;
        };

        setMetric('val-hydration', 'bar-hydration', `${metrics.hydrationIndex}%`, metrics.hydrationIndex);
        setMetric('val-sensitivity', 'bar-sensitivity', metrics.sensitivityLabel, metrics.sensitivityScore);
        setMetric('val-phototype', 'bar-phototype', metrics.uvRiskLabel, metrics.uvRiskScore);
        setMetric('val-resilience', 'bar-resilience', `${metrics.barrierResilience} / 100`, metrics.barrierResilience);

        const needsList = document.getElementById('dashboard-needs-list');
        if (needsList) {
            needsList.innerHTML = metrics.directives.map(item => `
                <li>
                    <i data-lucide="check-circle-2"></i>
                    <span><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.detail)}</span>
                </li>
            `).join('');
        }
    }

    /* ======================================================================
       MODULE 3: DYNAMIC AM/PM ROUTINE BUILDER
       ====================================================================== */
    function bindRoutineToggles() {
        const btnAM = document.getElementById('btn-view-am');
        const btnPM = document.getElementById('btn-view-pm');
        const btnCycling = document.getElementById('btn-view-cycling');
        const btnRegen = document.getElementById('btn-regenerate-routine');

        const cardsWrapper = document.getElementById('routine-cards-wrapper');
        const cyclingWrapper = document.getElementById('cycling-calendar-wrapper');

        const setView = (view) => {
            AppState.routineView = view;
            if (btnAM) btnAM.classList.toggle('active', view === 'am');
            if (btnPM) btnPM.classList.toggle('active', view === 'pm');
            if (btnCycling) btnCycling.classList.toggle('active', view === 'cycling');
            if (cardsWrapper) cardsWrapper.classList.toggle('hidden', view === 'cycling');
            if (cyclingWrapper) cyclingWrapper.classList.toggle('hidden', view !== 'cycling');
            if (view === 'cycling') {
                renderSkinCycling();
            } else {
                renderRoutineCards();
            }
        };

        if (btnAM) btnAM.addEventListener('click', () => setView('am'));
        if (btnPM) btnPM.addEventListener('click', () => setView('pm'));
        if (btnCycling) btnCycling.addEventListener('click', () => setView('cycling'));

        if (btnRegen) {
            btnRegen.addEventListener('click', () => {
                AppState.activeRoutine = Engine.generateRoutine(AppState.userProfile);
                saveLocalStorage();
                renderRoutineCards();
                renderSkinCycling();
                renderRoutineConflictAudit();
                showToast(`Routine regenerated for ${AppState.userProfile.skinType} skin (${AppState.userProfile.budget}).`, 'success');
            });
        }
    }

    function renderRoutineCards() {
        const wrapper = document.getElementById('routine-cards-wrapper');
        if (!wrapper || !AppState.activeRoutine) return;

        const period = AppState.routineView === 'pm' ? 'pm' : 'am';
        const steps = AppState.activeRoutine[period] || [];
        const isRx = !!AppState.activeRoutine.isPrescriptionActive;

        let bannerHtml = '';
        if (isRx) {
            bannerHtml = `
                <div class="prescribed-routine-banner">
                    <div class="pr-banner-meta">
                        <div class="pr-banner-icon"><i data-lucide="shield-check"></i></div>
                        <div>
                            <strong>Clinical Prescription Active (${escapeHtml(AppState.activeRoutine.prescribedBy || 'Board-Certified MD')})</strong>
                            <p>Direct acids & harsh retinoids paused for 14-day barrier recovery. Prescribed Azelaic Acid 15% & Biomimetic Ceramide 3:1:1 Balm active.</p>
                        </div>
                    </div>
                    <button class="btn-outline-sm" onclick="window.revertToBaselineRoutine()">Revert to AI Baseline</button>
                </div>
            `;
        } else {
            const p = AppState.userProfile;
            bannerHtml = `
                <div class="routine-profile-pill-bar">
                    <span><i data-lucide="sparkles"></i> Dynamically generated for <strong>${escapeHtml(p.skinType)}</strong> skin • Sensitivity: <strong>${escapeHtml(p.sensitivity)}</strong> • Tier: <strong>${escapeHtml(p.budget)}</strong></span>
                    <span class="routine-safety-tag"><i data-lucide="shield-check"></i> 0% Active Clashes</span>
                </div>
            `;
        }

        if (steps.length === 0) {
            wrapper.innerHTML = bannerHtml + `
                <div class="routine-empty-box">
                    <p>No steps in your ${period.toUpperCase()} routine yet.</p>
                    <button class="btn-dark" onclick="window.revertToBaselineRoutine()">Generate Recommended Steps</button>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();
            return;
        }

        wrapper.innerHTML = bannerHtml + steps.map(s => {
            const isExpanded = !!AppState.expandedStepIds[s.id];
            const onShelf = AppState.pantryShelf.some(item => item.name.toLowerCase() === s.prod.toLowerCase());
            return `
                <div class="routine-step-card ${s.isPrescription && s.freq.includes('Rx Active') ? 'active-treatment-step' : ''}">
                    <div class="step-order-badge">${escapeHtml(s.order)}</div>
                    <div class="step-main-info">
                        <div class="step-cat-tag">${escapeHtml(s.category)} ${s.price ? `• ${escapeHtml(s.price)}` : ''}</div>
                        <div class="step-prod-title">${escapeHtml(s.prod)}</div>
                        <div class="step-actives-text">Key Actives: ${escapeHtml(s.actives)}</div>
                        ${isExpanded ? `
                            <div class="step-rationale-drawer">
                                <strong>Clinical Rationale:</strong> ${escapeHtml(s.why)}
                            </div>
                        ` : ''}
                    </div>
                    <div class="step-right-actions">
                        <div class="step-freq-badge">${escapeHtml(s.freq)}</div>
                        <div class="step-btn-row">
                            <button class="btn-expander ${isExpanded ? 'active' : ''}" onclick="window.toggleRoutineRationale('${escapeHtml(s.id)}')">
                                <i data-lucide="${isExpanded ? 'chevron-up' : 'info'}"></i> ${isExpanded ? 'Hide Rationale' : 'Why this step?'}
                            </button>
                            <button class="btn-outline-xs" onclick="window.addRoutineStepToShelf('${period}', '${escapeHtml(s.id)}')" ${onShelf ? 'disabled' : ''}>
                                ${onShelf ? '✓ On Shelf' : '+ Shelf'}
                            </button>
                            <button class="btn-icon-danger" title="Remove step" onclick="window.removeRoutineStep('${period}', '${escapeHtml(s.id)}')">
                                <i data-lucide="trash-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (window.lucide) window.lucide.createIcons();
    }

    function toggleRoutineRationale(stepId) {
        AppState.expandedStepIds[stepId] = !AppState.expandedStepIds[stepId];
        renderRoutineCards();
    }

    function removeRoutineStep(period, stepId) {
        const list = AppState.activeRoutine[period] || [];
        AppState.activeRoutine[period] = list
            .filter(s => s.id !== stepId)
            .map((s, idx) => Object.assign({}, s, { order: String(idx + 1).padStart(2, '0') }));
        saveLocalStorage();
        renderRoutineCards();
        renderRoutineConflictAudit();
        showToast(`Removed step from ${period.toUpperCase()} routine.`, 'info');
    }

    function addRoutineStepToShelf(period, stepId) {
        const step = (AppState.activeRoutine[period] || []).find(s => s.id === stepId);
        if (!step) return;

        const existing = AppState.pantryShelf.some(item => item.name.toLowerCase() === step.prod.toLowerCase());
        if (existing) {
            showToast(`${step.prod} is already on your Pantry Shelf.`, 'info');
            return;
        }

        const matchedProduct = Engine.PRODUCT_DATABASE.find(p => p.id === step.productId);
        const category = matchedProduct
            ? matchedProduct.category
            : step.category.includes('SPF') || step.category.includes('PHOTO')
                ? 'SPF'
                : step.category.includes('CLEANS')
                    ? 'Cleanser'
                    : step.category.includes('MOISTUR') || step.category.includes('LIPID') || step.category.includes('BARRIER')
                        ? 'Moisturizer'
                        : 'Serum';

        AppState.pantryShelf.unshift({
            id: 'pantry-' + Date.now(),
            name: step.prod,
            brand: step.brand || '',
            category,
            openedDate: new Date().toISOString().split('T')[0],
            paoMonths: matchedProduct ? matchedProduct.paoMonths : 6
        });

        saveLocalStorage();
        renderRoutineCards();
        renderShelfGrid();
        renderHomeLiveWidgets();
        showToast(`Added "${step.prod}" to your Pantry Shelf with live PAO tracking!`, 'success');
    }

    function renderSkinCycling() {
        const grid = document.querySelector('#cycling-calendar-wrapper .cycling-grid');
        if (!grid) return;

        const isRx = !!(AppState.activeRoutine && AppState.activeRoutine.isPrescriptionActive);
        const isHighSens = AppState.userProfile.sensitivity === 'High / Rosacea' || AppState.userProfile.barrier.includes('Inflamed');

        if (isRx || isHighSens) {
            grid.innerHTML = `
                <div class="cycling-card night-1">
                    <span class="cycling-num">NIGHT 01</span>
                    <h4>Gentle Anti-Inflammatory</h4>
                    <p class="card-active-text">Azelaic Acid 15% + Ceramide 3:1:1 Balm</p>
                    <span class="cycling-goal">Goal: Calm erythema & clear pores without acid stripping.</span>
                </div>
                <div class="cycling-card night-2">
                    <span class="cycling-num">NIGHT 02</span>
                    <h4>Lipid Barrier Cushion</h4>
                    <p class="card-active-text">Physiological Cleanser + Squalane & Ceramides</p>
                    <span class="cycling-goal">Goal: Rebuild stratum corneum lipid mortar.</span>
                </div>
                <div class="cycling-card night-3">
                    <span class="cycling-num">NIGHT 03</span>
                    <h4>Gentle Anti-Inflammatory</h4>
                    <p class="card-active-text">Azelaic Acid 15% + Hyaluronic Acid</p>
                    <span class="cycling-goal">Goal: Suppress redness & prevent micro-comedones.</span>
                </div>
                <div class="cycling-card night-4">
                    <span class="cycling-num">NIGHT 04</span>
                    <h4>Deep Occlusive Recovery</h4>
                    <p class="card-active-text">Biomimetic Ceramide 3:1:1 + Panthenol 5%</p>
                    <span class="cycling-goal">Goal: Halt TEWL overnight & soothe reactivity.</span>
                </div>
            `;
        } else {
            const pmActive = (AppState.activeRoutine.pm && AppState.activeRoutine.pm[1])
                ? AppState.activeRoutine.pm[1].prod
                : '2% BHA Salicylic Acid';
            const pmMoist = (AppState.activeRoutine.pm && AppState.activeRoutine.pm[2])
                ? AppState.activeRoutine.pm[2].prod
                : 'Ceramide Barrier Cream';

            grid.innerHTML = `
                <div class="cycling-card night-1">
                    <span class="cycling-num">NIGHT 01</span>
                    <h4>Exfoliation / Active Night</h4>
                    <p class="card-active-text">${escapeHtml(pmActive)}</p>
                    <span class="cycling-goal">Goal: Unclog pores & refine texture without acid-retinoid overlap.</span>
                </div>
                <div class="cycling-card night-2">
                    <span class="cycling-num">NIGHT 02</span>
                    <h4>Cellular Turnover Night</h4>
                    <p class="card-active-text">Buffered Retinoid / Azelaic + ${escapeHtml(pmMoist)}</p>
                    <span class="cycling-goal">Goal: Support collagen synthesis & even pigment safely.</span>
                </div>
                <div class="cycling-card night-3">
                    <span class="cycling-num">NIGHT 03</span>
                    <h4>Recovery Night #1</h4>
                    <p class="card-active-text">Gentle Cleanser + Humectants + ${escapeHtml(pmMoist)}</p>
                    <span class="cycling-goal">Goal: Deep hydration & lipid mantle repair.</span>
                </div>
                <div class="cycling-card night-4">
                    <span class="cycling-num">NIGHT 04</span>
                    <h4>Recovery Night #2</h4>
                    <p class="card-active-text">Barrier Lipid Seal (Ceramides & Squalane)</p>
                    <span class="cycling-goal">Goal: Lock in moisture & optimize skin microbiome.</span>
                </div>
            `;
        }
    }

    /* ======================================================================
       MODULE 4: INGREDIENT CONFLICT MATRIX & ACTIVE ROUTINE AUDIT
       ====================================================================== */
    function bindConflictChecker() {
        const selectA = document.getElementById('select-ing-a');
        const selectB = document.getElementById('select-ing-b');
        if (!selectA || !selectB) return;

        selectA.addEventListener('change', evaluateConflict);
        selectB.addEventListener('change', evaluateConflict);

        window.setConflictPair = function (a, b) {
            selectA.value = a;
            selectB.value = b;
            evaluateConflict();
        };

        evaluateConflict();
    }

    function evaluateConflict() {
        const selectA = document.getElementById('select-ing-a');
        const selectB = document.getElementById('select-ing-b');
        if (!selectA || !selectB) return;

        const result = Engine.checkIngredientConflict(selectA.value, selectB.value);

        const card = document.getElementById('conflict-result-card');
        const badge = document.getElementById('conflict-badge');
        const title = document.getElementById('conflict-title');
        const desc = document.getElementById('conflict-desc');
        const timing = document.getElementById('conflict-timing');
        const score = document.getElementById('conflict-score');

        if (!card) return;

        title.textContent = `${result.ingredientA} + ${result.ingredientB}`;
        score.textContent = result.scoreLabel;
        desc.textContent = result.description;
        timing.innerHTML = `<strong>Timing Protocol:</strong> ${escapeHtml(result.timingProtocol)}`;

        if (result.severity === 'conflict') {
            card.className = 'compatibility-result-card red-conflict';
            badge.className = 'status-badge-chip red';
            badge.innerHTML = `<i data-lucide="alert-circle"></i> ${escapeHtml(result.badgeLabel)}`;
        } else if (result.severity === 'caution') {
            card.className = 'compatibility-result-card yellow-caution';
            badge.className = 'status-badge-chip yellow';
            badge.innerHTML = `<i data-lucide="alert-triangle"></i> ${escapeHtml(result.badgeLabel)}`;
        } else {
            card.className = 'compatibility-result-card green-synergy';
            badge.className = 'status-badge-chip sage';
            badge.innerHTML = `<i data-lucide="sparkles"></i> ${escapeHtml(result.badgeLabel)}`;
        }

        if (window.lucide) window.lucide.createIcons();
    }

    function renderRoutineConflictAudit() {
        const box = document.getElementById('routine-conflict-audit-box');
        if (!box || !AppState.activeRoutine) return;

        const audits = Engine.auditRoutineConflicts(AppState.activeRoutine);
        if (audits.length === 0) {
            box.innerHTML = `
                <div class="audit-status-row safe">
                    <i data-lucide="shield-check"></i>
                    <div>
                        <strong>Active Routine Chemical Audit: 0 Conflicts Detected</strong>
                        <p>Your current ${AppState.activeRoutine.am.length} AM & ${AppState.activeRoutine.pm.length} PM routine steps are chemically harmonious and pH-compatible.</p>
                    </div>
                </div>
            `;
        } else {
            box.innerHTML = `
                <div class="audit-status-row warn">
                    <i data-lucide="alert-triangle"></i>
                    <div>
                        <strong>Active Routine Audit: ${audits.length} Interaction Alert(s)</strong>
                        <ul class="audit-list">
                            ${audits.map(a => `
                                <li>
                                    <strong>[${a.period}] ${escapeHtml(a.stepA)} + ${escapeHtml(a.stepB)}:</strong>
                                    ${escapeHtml(a.result.badgeLabel)} — ${escapeHtml(a.result.timingProtocol)}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            `;
        }
        if (window.lucide) window.lucide.createIcons();
    }

    /* ======================================================================
       MODULE 5: REAL DETERMINISTIC INCI PARSER
       ====================================================================== */
    function bindINCIDecoder() {
        const parseBtn = document.getElementById('btn-parse-inci');
        if (!parseBtn) return;

        parseBtn.addEventListener('click', parseINCI);

        window.loadPresetINCI = function (presetKey) {
            const textarea = document.getElementById('inci-text-input');
            if (!textarea) return;

            if (presetKey === 'comedogenic') {
                textarea.value = 'Aqua, Glycerin, Niacinamide, Parfum, Isopropyl Myristate, Cocos Nucifera (Coconut) Oil, Ceramide NP, Limonene';
            } else if (presetKey === 'cerave') {
                textarea.value = 'Water, Glycerin, Cetearyl Alcohol, Peg-40 Stearate, Stearyl Alcohol, Potassium Phosphate, Ceramide NP, Ceramide AP, Ceramide EOP, Carbomer, Niacinamide, Sodium Lauroyl Lactylate, Cholesterol, Phenoxyethanol, Disodium EDTA, Tocopherol, Phytosphingosine, Xanthan Gum, Ethylhexylglycerin';
            } else if (presetKey === 'paulas') {
                textarea.value = 'Water (Aqua), Methylpropanediol, Butylene Glycol, Salicylic Acid, Polysorbate 20, Camellia Oleifera (Green Tea) Leaf Extract, Sodium Hydroxide, Tetrasodium EDTA';
            } else if (presetKey === 'ordinary') {
                textarea.value = 'Aqua (Water), Niacinamide, Pentylene Glycol, Zinc PCA, Dimethyl Isosorbide, Tamarindus Indica Seed Gum, Xanthan Gum, Isoceteth-20, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin';
            }
            parseINCI();
        };
    }

    function parseINCI() {
        const textarea = document.getElementById('inci-text-input');
        const wrapper = document.getElementById('inci-results-wrapper');
        const verdictBanner = document.getElementById('inci-verdict-banner');
        if (!textarea || !wrapper) return;

        const raw = textarea.value.trim();
        if (!raw) {
            showToast('Please paste a comma-separated INCI ingredient list first.', 'warn');
            textarea.focus();
            return;
        }

        const analysis = Engine.parseINCIList(raw);

        if (verdictBanner) {
            const toneClass = analysis.safetyScore >= 80 ? 'safe' : (analysis.safetyScore >= 55 ? 'warn' : 'risk');
            verdictBanner.className = `inci-verdict-banner ${toneClass}`;
            verdictBanner.innerHTML = `
                <div class="inci-verdict-left">
                    <span class="inci-score-pill">${analysis.safetyScore}/100 Safety</span>
                    <div>
                        <strong>${escapeHtml(analysis.verdict)}</strong>
                        <p>Parsed ${analysis.totalCount} total ingredients: ${analysis.comedogenicFlags.length} comedogenic (3–5), ${analysis.allergenFlags.length} fragrance/allergens, ${analysis.beneficialActives.length + analysis.barrierLipids.length} beneficial actives & lipids.</p>
                    </div>
                </div>
            `;
        }

        const renderTags = (list, emptyText, tagClass, showRating) => {
            if (!list || list.length === 0) {
                return `<span class="ing-tag ing-tag-muted">${escapeHtml(emptyText)}</span>`;
            }
            return list.map(item => `
                <span class="ing-tag ${tagClass}" title="${escapeHtml(item.note)}">
                    ${showRating ? `⚠️ ${escapeHtml(item.raw)} <strong>(${item.comedogenicRating}/5)</strong>` : escapeHtml(item.raw)}
                </span>
            `).join('');
        };

        const comEl = document.getElementById('cat-comedogenic-tags');
        const riskEl = document.getElementById('cat-risks-tags');
        const actEl = document.getElementById('cat-actives-tags');
        const barEl = document.getElementById('cat-barrier-tags');
        const humEl = document.getElementById('cat-humectants-tags');

        if (comEl) comEl.innerHTML = renderTags(analysis.comedogenicFlags, '0 Comedogenic Flags (Non-Comedogenic)', 'risk-high', true);
        if (riskEl) riskEl.innerHTML = renderTags(analysis.allergenFlags, 'Clean (0 Fragrance / Allergens)', 'risk-high', false);
        if (actEl) actEl.innerHTML = renderTags(analysis.beneficialActives, 'None detected', 'active-good', false);
        if (barEl) barEl.innerHTML = renderTags(analysis.barrierLipids, 'None detected', 'barrier-good', false);
        if (humEl) humEl.innerHTML = renderTags(analysis.humectants, 'None detected', '', false);

        wrapper.classList.remove('hidden');
        if (window.lucide) window.lucide.createIcons();
    }

    /* ======================================================================
       MODULE 6: PRODUCT MATCH CATALOG (Dynamic Scoring + Real Add Actions)
       ====================================================================== */
    function bindCatalogFilters() {
        const searchInput = document.getElementById('catalog-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                AppState.catalogSearchQuery = e.target.value.toLowerCase();
                renderCatalogGrid();
            });
        }

        document.querySelectorAll('[data-filter-budget]').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('[data-filter-budget]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                AppState.catalogFilterBudget = btn.dataset.filterBudget;
                renderCatalogGrid();
            });
        });

        document.querySelectorAll('[data-filter-texture]').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('[data-filter-texture]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                AppState.catalogFilterTexture = btn.dataset.filterTexture;
                renderCatalogGrid();
            });
        });
    }

    function renderCatalogGrid() {
        const grid = document.getElementById('catalog-grid-wrapper');
        if (!grid) return;

        const scoredProducts = Engine.PRODUCT_DATABASE.map(p => ({
            product: p,
            matchScore: Engine.scoreProductForProfile(p, AppState.userProfile),
            isSafe: Engine.isProductSafeForProfile(p, AppState.userProfile)
        }));

        const filtered = scoredProducts
            .filter(({ product: p }) => {
                const matchBudget = (AppState.catalogFilterBudget === 'all' || p.budget === AppState.catalogFilterBudget);
                const matchCat = (AppState.catalogFilterTexture === 'all' || p.category === AppState.catalogFilterTexture);
                const q = AppState.catalogSearchQuery;
                const matchSearch = !q ||
                    p.name.toLowerCase().includes(q) ||
                    p.actives.toLowerCase().includes(q) ||
                    p.brand.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q);
                return matchBudget && matchCat && matchSearch;
            })
            .sort((a, b) => b.matchScore - a.matchScore);

        if (filtered.length === 0) {
            grid.innerHTML = '<p class="no-results">No clinical products matched your exact filter criteria.</p>';
            return;
        }

        grid.innerHTML = filtered.map(({ product: p, matchScore, isSafe }) => {
            const fullName = `${p.brand} ${p.name}`;
            const onShelf = AppState.pantryShelf.some(item => item.name.toLowerCase() === fullName.toLowerCase());
            return `
                <div class="product-card ${!isSafe ? 'product-card-caution' : ''}">
                    <div>
                        <div class="prod-top-badges">
                            <span class="prod-match-badge ${!isSafe ? 'warn' : ''}">${matchScore}% Profile Match</span>
                            <span class="prod-cat-pill">${escapeHtml(p.category)} • ${escapeHtml(p.budget.split(' ')[0])}</span>
                        </div>
                        <div class="prod-brand">${escapeHtml(p.brand)}</div>
                        <div class="prod-title">${escapeHtml(p.name)}</div>
                        <div class="prod-actives">Actives: ${escapeHtml(p.actives)}</div>
                        ${!isSafe ? `<div class="prod-safety-flag">⚠️ Contains fragrance/oils or strong active outside your current sensitivity profile</div>` : ''}
                    </div>
                    <div class="prod-footer">
                        <div class="prod-price">${escapeHtml(p.price)}</div>
                        <div class="prod-card-actions">
                            <button class="btn-outline-xs" onclick="window.addCatalogProductToRoutine('${p.id}', 'am')" title="Add to AM Routine">+ AM</button>
                            <button class="btn-outline-xs" onclick="window.addCatalogProductToRoutine('${p.id}', 'pm')" title="Add to PM Routine">+ PM</button>
                            <button class="btn-outline-sm ${onShelf ? 'active-added' : ''}" onclick="window.addCatalogProductToShelf('${p.id}')" ${onShelf ? 'disabled' : ''}>
                                ${onShelf ? '✓ On Shelf' : '+ Shelf'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (window.lucide) window.lucide.createIcons();
    }

    function addCatalogProductToShelf(productId) {
        const p = Engine.PRODUCT_DATABASE.find(item => item.id === productId);
        if (!p) return;

        const fullName = `${p.brand} ${p.name}`;
        if (AppState.pantryShelf.some(item => item.name.toLowerCase() === fullName.toLowerCase())) {
            showToast(`${fullName} is already on your Pantry Shelf.`, 'info');
            return;
        }

        AppState.pantryShelf.unshift({
            id: 'pantry-' + Date.now(),
            name: fullName,
            brand: p.brand,
            category: p.category,
            openedDate: new Date().toISOString().split('T')[0],
            paoMonths: p.paoMonths || 12
        });

        saveLocalStorage();
        renderCatalogGrid();
        renderShelfGrid();
        renderHomeLiveWidgets();
        showToast(`Added "${fullName}" to your Pantry Shelf (${p.paoMonths}M PAO countdown started).`, 'success');
    }

    function addCatalogProductToRoutine(productId, period) {
        const p = Engine.PRODUCT_DATABASE.find(item => item.id === productId);
        if (!p || !AppState.activeRoutine) return;

        const list = AppState.activeRoutine[period] || [];
        const fullName = `${p.brand} ${p.name}`;

        if (list.some(s => s.prod.toLowerCase() === fullName.toLowerCase())) {
            showToast(`${fullName} is already in your ${period.toUpperCase()} routine.`, 'info');
            return;
        }

        list.push({
            id: `${period}-cat-${Date.now()}`,
            order: String(list.length + 1).padStart(2, '0'),
            category: p.category.toUpperCase(),
            productId: p.id,
            brand: p.brand,
            prod: fullName,
            actives: p.actives,
            freq: `Daily ${period.toUpperCase()}`,
            price: p.price,
            why: `${p.desc} ${p.usageTip}`
        });

        AppState.activeRoutine[period] = list;
        saveLocalStorage();
        renderRoutineCards();
        renderRoutineConflictAudit();

        // Check immediately for newly introduced conflict!
        const audits = Engine.auditRoutineConflicts(AppState.activeRoutine).filter(a => a.period === period.toUpperCase());
        if (audits.length > 0) {
            showToast(`Added to ${period.toUpperCase()} routine — ⚠️ ${audits.length} ingredient conflict flagged in Module 04!`, 'warn');
        } else {
            showToast(`Added "${fullName}" to your ${period.toUpperCase()} routine.`, 'success');
        }
    }

    /* ======================================================================
       MODULE 7: PROGRESS TRACKER & SKIN JOURNAL
       ====================================================================== */
    function bindJournalEvents() {
        const sliderB = document.getElementById('slider-breakouts');
        const sliderR = document.getElementById('slider-redness');
        const sliderH = document.getElementById('slider-dryness');
        const saveBtn = document.getElementById('btn-save-journal');

        if (sliderB) {
            sliderB.addEventListener('input', (e) => {
                const el = document.getElementById('val-slider-breakout');
                if (el) el.textContent = e.target.value;
            });
        }
        if (sliderR) {
            sliderR.addEventListener('input', (e) => {
                const el = document.getElementById('val-slider-redness');
                if (el) el.textContent = e.target.value;
            });
        }
        if (sliderH) {
            sliderH.addEventListener('input', (e) => {
                const el = document.getElementById('val-slider-dryness');
                if (el) el.textContent = e.target.value;
            });
        }

        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                const weekEl = document.getElementById('journal-week-select');
                const notesEl = document.getElementById('journal-notes');
                const week = weekEl ? weekEl.value : `Week ${AppState.journalLogs.length + 1}`;
                const notes = (notesEl && notesEl.value.trim()) ? notesEl.value.trim() : 'Weekly barrier check-in recorded.';
                const acneScore = parseInt(sliderB.value, 10);
                const rednessScore = parseInt(sliderR.value, 10);
                const hydrationScore = parseInt(sliderH.value, 10);

                AppState.journalLogs.push({
                    id: 'log-' + Date.now(),
                    week,
                    date: new Date().toISOString().split('T')[0],
                    acneScore,
                    rednessScore,
                    hydrationScore,
                    notes
                });

                if (notesEl) notesEl.value = '';
                saveLocalStorage();
                renderJournalChart();
                renderHomeLiveWidgets();
                showToast(`Saved skin check-in log for ${week}!`, 'success');
            });
        }
    }

    function deleteJournalLog(logId) {
        AppState.journalLogs = AppState.journalLogs.filter(l => l.id !== logId);
        saveLocalStorage();
        renderJournalChart();
        renderHomeLiveWidgets();
        showToast('Journal entry deleted.', 'info');
    }

    function renderJournalChart() {
        const canvas = document.getElementById('skin-progress-chart');
        if (canvas && window.Chart) {
            if (AppState.chartInstance) {
                AppState.chartInstance.destroy();
            }

            const labels = AppState.journalLogs.map(l => l.week);
            const acneData = AppState.journalLogs.map(l => l.acneScore);
            const rednessData = AppState.journalLogs.map(l => l.rednessScore);
            const hydrationData = AppState.journalLogs.map(l => l.hydrationScore);

            AppState.chartInstance = new window.Chart(canvas, {
                type: 'line',
                data: {
                    labels,
                    datasets: [
                        {
                            label: 'Hydration Score (0-10)',
                            data: hydrationData,
                            borderColor: '#5B7C68',
                            backgroundColor: 'rgba(91, 124, 104, 0.10)',
                            fill: true,
                            tension: 0.32
                        },
                        {
                            label: 'Active Breakouts (0-10)',
                            data: acneData,
                            borderColor: '#B05555',
                            backgroundColor: 'rgba(176, 85, 85, 0.08)',
                            fill: true,
                            tension: 0.32
                        },
                        {
                            label: 'Redness Level (0-10)',
                            data: rednessData,
                            borderColor: '#A86D6B',
                            backgroundColor: 'rgba(168, 109, 107, 0.08)',
                            fill: true,
                            tension: 0.32
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: { min: 0, max: 10 }
                    }
                }
            });
        }

        renderJournalLogsList();
    }

    function renderJournalLogsList() {
        const historyEl = document.getElementById('journal-logs-history');
        if (!historyEl) return;

        if (AppState.journalLogs.length === 0) {
            historyEl.innerHTML = '<span class="micro-label" style="margin-bottom:8px; display:block;">LOG HISTORY</span><p style="color:var(--text-muted); font-size:0.88rem;">No check-ins logged yet.</p>';
            return;
        }

        historyEl.innerHTML =
            '<span class="micro-label" style="margin-bottom: 8px; display:block;">LOG HISTORY</span>' +
            AppState.journalLogs.slice().reverse().map(l => `
                <div class="history-item">
                    <div class="history-item-top">
                        <div>
                            <span class="hist-week">${escapeHtml(l.week)}</span>
                            <span class="hist-date">${escapeHtml(l.date || '')}</span>
                        </div>
                        <button class="btn-icon-danger" title="Delete log entry" onclick="window.deleteJournalLog('${escapeHtml(l.id)}')">
                            <i data-lucide="trash-2"></i>
                        </button>
                    </div>
                    <div class="hist-metrics">Acne: <strong>${l.acneScore}</strong> | Redness: <strong>${l.rednessScore}</strong> | Hydration: <strong>${l.hydrationScore}/10</strong></div>
                    <div class="hist-note">"${escapeHtml(l.notes)}"</div>
                </div>
            `).join('');

        if (window.lucide) window.lucide.createIcons();
    }

    /* ======================================================================
       MODULE 8: PANTRY SHELF WITH LIVE PAO EXPIRATION COUNTDOWNS
       ====================================================================== */
    function bindShelfEvents() {
        const addBtn = document.getElementById('btn-add-pantry-modal');
        const modal = document.getElementById('add-shelf-modal');
        const closeBtn = document.getElementById('close-shelf-modal-btn');
        const submitBtn = document.getElementById('submit-add-shelf-btn');

        if (addBtn && modal) {
            addBtn.addEventListener('click', () => {
                const dateEl = document.getElementById('shelf-modal-opened');
                if (dateEl && !dateEl.value) {
                    dateEl.value = new Date().toISOString().split('T')[0];
                }
                modal.classList.remove('hidden');
            });
        }
        if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

        if (submitBtn && modal) {
            submitBtn.addEventListener('click', () => {
                const nameEl = document.getElementById('shelf-modal-name');
                const catEl = document.getElementById('shelf-modal-category');
                const openedEl = document.getElementById('shelf-modal-opened');
                const paoEl = document.getElementById('shelf-modal-pao');

                const name = (nameEl && nameEl.value.trim()) ? nameEl.value.trim() : '';
                if (!name) {
                    showToast('Please enter a product name before saving.', 'warn');
                    if (nameEl) nameEl.focus();
                    return;
                }

                const category = catEl ? catEl.value : 'Serum';
                const openedDate = (openedEl && openedEl.value) ? openedEl.value : new Date().toISOString().split('T')[0];
                const paoMonths = parseInt(paoEl ? paoEl.value : '6', 10);

                AppState.pantryShelf.unshift({
                    id: 'pantry-' + Date.now(),
                    name,
                    category,
                    openedDate,
                    paoMonths
                });

                if (nameEl) nameEl.value = '';
                saveLocalStorage();
                renderShelfGrid();
                renderHomeLiveWidgets();
                renderCatalogGrid();
                renderRoutineCards();
                modal.classList.add('hidden');
                showToast(`Added "${name}" to your Pantry Shelf!`, 'success');
            });
        }
    }

    function removePantryItem(id) {
        const target = AppState.pantryShelf.find(i => i.id === id);
        AppState.pantryShelf = AppState.pantryShelf.filter(i => i.id !== id);
        saveLocalStorage();
        renderShelfGrid();
        renderHomeLiveWidgets();
        renderCatalogGrid();
        renderRoutineCards();
        showToast(target ? `Removed "${target.name}" from your Pantry Shelf.` : 'Removed item from Pantry Shelf.', 'info');
    }

    function renderShelfGrid() {
        const grid = document.getElementById('shelf-items-wrapper');
        if (!grid) return;

        let expiringCount = 0;

        if (AppState.pantryShelf.length === 0) {
            grid.innerHTML = `<p style="color:var(--text-muted); padding:20px;">Your cosmetic shelf is empty. Click "+ Add Product to Shelf" or add products from the Match Catalog.</p>`;
        } else {
            grid.innerHTML = AppState.pantryShelf.map(item => {
                const pao = Engine.calculatePAOStatus(item.openedDate, item.paoMonths);
                if (pao.status === 'warn' || pao.status === 'expired') expiringCount++;

                const badgeClass = pao.status === 'expired' ? 'expired' : pao.status;
                return `
                    <div class="shelf-card shelf-card-${badgeClass}">
                        <div class="shelf-card-top">
                            <span class="shelf-pao-badge ${badgeClass}">${item.paoMonths}M PAO • ${escapeHtml(pao.label)}</span>
                        </div>
                        <div class="shelf-prod-cat">${escapeHtml(item.category)}</div>
                        <div class="shelf-prod-title">${escapeHtml(item.name)}</div>
                        <div class="shelf-dates-meta">
                            <span>Opened: ${escapeHtml(item.openedDate)}</span>
                            <span>Expires: ${escapeHtml(pao.expiryDate)}</span>
                        </div>
                        <div class="pao-progress-track" title="${pao.percentRemaining}% potency window remaining">
                            <div class="pao-progress-fill ${badgeClass}" style="width: ${pao.percentRemaining}%;"></div>
                        </div>
                        <button class="btn-outline-sm" onclick="window.removePantryItem('${escapeHtml(item.id)}')">
                            <i data-lucide="trash-2"></i> Remove
                        </button>
                    </div>
                `;
            }).join('');
        }

        const totalEl = document.getElementById('shelf-count-total');
        const expEl = document.getElementById('shelf-count-expiring');
        if (totalEl) totalEl.textContent = AppState.pantryShelf.length;
        if (expEl) expEl.textContent = expiringCount;
        if (window.lucide) window.lucide.createIcons();
    }

    /* ======================================================================
       AI CHAT ASSISTANT DRAWER (Context-Aware)
       ====================================================================== */
    function bindChatDrawer() {
        const openBtn = document.getElementById('open-ai-chat-btn');
        const closeBtn = document.getElementById('close-ai-chat-btn');
        const drawer = document.getElementById('ai-chat-drawer');
        const chatForm = document.getElementById('chat-form');

        if (openBtn && drawer) openBtn.addEventListener('click', () => drawer.classList.add('open'));
        if (closeBtn && drawer) closeBtn.addEventListener('click', () => drawer.classList.remove('open'));

        window.sendQuickPrompt = function (promptText) {
            if (drawer) drawer.classList.add('open');
            appendChatMessage(promptText, 'user');
            generateBotReply(promptText);
        };

        if (chatForm) {
            chatForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = document.getElementById('chat-input');
                const val = input.value.trim();
                if (!val) return;
                appendChatMessage(val, 'user');
                input.value = '';
                generateBotReply(val);
            });
        }
    }

    function appendChatMessage(msg, sender) {
        const container = document.getElementById('chat-messages-container');
        if (!container) return;
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;
        bubble.innerHTML = `<div class="bubble-content">${escapeHtml(msg)}</div>`;
        container.appendChild(bubble);
        container.scrollTop = container.scrollHeight;
    }

    function generateBotReply(prompt) {
        setTimeout(() => {
            const p = AppState.userProfile;
            const lower = prompt.toLowerCase();
            let reply = `For your ${p.skinType} skin (${p.sensitivity} sensitivity, ${p.budget} tier), I recommend keeping your pH 5.5 cleanser paired with ceramide barrier replenishment.`;

            if (lower.includes('vitamin c') && (lower.includes('copper') || lower.includes('benzoyl'))) {
                const res = Engine.checkIngredientConflict('Pure Vitamin C (L-Ascorbic Acid)', lower.includes('copper') ? 'Copper Peptides' : 'Benzoyl Peroxide');
                reply = `${res.badgeLabel}: ${res.description} ${res.timingProtocol}`;
            } else if (lower.includes('retinol') && (lower.includes('glycolic') || lower.includes('salicylic') || lower.includes('aha') || lower.includes('bha'))) {
                const res = Engine.checkIngredientConflict('Retinol', 'Glycolic Acid');
                reply = `${res.badgeLabel}: ${res.description} ${res.timingProtocol}`;
            } else if (lower.includes('niacinamide') && (lower.includes('hyaluronic') || lower.includes('ceramide'))) {
                const res = Engine.checkIngredientConflict('Niacinamide', 'Ceramides');
                reply = `${res.badgeLabel}: ${res.description} ${res.timingProtocol}`;
            } else if (lower.includes('niacinamide') && lower.includes('vitamin c')) {
                reply = 'Modern stabilized Niacinamide (pH 5-6) can safely be layered with Vitamin C. If you have moderate/high sensitivity, apply Vitamin C in AM and Niacinamide in PM or wait 10 minutes between layers.';
            } else if (lower.includes('peeling') || lower.includes('retinol')) {
                reply = `Retinoid peeling means your ${p.barrier} barrier needs buffering. Switch to 2x weekly using the Sandwich Method (Moisturizer -> Retinol -> Ceramide Balm) and pause all AHA/BHA acids for 7 days.`;
            } else if (lower.includes('spf') || lower.includes('sunscreen')) {
                const spfStep = (AppState.activeRoutine.am || []).find(s => s.category.includes('PHOTO') || s.category.includes('SPF'));
                reply = spfStep
                    ? `Your currently matched daily photoprotection is ${spfStep.prod} (${spfStep.actives}). Apply two finger lengths every morning.`
                    : 'Try La Roche-Posay Anthelios Mineral Tinted SPF 50 or EltaMD UV Clear SPF 46 for fragrance-free, non-comedogenic protection.';
            } else if (lower.includes('expir') || lower.includes('shelf') || lower.includes('pantry')) {
                const warnItems = AppState.pantryShelf.filter(i => Engine.calculatePAOStatus(i.openedDate, i.paoMonths).status !== 'ok');
                reply = warnItems.length > 0
                    ? `You have ${warnItems.length} product(s) nearing or past PAO expiration on your Pantry Shelf: ${warnItems.map(w => w.name).join(', ')}. Check Module 08 for live countdowns.`
                    : `All ${AppState.pantryShelf.length} products on your Pantry Shelf are currently fresh and within their active PAO potency windows!`;
            } else if (lower.includes('routine')) {
                const amList = (AppState.activeRoutine.am || []).map(s => s.prod).join(' -> ');
                reply = `Your active AM routine (${AppState.activeRoutine.am.length} steps): ${amList}. Open Module 03 to inspect PM steps or clinical rationales.`;
            }

            appendChatMessage(reply, 'bot');
        }, 450);
    }

    /* ======================================================================
       MODALS
       ====================================================================== */
    function bindModals() {
        const discBtn = document.getElementById('disclaimer-btn');
        const discModal = document.getElementById('disclaimer-modal');
        const closeDisc = document.getElementById('close-disclaimer-btn');
        const confirmDisc = document.getElementById('confirm-disclaimer-btn');

        if (discBtn && discModal) discBtn.addEventListener('click', () => discModal.classList.remove('hidden'));
        if (closeDisc && discModal) closeDisc.addEventListener('click', () => discModal.classList.add('hidden'));
        if (confirmDisc && discModal) confirmDisc.addEventListener('click', () => discModal.classList.add('hidden'));
    }

    /* ======================================================================
       MODULE 9: LIVE DERMATOLOGIST VIDEO CONSULTATION & PRESCRIPTION FLOW
       ====================================================================== */
    function initTelehealthModule() {
        updateTelehealthTimeDisplay();
        syncTelehealthDossier();
        renderTelehealthChat();
        applyDoctorSelectionUI(AppState.telehealth.selectedDoctor);
        renderAppointmentsHistory();

        setInterval(updateTelehealthTimeDisplay, 30000);
    }

    function updateTelehealthTimeDisplay() {
        const timeEl = document.getElementById('telehealth-current-time');
        if (!timeEl) return;
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        timeEl.textContent = `${timeStr} (Local Clinical Time)`;
    }

    function syncTelehealthDossier() {
        const d = AppState.userProfile;
        if (!d) return;

        const elSkin = document.getElementById('dossier-skin-type');
        const elBarrier = document.getElementById('dossier-barrier');
        const elSens = document.getElementById('dossier-sens');
        const elAllergies = document.getElementById('dossier-allergies');

        if (elSkin) elSkin.textContent = d.skinType || 'Combination';
        if (elBarrier) elBarrier.textContent = d.barrier || 'Compromised / Dehydrated';
        if (elSens) elSens.textContent = d.sensitivity || 'Moderate';
        if (elAllergies) {
            elAllergies.textContent = (d.allergies && d.allergies.length) ? d.allergies.join(', ') : 'None Reported';
        }
    }

    function createPrescriptionForCurrentDoctor() {
        const doc = DOCTORS[AppState.telehealth.selectedDoctor] || DOCTORS.vance;
        const nowDate = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase();
        return {
            id: 'Rx-' + new Date().getFullYear() + '-' + String(Math.floor(10000 + Math.random() * 89999)),
            issuedAt: nowDate,
            doctorId: doc.id,
            doctorName: doc.name,
            doctorLicense: doc.license,
            diagnosis: `Stratum corneum lipid disruption with localized erythema (${AppState.userProfile.skinType} skin, ${AppState.userProfile.sensitivity} sensitivity).`,
            directives: 'Pause harsh direct AHA/BHA acids & unbuffered retinoids for 14 days. Apply Azelaic Acid 15% + Biomimetic Ceramide Barrier Cream twice daily.',
            syncedToRoutine: false,
            items: [
                {
                    order: '01',
                    category: 'PHYSIOLOGICAL CLEANSING',
                    name: 'Gentle Amino Acid Mantle Cleanser (pH 5.5)',
                    actives: 'Ceramides NP/AP/EOP + Amino Acid Surfactants',
                    timing: 'AM / PM',
                    isRxActive: false,
                    instructions: 'Cleanse gently with lukewarm water; zero abrasive friction.'
                },
                {
                    order: '02',
                    category: 'TARGETED THERAPEUTIC ACTIVE',
                    name: 'Azelaic Acid 15% Therapeutic Gel Suspension',
                    actives: '15% Micronized Azelaic Acid',
                    timing: 'AM / PM',
                    isRxActive: true,
                    instructions: 'Apply pea-sized layer across face to calm erythema, control acne, and brighten post-blemish marks.'
                },
                {
                    order: '03',
                    category: 'BARRIER RESTORATION BUFFER',
                    name: 'Biomimetic Ceramide 3:1:1 + Cholesterol Barrier Cream',
                    actives: 'Ceramide NP, Cholesterol, Free Fatty Acids (3:1:1 Ratio)',
                    timing: 'AM / PM',
                    isRxActive: false,
                    instructions: 'Apply generously over Azelaic Acid to seal micro-fissures and suppress TEWL.'
                },
                {
                    order: '04',
                    category: 'BROAD-SPECTRUM PHOTOPROTECTION',
                    name: 'Micronized Mineral Zinc Oxide SPF 50+ (Fragrance-Free)',
                    actives: '18% Micronized Zinc Oxide',
                    timing: 'AM',
                    isRxActive: false,
                    instructions: 'Apply 1/2 teaspoon every morning to protect recovering skin barrier.'
                }
            ]
        };
    }

    function switchTelehealthStage(stageId) {
        let normalizedStage = 'stage-directory';
        let stageNum = 1;

        if (stageId === 'stage-directory' || stageId === '1' || stageId === 1) {
            normalizedStage = 'stage-directory';
            stageNum = 1;
        } else if (stageId === 'stage-room' || stageId === 'stage-video' || stageId === '2' || stageId === 2) {
            normalizedStage = 'stage-room';
            stageNum = 2;
        } else if (stageId === 'stage-prescription' || stageId === 'stage-rx' || stageId === '3' || stageId === 3) {
            normalizedStage = 'stage-prescription';
            stageNum = 3;
        }

        AppState.telehealth.activeStage = normalizedStage;

        for (let i = 1; i <= 3; i++) {
            const btn = document.getElementById(`stage-btn-${i}`);
            const view = document.getElementById(`view-telehealth-stage-${i}`);
            if (btn) btn.classList.toggle('active', i === stageNum);
            if (view) view.classList.toggle('active', i === stageNum);
        }

        if (stageNum === 2) {
            startCallTimer();
            renderTelehealthChat();
            renderSnapshotsGallery();
            // Automatically initiate real browser webcam preview in PiP box!
            if (!AppState.telehealth.patientMediaStream && !AppState.telehealth.isCameraOff) {
                requestPatientCameraStream(false);
            }
        } else if (stageNum === 3) {
            stopCallTimer();
            if (!AppState.telehealth.latestPrescription) {
                AppState.telehealth.latestPrescription = createPrescriptionForCurrentDoctor();
            }
            syncPrescriptionView();
        } else {
            stopCallTimer();
            renderAppointmentsHistory();
        }

        if (window.lucide) window.lucide.createIcons();
    }

    function selectDoctor(docId) {
        if (!DOCTORS[docId]) return;
        AppState.telehealth.selectedDoctor = docId;
        saveLocalStorage();
        applyDoctorSelectionUI(docId);
    }

    function applyDoctorSelectionUI(docId) {
        const doc = DOCTORS[docId];
        if (!doc) return;

        ['vance', 'thorne', 'lin'].forEach(id => {
            const card = document.getElementById(`doc-card-${id}`);
            if (card) {
                const btn = card.querySelector('.btn-select-doc');
                const selected = id === docId;
                card.classList.toggle('selected', selected);
                if (btn) {
                    btn.classList.toggle('active', selected);
                    btn.textContent = selected ? 'Selected Specialist ✓' : 'Select Specialist';
                }
            }
        });

        const avatarEl = document.getElementById('active-call-doc-avatar');
        const nameEl = document.getElementById('active-call-doc-name');
        const subEl = document.getElementById('active-call-doc-sub');
        const subtitleEl = document.getElementById('doctor-subtitles-text');
        const feedImgEl = document.getElementById('active-call-feed-img');
        const watermarkEl = document.querySelector('.watermark-pill');

        if (avatarEl) avatarEl.src = doc.avatar;
        if (nameEl) nameEl.textContent = doc.name;
        if (subEl) subEl.textContent = doc.subTitle;
        if (subtitleEl) subtitleEl.textContent = doc.directive;
        if (feedImgEl) feedImgEl.src = doc.feedImg;
        if (watermarkEl) watermarkEl.textContent = `${doc.displayShort} • Live Clinical Telehealth Feed`;

        const rxNameEl = document.getElementById('rx-physician-name');
        if (rxNameEl) rxNameEl.textContent = doc.name;

        const cursiveSignEl = document.querySelector('.cursive-sign');
        if (cursiveSignEl) cursiveSignEl.textContent = doc.signature;

        const signUnderEl = document.querySelector('.sign-under-text');
        if (signUnderEl) signUnderEl.textContent = doc.signatureSub;

        const subLabelEl = document.querySelector('.doctor-live-subtitles .sub-label');
        if (subLabelEl) subLabelEl.textContent = doc.displayShort.toUpperCase() + ':';
    }

    function selectDate(dateStr, el) {
        AppState.telehealth.selectedDate = dateStr;
        document.querySelectorAll('.date-slot-pill').forEach(pill => pill.classList.remove('active'));
        if (el) el.classList.add('active');
    }

    function selectTimeSlot(slotStr, el) {
        AppState.telehealth.selectedSlot = slotStr;
        document.querySelectorAll('.time-slot-btn').forEach(btn => {
            btn.classList.remove('active');
            btn.textContent = btn.textContent.replace(' (Selected)', '');
        });
        if (el) {
            el.classList.add('active');
            el.textContent = `${slotStr} (Selected)`;
        }
    }

    function appendComplaintChip(chipText) {
        const textarea = document.getElementById('telehealth-complaint-input');
        if (!textarea) return;
        const current = textarea.value.trim();
        textarea.value = current ? (current.endsWith('.') ? `${current} ${chipText}` : `${current}. ${chipText}`) : chipText;
        textarea.focus();
    }

    function handleZonePhotoUpload(zoneIndex, input) {
        if (!input.files || !input.files[0]) return;
        const file = input.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
            const dataUrl = e.target.result;
            AppState.telehealth.zonePhotos[zoneIndex - 1] = dataUrl;

            const box = document.getElementById(`zone-box-${zoneIndex}`);
            const prev = document.getElementById(`zone-prev-${zoneIndex}`);
            const img = document.getElementById(`zone-img-${zoneIndex}`);

            if (box && prev && img) {
                img.src = dataUrl;
                prev.classList.remove('hidden');
                const empty = box.querySelector('.zone-empty-state');
                if (empty) empty.classList.add('hidden');
            }

            AppState.telehealth.snapshots.push({
                id: 'zone_' + zoneIndex + '_' + Date.now(),
                img: dataUrl,
                label: `Zone 0${zoneIndex} Intake Photo`,
                time: 'Intake'
            });
            renderSnapshotsGallery();

            appendTelehealthChatMessage({
                sender: 'doc',
                author: 'Clinical Telehealth System',
                time: getFormattedTime(),
                text: `📷 Patient uploaded imagery for Zone 0${zoneIndex}. Added to shared dossier.`
            });
            showToast(`Zone 0${zoneIndex} photo attached to clinical dossier.`, 'success');
        };
        reader.readAsDataURL(file);
    }

    function removeZonePhoto(zoneIndex, event) {
        if (event) event.stopPropagation();
        AppState.telehealth.zonePhotos[zoneIndex - 1] = null;

        const box = document.getElementById(`zone-box-${zoneIndex}`);
        const prev = document.getElementById(`zone-prev-${zoneIndex}`);
        const input = document.getElementById(`zone-input-${zoneIndex}`);

        if (input) input.value = '';
        if (prev) prev.classList.add('hidden');
        if (box) {
            const empty = box.querySelector('.zone-empty-state');
            if (empty) empty.classList.remove('hidden');
        }
    }

    function startLiveConsultation(instant) {
        const doc = DOCTORS[AppState.telehealth.selectedDoctor] || DOCTORS.vance;
        const complaintEl = document.getElementById('telehealth-complaint-input');
        const chiefComplaint = complaintEl ? complaintEl.value.trim() : 'Clinical skin barrier consultation';

        // Reset live call timer cleanly to 00:00
        stopCallTimer();
        AppState.telehealth.callDuration = 0;
        AppState.telehealth.isMicMuted = false;
        AppState.telehealth.isCameraOff = false;
        const timerEl = document.getElementById('call-timer-display');
        if (timerEl) timerEl.textContent = '00:00';

        // Persist appointment record in localStorage
        const appt = {
            id: 'appt-' + Date.now(),
            doctorId: doc.id,
            doctorName: doc.name,
            date: instant ? 'Express Now' : AppState.telehealth.selectedDate,
            timeSlot: instant ? getFormattedTime() : AppState.telehealth.selectedSlot,
            chiefComplaint,
            status: 'in-progress',
            createdAt: new Date().toISOString()
        };
        AppState.telehealth.activeAppointmentId = appt.id;
        AppState.appointments.unshift(appt);
        saveLocalStorage();
        renderAppointmentsHistory();

        playConsultationAudioChime();
        showToast(
            instant
                ? `Connected to Express On-Duty Specialist: ${doc.displayShort}`
                : `Entered encrypted video suite with ${doc.displayShort}`,
            'success'
        );

        switchTelehealthStage('stage-room');
    }

    function endLiveConsultation() {
        const duration = AppState.telehealth.callDuration;
        stopCallTimer();
        stopPatientCameraStream();

        const doc = DOCTORS[AppState.telehealth.selectedDoctor] || DOCTORS.vance;
        const rx = createPrescriptionForCurrentDoctor();
        AppState.telehealth.latestPrescription = rx;

        // Attach sealed digital prescription to the appointment in localStorage
        const activeId = AppState.telehealth.activeAppointmentId;
        const existingAppt = AppState.appointments.find(a => a.id === activeId);
        if (existingAppt) {
            existingAppt.status = 'completed';
            existingAppt.durationSeconds = duration;
            existingAppt.prescription = rx;
        } else {
            AppState.appointments.unshift({
                id: 'appt-' + Date.now(),
                doctorId: doc.id,
                doctorName: doc.name,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                timeSlot: getFormattedTime(),
                chiefComplaint: 'Live Video Consultation',
                status: 'completed',
                durationSeconds: duration,
                createdAt: new Date().toISOString(),
                prescription: rx
            });
        }

        saveLocalStorage();
        renderAppointmentsHistory();
        showToast(`Consultation completed with ${doc.displayShort}. Digital Prescription sealed & ready to sync!`, 'success');
        switchTelehealthStage('stage-prescription');
    }

    function startCallTimer() {
        if (AppState.telehealth.callTimerInterval) return;
        AppState.telehealth.callActive = true;

        const updateDisplay = () => {
            const mins = Math.floor(AppState.telehealth.callDuration / 60);
            const secs = AppState.telehealth.callDuration % 60;
            const timerEl = document.getElementById('call-timer-display');
            if (timerEl) timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        };
        updateDisplay();

        AppState.telehealth.callTimerInterval = setInterval(() => {
            AppState.telehealth.callDuration++;
            updateDisplay();
        }, 1000);
    }

    function stopCallTimer() {
        if (AppState.telehealth.callTimerInterval) {
            clearInterval(AppState.telehealth.callTimerInterval);
            AppState.telehealth.callTimerInterval = null;
        }
        AppState.telehealth.callActive = false;
    }

    function stopPatientCameraStream() {
        if (AppState.telehealth.patientMediaStream) {
            AppState.telehealth.patientMediaStream.getTracks().forEach(track => track.stop());
            AppState.telehealth.patientMediaStream = null;
        }
        const vid = document.getElementById('patient-webcam-stream');
        const fallback = document.getElementById('patient-fallback-feed');
        if (vid) {
            vid.srcObject = null;
            vid.classList.add('hidden');
        }
        if (fallback) fallback.classList.remove('hidden');
    }

    function requestPatientCameraStream(isManualClick) {
        const statusLbl = document.getElementById('patient-cam-status-lbl');
        const vid = document.getElementById('patient-webcam-stream');
        const fallback = document.getElementById('patient-fallback-feed');

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            if (statusLbl) statusLbl.textContent = 'Camera Unavailable (Fallback Active)';
            if (isManualClick) showToast('Camera API unavailable in this browser. Running secure fallback view.', 'warn');
            return;
        }

        if (statusLbl) statusLbl.textContent = 'Requesting Camera...';

        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then(stream => {
                AppState.telehealth.patientMediaStream = stream;
                AppState.telehealth.isCameraOff = false;

                // Respect current mute toggle
                stream.getAudioTracks().forEach(t => { t.enabled = !AppState.telehealth.isMicMuted; });

                if (vid) {
                    vid.srcObject = stream;
                    vid.classList.remove('hidden');
                }
                if (fallback) fallback.classList.add('hidden');
                if (isManualClick) showToast('Live webcam preview connected in PiP window.', 'success');
            })
            .catch(err => {
                console.warn('getUserMedia fallback:', err);
                if (statusLbl) statusLbl.textContent = 'Camera Permission Denied (Fallback)';
                if (fallback) fallback.classList.remove('hidden');
                if (vid) vid.classList.add('hidden');
                if (isManualClick) {
                    showToast('Camera permission denied or no webcam detected. Continuing with secure fallback preview.', 'warn');
                }
            });
    }

    function toggleMic() {
        AppState.telehealth.isMicMuted = !AppState.telehealth.isMicMuted;
        const btn = document.getElementById('btn-toggle-mic');
        const fallbackMic = document.querySelector('#patient-fallback-feed .patient-mic-status');

        if (AppState.telehealth.patientMediaStream) {
            AppState.telehealth.patientMediaStream.getAudioTracks().forEach(t => {
                t.enabled = !AppState.telehealth.isMicMuted;
            });
        }

        if (btn) {
            btn.className = AppState.telehealth.isMicMuted ? 'ctrl-btn btn-muted' : 'ctrl-btn';
            btn.innerHTML = AppState.telehealth.isMicMuted
                ? '<i data-lucide="mic-off"></i> <span>Unmute</span>'
                : '<i data-lucide="mic"></i> <span>Mute</span>';
        }

        if (fallbackMic) {
            fallbackMic.style.color = AppState.telehealth.isMicMuted ? 'var(--status-conflict)' : 'var(--status-safe)';
            fallbackMic.innerHTML = AppState.telehealth.isMicMuted
                ? '<i data-lucide="mic-off"></i> Mic Muted'
                : '<i data-lucide="mic"></i> Mic Live';
        }

        if (window.lucide) window.lucide.createIcons();
    }

    function toggleCamera() {
        AppState.telehealth.isCameraOff = !AppState.telehealth.isCameraOff;
        const btn = document.getElementById('btn-toggle-camera');
        const vid = document.getElementById('patient-webcam-stream');
        const fallback = document.getElementById('patient-fallback-feed');
        const statusLbl = document.getElementById('patient-cam-status-lbl');

        if (!AppState.telehealth.isCameraOff && !AppState.telehealth.patientMediaStream) {
            requestPatientCameraStream(true);
        }

        if (AppState.telehealth.patientMediaStream) {
            AppState.telehealth.patientMediaStream.getVideoTracks().forEach(t => {
                t.enabled = !AppState.telehealth.isCameraOff;
            });
        }

        if (btn) {
            if (AppState.telehealth.isCameraOff) {
                btn.className = 'ctrl-btn btn-muted';
                btn.innerHTML = '<i data-lucide="video-off"></i> <span>Start Video</span>';
                if (vid) vid.classList.add('hidden');
                if (fallback) fallback.classList.remove('hidden');
                if (statusLbl) statusLbl.textContent = 'Camera Off';
            } else {
                btn.className = 'ctrl-btn';
                btn.innerHTML = '<i data-lucide="video"></i> <span>Camera</span>';
                if (AppState.telehealth.patientMediaStream && vid) {
                    vid.classList.remove('hidden');
                    if (fallback) fallback.classList.add('hidden');
                }
            }
        }

        if (window.lucide) window.lucide.createIcons();
    }

    function toggleDermLight() {
        AppState.telehealth.isDermLightOn = !AppState.telehealth.isDermLightOn;
        const overlay = document.getElementById('derm-light-overlay');
        const btn = document.getElementById('btn-toggle-dermlight');

        if (overlay) overlay.classList.toggle('hidden', !AppState.telehealth.isDermLightOn);
        if (btn) btn.classList.toggle('active', AppState.telehealth.isDermLightOn);

        if (AppState.telehealth.isDermLightOn) {
            const doc = DOCTORS[AppState.telehealth.selectedDoctor] || DOCTORS.vance;
            appendTelehealthChatMessage({
                sender: 'doc',
                author: doc.displayShort,
                time: getFormattedTime(),
                text: '💡 Dermoscopic ring-light engaged. Focus reticle centered for texture inspection.'
            });
        }
    }

    function captureDermSnapshot() {
        const flashEl = document.getElementById('snapshot-flash');
        if (flashEl) {
            flashEl.classList.add('flash');
            setTimeout(() => flashEl.classList.remove('flash'), 250);
        }
        playShutterSound();

        const doc = DOCTORS[AppState.telehealth.selectedDoctor] || DOCTORS.vance;
        let capturedImg = doc.feedImg;

        // If user's real webcam is streaming, capture an ACTUAL live frame from <video>!
        const vid = document.getElementById('patient-webcam-stream');
        if (vid && AppState.telehealth.patientMediaStream && !AppState.telehealth.isCameraOff && vid.videoWidth > 0) {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = vid.videoWidth;
                canvas.height = vid.videoHeight;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
                capturedImg = canvas.toDataURL('image/jpeg', 0.85);
            } catch (e) {
                capturedImg = doc.feedImg;
            }
        }

        AppState.telehealth.snapshots.push({
            id: 'snap_' + Date.now(),
            img: capturedImg,
            label: `Clinical Snapshot #${AppState.telehealth.snapshots.length + 1}`,
            time: getFormattedTime()
        });
        renderSnapshotsGallery();

        appendTelehealthChatMessage({
            sender: 'doc',
            author: doc.displayShort,
            time: getFormattedTime(),
            text: '📸 High-resolution freeze-frame captured and saved to Shared Dossier.'
        });
        showToast('Snapshot saved to Shared Dossier.', 'success');
    }

    function renderSnapshotsGallery() {
        const gallery = document.getElementById('snapshots-gallery');
        if (!gallery) return;

        if (AppState.telehealth.snapshots.length === 0) {
            gallery.innerHTML = '<div class="snapshot-empty-msg">No freeze-frame captures yet. Click "High-Res Snapshot" on the bottom toolbar.</div>';
            return;
        }

        gallery.innerHTML = AppState.telehealth.snapshots.map(s => `
            <div class="snapshot-thumb-card" title="${escapeHtml(s.label)}">
                <img src="${s.img}" alt="${escapeHtml(s.label)}">
                <span class="snapshot-time-tag">${escapeHtml(s.time)}</span>
            </div>
        `).join('');
    }

    function toggleSideDrawer() {
        const layout = document.getElementById('video-suite-layout');
        if (layout) layout.classList.toggle('drawer-collapsed');
    }

    function switchDrawerTab(tabName) {
        const chatBtn = document.getElementById('drawer-tab-chat-btn');
        const dossierBtn = document.getElementById('drawer-tab-dossier-btn');
        const chatView = document.getElementById('drawer-view-chat');
        const dossierView = document.getElementById('drawer-view-dossier');

        const isChat = tabName === 'chat';
        if (chatBtn) chatBtn.classList.toggle('active', isChat);
        if (dossierBtn) dossierBtn.classList.toggle('active', !isChat);
        if (chatView) chatView.classList.toggle('active', isChat);
        if (dossierView) dossierView.classList.toggle('active', !isChat);

        if (!isChat) renderSnapshotsGallery();
        if (window.lucide) window.lucide.createIcons();
    }

    function renderTelehealthChat() {
        const container = document.getElementById('telehealth-chat-container');
        if (!container) return;

        container.innerHTML = AppState.telehealth.chatMessages.map(msg => `
            <div class="chat-msg-row ${msg.sender}">
                <span class="chat-msg-author">${escapeHtml(msg.author)}</span>
                <div class="chat-msg-bubble">${escapeHtml(msg.text)}</div>
                <span class="chat-msg-time">${escapeHtml(msg.time)}</span>
            </div>
        `).join('');
        container.scrollTop = container.scrollHeight;
    }

    function appendTelehealthChatMessage(msg) {
        AppState.telehealth.chatMessages.push(msg);
        renderTelehealthChat();
    }

    function handleChatSubmit(event) {
        if (event) event.preventDefault();
        const input = document.getElementById('telehealth-chat-input');
        if (!input) return;

        const text = input.value.trim();
        if (!text) return;

        appendTelehealthChatMessage({
            sender: 'patient',
            author: 'You',
            time: getFormattedTime(),
            text
        });
        input.value = '';

        setTimeout(() => {
            const doc = DOCTORS[AppState.telehealth.selectedDoctor] || DOCTORS.vance;
            const lower = text.toLowerCase();
            let reply = 'Noted in your clinical dossier. I am preparing your Azelaic Acid 15% + Ceramide 3:1:1 recovery prescription now.';

            if (lower.includes('sting') || lower.includes('burn') || lower.includes('hurts')) {
                reply = 'That burning sensation confirms stratum corneum lipid depletion. Avoid foaming cleansers and apply our prescribed Ceramide 3:1:1 Balm generously.';
            } else if (lower.includes('retinol') || lower.includes('glycolic') || lower.includes('acid')) {
                reply = 'We are pausing direct AHA/BHA and Retinol for 14 days and replacing them with Azelaic Acid 15%, which clears redness and acne without barrier stripping.';
            } else if (lower.includes('sunscreen') || lower.includes('spf')) {
                reply = 'Use 100% micronized mineral Zinc Oxide SPF 50+ during recovery to avoid chemical filter stinging.';
            } else if (lower.includes('prescription') || lower.includes('routine') || lower.includes('sync')) {
                reply = 'Click "End Call & Review Rx" when ready, then hit "Sync Prescription to My Routine" to inject Azelaic Acid 15% + Ceramide Barrier Cream directly into Module 03.';
            }

            appendTelehealthChatMessage({
                sender: 'doc',
                author: doc.displayShort,
                time: getFormattedTime(),
                text: reply
            });
        }, 600);
    }

    function syncPrescriptionView() {
        const doc = DOCTORS[AppState.telehealth.selectedDoctor] || DOCTORS.vance;
        const rx = AppState.telehealth.latestPrescription || createPrescriptionForCurrentDoctor();
        AppState.telehealth.latestPrescription = rx;

        const nameEl = document.getElementById('rx-physician-name');
        const docNumEl = document.getElementById('rx-doc-num');
        const dateEl = document.getElementById('rx-date-stamp');
        const baseEl = document.getElementById('rx-patient-baseline');
        const cursiveEl = document.querySelector('.cursive-sign');
        const signUnderEl = document.querySelector('.sign-under-text');

        if (nameEl) nameEl.textContent = doc.name;
        if (docNumEl) docNumEl.textContent = `RECORD: ${rx.id}`;
        if (dateEl) dateEl.textContent = `DATE: ${rx.issuedAt}`;
        if (baseEl) baseEl.textContent = `Baseline: ${AppState.userProfile.skinType} • Sensitivity: ${AppState.userProfile.sensitivity}`;
        if (cursiveEl) cursiveEl.textContent = doc.signature;
        if (signUnderEl) signUnderEl.textContent = doc.signatureSub;
    }

    function applyDoctorPrescriptionToRoutine() {
        const rx = AppState.telehealth.latestPrescription || createPrescriptionForCurrentDoctor();
        rx.syncedToRoutine = true;
        AppState.telehealth.latestPrescription = rx;

        // Inject prescription directly into activeRoutine via Engine.buildPrescriptionRoutine!
        AppState.activeRoutine = Engine.buildPrescriptionRoutine(rx);
        AppState.routineView = 'am';

        // Mark synced on persisted appointment
        AppState.appointments = AppState.appointments.map(a => {
            if (a.id === AppState.telehealth.activeAppointmentId || (a.prescription && a.prescription.id === rx.id)) {
                return Object.assign({}, a, { prescription: rx });
            }
            return a;
        });

        saveLocalStorage();
        renderRoutineCards();
        renderSkinCycling();
        renderRoutineConflictAudit();
        renderAppointmentsHistory();

        showToast(`Synced ${rx.doctorName}'s Prescription (Azelaic Acid 15% + Ceramide Barrier Cream) to Module 03!`, 'success');
        switchTab('tab-routine');
    }

    function revertToBaselineRoutine() {
        AppState.activeRoutine = Engine.generateRoutine(AppState.userProfile);
        saveLocalStorage();
        renderRoutineCards();
        renderSkinCycling();
        renderRoutineConflictAudit();
        showToast('Reverted to AI profile-generated baseline routine.', 'info');
    }

    function renderAppointmentsHistory() {
        const panel = document.getElementById('telehealth-appointments-panel');
        if (!panel) return;

        if (!AppState.appointments || AppState.appointments.length === 0) {
            panel.innerHTML = '';
            return;
        }

        panel.innerHTML = `
            <div class="appt-history-card">
                <div class="appt-history-hdr">
                    <span class="micro-label">YOUR SAVED CONSULTATIONS & DIGITAL PRESCRIPTIONS</span>
                    <span class="appt-count-badge">${AppState.appointments.length} Record(s)</span>
                </div>
                <div class="appt-list">
                    ${AppState.appointments.map(appt => `
                        <div class="appt-row">
                            <div>
                                <strong>${escapeHtml(appt.doctorName)}</strong>
                                <div class="appt-meta">${escapeHtml(appt.date)} • ${escapeHtml(appt.timeSlot)} • Status: <span class="appt-status-${appt.status}">${escapeHtml(appt.status)}</span></div>
                            </div>
                            <div class="appt-actions">
                                ${appt.prescription ? `
                                    <button class="btn-outline-sm" onclick="window.openSavedPrescription('${escapeHtml(appt.id)}')">
                                        ${appt.prescription.syncedToRoutine ? '✓ Rx Synced (View)' : 'View & Sync Rx →'}
                                    </button>
                                ` : `
                                    <button class="btn-outline-sm" onclick="window.switchTelehealthStage('stage-room')">Resume Suite</button>
                                `}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    function openSavedPrescription(apptId) {
        const appt = AppState.appointments.find(a => a.id === apptId);
        if (!appt || !appt.prescription) return;
        AppState.telehealth.selectedDoctor = appt.doctorId;
        AppState.telehealth.activeAppointmentId = appt.id;
        AppState.telehealth.latestPrescription = appt.prescription;
        applyDoctorSelectionUI(appt.doctorId);
        switchTelehealthStage('stage-prescription');
    }

    function downloadPrescriptionPDF() {
        window.print();
    }

    /* ======================================================================
       AUDIO & UTILITIES
       ====================================================================== */
    function playConsultationAudioChime() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.5);
        } catch (e) { }
    }

    function playShutterSound() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(1200, ctx.currentTime);
            osc.frequency.setValueAtTime(400, ctx.currentTime + 0.04);
            gain.gain.setValueAtTime(0.12, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.12);
        } catch (e) { }
    }

    function getFormattedTime() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Expose all interactive handlers cleanly to window
    window.switchTab = switchTab;
    window.navigateHomeSection = navigateHomeSection;
    window.resetDemoData = resetDemoData;
    window.toggleRoutineRationale = toggleRoutineRationale;
    window.removeRoutineStep = removeRoutineStep;
    window.addRoutineStepToShelf = addRoutineStepToShelf;
    window.addCatalogProductToShelf = addCatalogProductToShelf;
    window.addCatalogProductToRoutine = addCatalogProductToRoutine;
    window.deleteJournalLog = deleteJournalLog;
    window.removePantryItem = removePantryItem;
    window.openSavedPrescription = openSavedPrescription;

    window.initTelehealthModule = initTelehealthModule;
    window.syncTelehealthDossier = syncTelehealthDossier;
    window.switchTelehealthStage = switchTelehealthStage;
    window.selectDoctor = selectDoctor;
    window.selectDate = selectDate;
    window.selectTimeSlot = selectTimeSlot;
    window.appendComplaintChip = appendComplaintChip;
    window.handleZonePhotoUpload = handleZonePhotoUpload;
    window.removeZonePhoto = removeZonePhoto;
    window.startLiveConsultation = startLiveConsultation;
    window.endLiveConsultation = endLiveConsultation;
    window.toggleMic = toggleMic;
    window.toggleCamera = toggleCamera;
    window.toggleDermLight = toggleDermLight;
    window.captureDermSnapshot = captureDermSnapshot;
    window.toggleSideDrawer = toggleSideDrawer;
    window.switchDrawerTab = switchDrawerTab;
    window.handleChatSubmit = handleChatSubmit;
    window.applyDoctorPrescriptionToRoutine = applyDoctorPrescriptionToRoutine;
    window.revertToBaselineRoutine = revertToBaselineRoutine;
    window.downloadPrescriptionPDF = downloadPrescriptionPDF;
    window.requestPatientCameraStream = requestPatientCameraStream;
})();
