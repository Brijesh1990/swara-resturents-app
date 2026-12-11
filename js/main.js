/**
 * PraRoz Culinary Web App - Main Interactive Controller
 * Integrates Bootstrap 5.2.3 components, AOS animations, recipe filtering,
 * servings scaling, saved recipe box, video masterclasses, skills & unit converter.
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'praroz_saved_recipes_v1';
    const CALL_LOG_KEY = 'praroz_call_log_v1';
    const WHATSAPP_NUMBER = '919998003879';
    const DISPLAY_PHONE = '+91 99980 03879';
    let currentModalRecipeId = null;
    let currentScale = 1;

    function buildWhatsAppUrl(customMessage) {
        const pageName = document.title.split('|')[0].trim() || 'PraRoz Home Recipes';
        const fallbackMsg = `Hello PraRoz Kitchen! I am exploring "${pageName}" on PraRoz and would love to connect or share a recipe inquiry.`;
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage || fallbackMsg)}`;
    }

    function getDefaultCallLogs() {
        return [
            { id: 'seed-1', channel: 'WhatsApp Share', phone: DISPLAY_PHONE, note: 'Shared Molten Dark Chocolate Lava Cake recipe', time: 'Today, 10:15 AM', status: 'Delivered' },
            { id: 'seed-2', channel: 'Voice Call', phone: DISPLAY_PHONE, note: 'Weekend Pizza Dough Hydration Inquiry', time: 'Today, 11:40 AM', status: 'Answered' },
            { id: 'seed-3', channel: 'Callback Request', phone: DISPLAY_PHONE, note: 'Chef ingredient substitution support', time: 'Yesterday, 06:20 PM', status: 'Completed' }
        ];
    }

    function getCallLogs() {
        try {
            const raw = localStorage.getItem(CALL_LOG_KEY);
            return raw ? JSON.parse(raw) : getDefaultCallLogs();
        } catch (err) {
            return getDefaultCallLogs();
        }
    }

    function saveCallLogs(logs) {
        try {
            localStorage.setItem(CALL_LOG_KEY, JSON.stringify(logs.slice(0, 20)));
        } catch (err) {
            // Ignore storage restriction
        }
        renderCallLogTable();
    }

    function logContactActivity(channel, note, status = 'Initiated') {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const logs = getCallLogs();
        logs.unshift({
            id: `log-${Date.now()}`,
            channel,
            phone: DISPLAY_PHONE,
            note,
            time: `Today, ${timeStr}`,
            status
        });
        saveCallLogs(logs);
    }

    function renderCallLogTable() {
        const tbody = document.getElementById('callLogTableBody');
        if (!tbody) return;
        const logs = getCallLogs();
        if (logs.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center py-4 text-muted">No call or WhatsApp entries yet. Use Call or WhatsApp buttons to log an interaction!</td></tr>';
            return;
        }
        tbody.innerHTML = logs
            .map((entry) => {
                const badgeClass = entry.channel.includes('WhatsApp')
                    ? 'bg-success bg-opacity-10 text-success border border-success border-opacity-25'
                    : entry.channel.includes('Voice')
                        ? 'bg-warning bg-opacity-25 text-dark border border-warning border-opacity-50'
                        : 'bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25';
                const icon = entry.channel.includes('WhatsApp')
                    ? 'bi-whatsapp'
                    : entry.channel.includes('Voice')
                        ? 'bi-telephone-fill'
                        : 'bi-headset';
                return `
                    <tr>
                        <td><span class="badge ${badgeClass} rounded-pill px-2 py-1"><i class="bi ${icon} me-1"></i>${entry.channel}</span></td>
                        <td class="fw-semibold text-nowrap">${entry.phone}</td>
                        <td class="small text-muted">${entry.note}</td>
                        <td class="small text-nowrap">${entry.time}</td>
                        <td><span class="badge bg-dark text-warning rounded-pill">${entry.status}</span></td>
                    </tr>`;
            })
            .join('');
    }

    /* ----------------------------------------------------------------------
       1. Storage & Helpers
       ---------------------------------------------------------------------- */
    function getSavedIds() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (err) {
            return [];
        }
    }

    function setSavedIds(ids) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
        } catch (err) {
            // Safe fallback if storage is restricted
        }
        updateSavedCounters();
    }

    function isRecipeSaved(id) {
        return getSavedIds().includes(id);
    }

    function toggleSaveRecipe(id) {
        const ids = getSavedIds();
        const idx = ids.indexOf(id);
        let added = false;
        if (idx === -1) {
            ids.push(id);
            added = true;
        } else {
            ids.splice(idx, 1);
        }
        setSavedIds(ids);

        document.querySelectorAll(`[data-save-id="${id}"]`).forEach((btn) => {
            btn.classList.toggle('is-saved', added);
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = added ? 'bi bi-heart-fill' : 'bi bi-heart';
            }
            btn.setAttribute('aria-pressed', String(added));
        });

        const recipe = getData().recipes.find((r) => r.id === id);
        if (recipe) {
            showToast(
                added ? `Saved "${recipe.title}" to your Recipe Box` : `Removed "${recipe.title}" from saved`,
                added ? 'success' : 'secondary'
            );
        }

        if (currentModalRecipeId === id) {
            syncModalSaveBtn(id);
        }
        renderSavedModalBody();
    }

    function updateSavedCounters() {
        const count = getSavedIds().length;
        document.querySelectorAll('.saved-badge-count').forEach((badge) => {
            badge.textContent = count;
            badge.classList.toggle('d-none', count === 0);
        });
    }

    function getData() {
        return window.PRAROZ_DATA || { categories: [], recipes: [], videos: [], skills: [] };
    }

    function formatQuantity(amount) {
        if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return '';
        const val = Number(amount);
        const rounded = Math.round(val * 100) / 100;
        const whole = Math.floor(rounded);
        const frac = Math.round((rounded - whole) * 100) / 100;
        const fracMap = { 0.25: '¼', 0.33: '⅓', 0.5: '½', 0.67: '⅔', 0.75: '¾' };
        let closestSym = '';
        Object.keys(fracMap).forEach((k) => {
            if (Math.abs(frac - Number(k)) < 0.04) closestSym = fracMap[k];
        });
        if (closestSym) {
            return whole > 0 ? `${whole} ${closestSym}` : closestSym;
        }
        return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
    }

    /* ----------------------------------------------------------------------
       2. Toast Notifications
       ---------------------------------------------------------------------- */
    function showToast(message, variant = 'success') {
        const container = document.getElementById('prarozToastContainer');
        if (!container || !window.bootstrap) return;

        const iconMap = {
            success: 'bi-check-circle-fill text-warning',
            secondary: 'bi-info-circle-fill text-info',
            danger: 'bi-exclamation-triangle-fill text-danger'
        };
        const toastEl = document.createElement('div');
        toastEl.className = 'toast align-items-center text-bg-dark border border-warning border-opacity-25 shadow-lg';
        toastEl.setAttribute('role', 'status');
        toastEl.setAttribute('aria-live', 'polite');
        toastEl.innerHTML = `
            <div class="d-flex">
                <div class="toast-body d-flex align-items-center gap-2">
                    <i class="bi ${iconMap[variant] || iconMap.success}"></i>
                    <span>${message}</span>
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        `;
        container.appendChild(toastEl);
        const toast = new bootstrap.Toast(toastEl, { delay: 2800 });
        toast.show();
        toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
    }

    /* ----------------------------------------------------------------------
       3. Shared Modals Injection (Recipe, Video, Skills, Search, Saved, Help)
       ---------------------------------------------------------------------- */
    function injectSharedUI() {
        if (document.getElementById('prarozSharedModals')) return;

        const pageWaUrl = buildWhatsAppUrl();
        const wrapper = document.createElement('div');
        wrapper.id = 'prarozSharedModals';
        wrapper.innerHTML = `
            <!-- Toast Container -->
            <div id="prarozToastContainer" class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1090; margin-top: 4.75rem;"></div>

            <!-- Fixed Animated Left Sidebar (WhatsApp Share, Call +91 99980 03879, Contact Page) -->
            <aside class="left-contact-sidebar no-print" aria-label="Quick Contact Left Sidebar">
                <a href="${pageWaUrl}" target="_blank" rel="noopener noreferrer" class="dock-action-btn dock-whatsapp" data-wa-share data-wa-source="Left Sidebar" aria-label="Share message on WhatsApp 919998003879">
                    <i class="bi bi-whatsapp"></i>
                    <span class="dock-tooltip">WhatsApp: +91 99980 03879</span>
                </a>
                <a href="tel:+919998003879" class="dock-action-btn dock-call" data-call-log data-call-source="Left Sidebar Call" aria-label="Call PraRoz Kitchen +91 99980 03879">
                    <i class="bi bi-telephone-fill"></i>
                    <span class="dock-tooltip">Call: +91 99980 03879</span>
                </a>
                <a href="contact.html" class="dock-action-btn dock-contact" aria-label="Open Contact Us & Call Log Page">
                    <i class="bi bi-chat-square-text-fill"></i>
                    <span class="dock-tooltip">Contact Us &amp; Call Log</span>
                </a>
            </aside>

            <!-- Back to Top & Floating Need Help? -->
            <button type="button" id="backToTopBtn" class="back-to-top-btn" aria-label="Back to top">
                <i class="bi bi-arrow-up-short fs-4"></i>
            </button>
            <button type="button" id="floatingHelpBtn" class="floating-help-btn" data-bs-toggle="modal" data-bs-target="#helpModal" aria-label="Need Help? Open Kitchen Companion" title="Need Help? Kitchen Converter & Chef Support">
                <img src="images/help.png" alt="Need Help">
            </button>

            <!-- Recipe Detail Modal -->
            <div class="modal fade" id="recipeDetailModal" tabindex="-1" aria-labelledby="recipeModalTitle" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                    <div class="modal-content modal-content-praroz">
                        <div class="position-relative">
                            <img id="recipeModalImage" src="" alt="" class="w-100" style="height: 250px; object-fit: cover;">
                            <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(10,12,16,0.1) 20%, rgba(10,12,16,0.88) 100%);"></div>
                            <button type="button" class="btn-close btn-close-white position-absolute top-0 end-0 m-3 bg-dark bg-opacity-50 p-2 rounded-circle" data-bs-dismiss="modal" aria-label="Close"></button>
                            <div class="position-absolute bottom-0 start-0 end-0 p-4 text-white">
                                <span id="recipeModalBadge" class="badge bg-warning text-dark rounded-pill px-3 py-1 mb-2 fw-bold"></span>
                                <h3 id="recipeModalTitle" class="font-display fw-bold mb-1"></h3>
                                <div id="recipeModalMeta" class="small text-white-50 d-flex flex-wrap gap-3"></div>
                            </div>
                        </div>
                        <div class="modal-body p-4 bg-white">
                            <p id="recipeModalSummary" class="text-muted mb-4"></p>

                            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 p-3 rounded-3 bg-cream mb-4">
                                <div>
                                    <span class="fw-bold small text-uppercase text-muted d-block">Adjust Servings</span>
                                    <span id="recipeModalServingsLabel" class="fw-bold text-dark"></span>
                                </div>
                                <div class="btn-group" role="group" aria-label="Scale recipe servings">
                                    <button type="button" class="btn btn-sm btn-outline-dark scale-btn" data-scale="0.5">½x</button>
                                    <button type="button" class="btn btn-sm btn-dark scale-btn active" data-scale="1">1x</button>
                                    <button type="button" class="btn btn-sm btn-outline-dark scale-btn" data-scale="2">2x</button>
                                    <button type="button" class="btn btn-sm btn-outline-dark scale-btn" data-scale="4">4x</button>
                                </div>
                            </div>

                            <div class="row g-4">
                                <div class="col-md-5">
                                    <h5 class="font-display fw-bold mb-3"><i class="bi bi-basket2-fill text-warning me-2"></i>Ingredients</h5>
                                    <div id="recipeModalIngredients" class="d-flex flex-column gap-1"></div>
                                </div>
                                <div class="col-md-7">
                                    <h5 class="font-display fw-bold mb-3"><i class="bi bi-list-check text-warning me-2"></i>Instructions</h5>
                                    <div id="recipeModalSteps" class="d-flex flex-column gap-3"></div>
                                    <div class="mt-4 p-3 rounded-3 border border-warning border-opacity-50 bg-warning bg-opacity-10">
                                        <div class="fw-bold small text-uppercase mb-1 text-dark"><i class="bi bi-lightbulb-fill text-warning me-1"></i>Chef's Tip</div>
                                        <p id="recipeModalTip" class="small mb-0 text-dark"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer bg-cream border-top justify-content-between flex-wrap gap-2">
                            <div class="d-flex flex-wrap gap-2">
                                <button type="button" id="modalSaveRecipeBtn" class="btn btn-outline-danger rounded-pill px-3">
                                    <i class="bi bi-heart me-1"></i><span>Save Recipe</span>
                                </button>
                                <a id="modalShareWhatsappBtn" href="${pageWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-success rounded-pill px-3" data-wa-share data-wa-source="Recipe Share">
                                    <i class="bi bi-whatsapp me-1"></i>Share on WhatsApp
                                </a>
                            </div>
                            <div class="d-flex gap-2">
                                <button type="button" class="btn btn-outline-dark rounded-pill px-3" onclick="window.print()">
                                    <i class="bi bi-printer me-1"></i>Print
                                </button>
                                <button type="button" class="btn btn-dark rounded-pill px-4" data-bs-dismiss="modal">Done</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Watch Video Masterclass Modal -->
            <div class="modal fade" id="videoMasterclassModal" tabindex="-1" aria-labelledby="videoModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                    <div class="modal-content modal-content-praroz bg-obsidian text-white border border-secondary border-opacity-25">
                        <div class="modal-header border-secondary border-opacity-25">
                            <div>
                                <span class="badge bg-warning text-dark rounded-pill mb-1">PraRoz Studio</span>
                                <h4 id="videoModalLabel" class="modal-title font-display fw-bold mb-0">Culinary Video Masterclasses</h4>
                            </div>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-4">
                            <div id="activeVideoStage" class="rounded-4 overflow-hidden border border-secondary border-opacity-25 mb-4 bg-black position-relative">
                                <img id="activeVideoThumb" src="images/cat-pasta.jpg" alt="" class="w-100" style="height: 290px; object-fit: cover; opacity: 0.72;">
                                <div class="position-absolute inset-0 p-4 d-flex flex-column justify-content-between" style="inset:0;background:linear-gradient(180deg, rgba(8,10,14,0.35), rgba(8,10,14,0.92));">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <span id="activeVideoBadge" class="badge bg-warning text-dark rounded-pill px-3 py-1"></span>
                                        <span id="activeVideoDuration" class="badge bg-dark bg-opacity-75 border border-light border-opacity-25 rounded-pill px-3 py-1"></span>
                                    </div>
                                    <div>
                                        <h4 id="activeVideoTitle" class="font-display fw-bold mb-1"></h4>
                                        <p id="activeVideoChef" class="small text-warning mb-3"></p>
                                        <div id="activeVideoHighlights" class="small text-white-50 d-flex flex-column gap-1 mb-3"></div>
                                        <div class="d-flex flex-wrap align-items-center gap-3">
                                            <button type="button" id="toggleVideoReelBtn" class="btn btn-saffron btn-sm px-3">
                                                <i class="bi bi-play-fill me-1"></i>Play Guided Lesson
                                            </button>
                                            <span id="activeVideoProgressLabel" class="small text-light"></span>
                                        </div>
                                        <div class="progress mt-2 bg-secondary bg-opacity-25" style="height: 6px;">
                                            <div id="activeVideoProgressBar" class="progress-bar bg-warning" role="progressbar" style="width: 15%"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <h6 class="text-uppercase small text-white-50 fw-bold mb-3">Select Lesson</h6>
                            <div id="videoPlaylistGrid" class="row g-3"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Basic Skills Modal -->
            <div class="modal fade" id="basicSkillsModal" tabindex="-1" aria-labelledby="skillsModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                    <div class="modal-content modal-content-praroz">
                        <div class="modal-header bg-obsidian text-white">
                            <div>
                                <span class="badge bg-warning text-dark rounded-pill mb-1">Kitchen Foundations</span>
                                <h4 id="skillsModalLabel" class="modal-title font-display fw-bold mb-0">Essential Culinary Basic Skills</h4>
                            </div>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-4 bg-cream">
                            <div id="basicSkillsGrid" class="row g-3 mb-4"></div>
                            <div class="p-3 bg-white rounded-3 border">
                                <h6 class="font-display fw-bold mb-2"><i class="bi bi-thermometer-sun text-warning me-2"></i>Chef's Internal Temperature Cheat Sheet</h6>
                                <div class="table-responsive">
                                    <table class="table table-sm mb-0 align-middle">
                                        <thead class="table-light">
                                            <tr><th>Ingredient / Stage</th><th>Celsius</th><th>Fahrenheit</th><th>Result</th></tr>
                                        </thead>
                                        <tbody class="small">
                                            <tr><td>Chicken Breast / Thigh</td><td>74°C</td><td>165°F</td><td>Juicy &amp; food-safe</td></tr>
                                            <tr><td>Medium-Rare Steak / Burger</td><td>54–57°C</td><td>130–135°F</td><td>Warm rosy center</td></tr>
                                            <tr><td>Custard / Crème Anglaise</td><td>80–82°C</td><td>175–180°F</td><td>Coats spoon cleanly</td></tr>
                                            <tr><td>Artisan Bread Loaf</td><td>93–96°C</td><td>200–205°F</td><td>Set airy crumb</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Global Search Modal -->
            <div class="modal fade" id="globalSearchModal" tabindex="-1" aria-labelledby="searchModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                    <div class="modal-content modal-content-praroz">
                        <div class="modal-header bg-obsidian text-white">
                            <h5 id="searchModalLabel" class="modal-title font-display fw-bold"><i class="bi bi-search text-warning me-2"></i>Find Any PraRoz Recipe</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-4 bg-cream">
                            <div class="input-group input-group-lg mb-3 shadow-sm">
                                <span class="input-group-text bg-white border-end-0"><i class="bi bi-search text-muted"></i></span>
                                <input type="search" id="globalSearchInput" class="form-control border-start-0" placeholder="Search pasta, chocolate, burger, burrata, quick...">
                            </div>
                            <div id="globalSearchResults" class="row g-3"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Saved Recipes Box Modal -->
            <div class="modal fade" id="savedBoxModal" tabindex="-1" aria-labelledby="savedBoxLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                    <div class="modal-content modal-content-praroz">
                        <div class="modal-header bg-obsidian text-white">
                            <h5 id="savedBoxLabel" class="modal-title font-display fw-bold"><i class="bi bi-heart-fill text-danger me-2"></i>Your Saved Recipe Box</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div id="savedBoxBody" class="modal-body p-4 bg-cream"></div>
                    </div>
                </div>
            </div>

            <!-- Need Help / Kitchen Companion Modal -->
            <div class="modal fade" id="helpModal" tabindex="-1" aria-labelledby="helpModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content modal-content-praroz">
                        <div class="modal-header bg-obsidian text-white">
                            <div class="d-flex align-items-center gap-2">
                                <img src="images/help.png" alt="" style="width:36px;height:36px;border-radius:50%;background:#fff;padding:2px;">
                                <div>
                                    <h5 id="helpModalLabel" class="modal-title font-display fw-bold mb-0">Chef PraRoz Help Desk</h5>
                                    <small class="text-white-50">Unit converter &amp; direct kitchen support</small>
                                </div>
                            </div>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-4 bg-cream">
                            <ul class="nav nav-pills nav-fill bg-white p-1 rounded-pill border mb-3" role="tablist">
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link active rounded-pill fw-semibold small" data-bs-toggle="pill" data-bs-target="#tabConverter" type="button" role="tab">Kitchen Converter</button>
                                </li>
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link rounded-pill fw-semibold small" data-bs-toggle="pill" data-bs-target="#tabAskChef" type="button" role="tab">Ask Chef Support</button>
                                </li>
                            </ul>
                            <div class="tab-content">
                                <div class="tab-pane fade show active" id="tabConverter" role="tabpanel">
                                    <div class="bg-white p-3 rounded-3 border">
                                        <div class="row g-2 align-items-end">
                                            <div class="col-5">
                                                <label for="convInputVal" class="form-label small fw-bold">Value</label>
                                                <input type="number" step="any" id="convInputVal" class="form-control" value="1">
                                            </div>
                                            <div class="col-7">
                                                <label for="convMode" class="form-label small fw-bold">Conversion</label>
                                                <select id="convMode" class="form-select">
                                                    <option value="cup_ml">US Cups → Milliliters (ml)</option>
                                                    <option value="oz_g">Ounces (oz) → Grams (g)</option>
                                                    <option value="g_oz">Grams (g) → Ounces (oz)</option>
                                                    <option value="f_c">Oven °F → °C</option>
                                                    <option value="c_f">Oven °C → °F</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div class="mt-3 p-3 rounded-3 bg-obsidian text-white text-center">
                                            <span class="small text-white-50 d-block">Converted Result</span>
                                            <strong id="convResultText" class="fs-4 text-saffron font-display">236.6 ml</strong>
                                        </div>
                                    </div>
                                </div>
                                <div class="tab-pane fade" id="tabAskChef" role="tabpanel">
                                    <form id="helpSupportForm" class="needs-validation bg-white p-3 rounded-3 border" novalidate>
                                        <div class="mb-2">
                                            <label for="helpName" class="form-label small fw-bold">Your Name</label>
                                            <input type="text" id="helpName" class="form-control form-control-sm" required placeholder="Alex Morgan">
                                        </div>
                                        <div class="mb-2">
                                            <label for="helpEmail" class="form-label small fw-bold">Email</label>
                                            <input type="email" id="helpEmail" class="form-control form-control-sm" required placeholder="alex@example.com">
                                        </div>
                                        <div class="mb-3">
                                            <label for="helpMsg" class="form-label small fw-bold">Cooking Question</label>
                                            <textarea id="helpMsg" rows="3" class="form-control form-control-sm" required placeholder="How can I substitute heavy cream in pasta?"></textarea>
                                        </div>
                                        <button type="submit" class="btn btn-saffron w-100 btn-sm">Send Question to PraRoz</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(wrapper);
        bindSharedEvents();
    }

    /* ----------------------------------------------------------------------
       4. Recipe Cards & Interactive Recipe Modal
       ---------------------------------------------------------------------- */
    function createRecipeCardHTML(recipe, index) {
        const saved = isRecipeSaved(recipe.id);
        const delay = (index % 3) * 90;
        return `
            <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${delay}">
                <article class="recipe-card">
                    <div class="recipe-card-media">
                        <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
                        <span class="recipe-badge-top">${recipe.badge}</span>
                        <button type="button" class="recipe-save-btn ${saved ? 'is-saved' : ''}" data-save-id="${recipe.id}" aria-pressed="${saved}" aria-label="Save ${recipe.title}">
                            <i class="bi ${saved ? 'bi-heart-fill' : 'bi-heart'}"></i>
                        </button>
                    </div>
                    <div class="recipe-card-body">
                        <div class="recipe-meta">
                            <span><i class="bi bi-clock me-1"></i>${recipe.totalMinutes} mins</span>
                            <span><i class="bi bi-bar-chart me-1"></i>${recipe.difficulty}</span>
                            <span><i class="bi bi-star-fill me-1"></i>${recipe.rating}</span>
                        </div>
                        <h3 class="recipe-card-title">${recipe.title}</h3>
                        <p class="recipe-card-desc">${recipe.summary}</p>
                        <div class="recipe-card-footer">
                            <span class="small fw-semibold text-muted"><i class="bi bi-fire me-1 text-warning"></i>${recipe.calories}</span>
                            <button type="button" class="btn btn-sm btn-dark rounded-pill px-3 open-recipe-btn" data-recipe-id="${recipe.id}">
                                View Recipe <i class="bi bi-arrow-right ms-1"></i>
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        `;
    }

    function openRecipeModal(recipeId) {
        const recipe = getData().recipes.find((r) => r.id === recipeId);
        if (!recipe) return;

        currentModalRecipeId = recipeId;
        currentScale = 1;

        document.getElementById('recipeModalImage').src = recipe.image;
        document.getElementById('recipeModalImage').alt = recipe.title;
        document.getElementById('recipeModalBadge').textContent = `${recipe.categoryLabel} • ${recipe.badge}`;
        document.getElementById('recipeModalTitle').textContent = recipe.title;
        document.getElementById('recipeModalSummary').textContent = recipe.summary;
        document.getElementById('recipeModalTip').textContent = recipe.chefTip;
        document.getElementById('recipeModalMeta').innerHTML = `
            <span><i class="bi bi-clock me-1 text-warning"></i>Prep: ${recipe.prepTime}</span>
            <span><i class="bi bi-fire me-1 text-warning"></i>Cook: ${recipe.cookTime}</span>
            <span><i class="bi bi-bar-chart me-1 text-warning"></i>${recipe.difficulty}</span>
            <span><i class="bi bi-star-fill me-1 text-warning"></i>${recipe.rating}</span>
        `;

        document.querySelectorAll('.scale-btn').forEach((btn) => {
            const isOne = Number(btn.dataset.scale) === 1;
            btn.classList.toggle('btn-dark', isOne);
            btn.classList.toggle('btn-outline-dark', !isOne);
            btn.classList.toggle('active', isOne);
        });

        renderModalIngredients(recipe, 1);
        document.getElementById('recipeModalSteps').innerHTML = recipe.steps
            .map(
                (step, i) => `
                <div class="d-flex gap-3 align-items-start">
                    <span class="step-badge">${i + 1}</span>
                    <p class="mb-0 small text-dark">${step}</p>
                </div>`
            )
            .join('');

        syncModalSaveBtn(recipeId);
        const modalWaBtn = document.getElementById('modalShareWhatsappBtn');
        if (modalWaBtn) {
            const shareText = `Hello PraRoz Kitchen! Check out this recipe I'm viewing: *${recipe.title}* (${recipe.categoryLabel}, ${recipe.totalMinutes} mins, ${recipe.servings} servings). Can you share extra tips?`;
            modalWaBtn.href = buildWhatsAppUrl(shareText);
            modalWaBtn.dataset.waMessage = shareText;
        }
        bootstrap.Modal.getOrCreateInstance(document.getElementById('recipeDetailModal')).show();
    }

    function renderModalIngredients(recipe, scale) {
        const scaledServings = Math.max(1, Math.round(recipe.servings * scale * 10) / 10);
        document.getElementById('recipeModalServingsLabel').textContent = `${scaledServings} Servings`;
        document.getElementById('recipeModalIngredients').innerHTML = recipe.ingredients
            .map((ing) => {
                const qty = ing.amount ? formatQuantity(ing.amount * scale) : '';
                const text = [qty, ing.unit, ing.item].filter(Boolean).join(' ');
                return `
                    <label class="ingredient-check-item small">
                        <input type="checkbox" class="form-check-input mt-1 flex-shrink-0">
                        <span>${text}</span>
                    </label>`;
            })
            .join('');
    }

    function syncModalSaveBtn(recipeId) {
        const btn = document.getElementById('modalSaveRecipeBtn');
        if (!btn) return;
        const saved = isRecipeSaved(recipeId);
        btn.className = saved ? 'btn btn-danger rounded-pill px-3' : 'btn btn-outline-danger rounded-pill px-3';
        btn.innerHTML = `<i class="bi ${saved ? 'bi-heart-fill' : 'bi-heart'} me-1"></i><span>${saved ? 'Saved in Box' : 'Save Recipe'}</span>`;
    }

    /* ----------------------------------------------------------------------
       5. Recipe Grids & Filtering on Home & Category Pages
       ---------------------------------------------------------------------- */
    function initRecipeGrids() {
        const gridEl = document.querySelector('[data-recipe-grid]');
        if (!gridEl) return;

        const categoryMode = gridEl.getAttribute('data-recipe-grid'); // 'featured', 'all', or category id
        const searchInput = document.getElementById('recipeSearchInput');
        const filterBtns = document.querySelectorAll('[data-filter-btn]');
        const countEl = document.getElementById('recipeCountStatus');
        let activeTag = 'all';

        function renderGrid() {
            const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
            let list = getData().recipes.slice();

            if (categoryMode === 'featured') {
                list = list.filter((r) => r.featured);
            } else if (categoryMode !== 'all') {
                list = list.filter((r) => r.category === categoryMode);
            }

            if (activeTag === 'saved') {
                const saved = getSavedIds();
                list = list.filter((r) => saved.includes(r.id));
            } else if (activeTag === 'quick') {
                list = list.filter((r) => r.totalMinutes <= 25 || r.filterTags.includes('quick'));
            } else if (activeTag !== 'all') {
                list = list.filter((r) => r.filterTags.includes(activeTag) || r.category === activeTag);
            }

            if (query) {
                list = list.filter((r) => {
                    const haystack = `${r.title} ${r.summary} ${r.categoryLabel} ${r.badge} ${r.ingredients.map((i) => i.item).join(' ')}`.toLowerCase();
                    return haystack.includes(query);
                });
            }

            if (countEl) {
                countEl.textContent = `Showing ${list.length} recipe${list.length === 1 ? '' : 's'}`;
            }

            if (list.length === 0) {
                gridEl.innerHTML = `
                    <div class="col-12 text-center py-5">
                        <div class="p-5 bg-white rounded-4 border shadow-sm">
                            <i class="bi bi-journal-x fs-1 text-warning mb-3 d-block"></i>
                            <h4 class="font-display fw-bold">No matching recipes found</h4>
                            <p class="text-muted mb-3">Try clearing your search term or selecting a different filter.</p>
                            <button type="button" id="resetGridFiltersBtn" class="btn btn-saffron btn-sm">Reset Filters</button>
                        </div>
                    </div>
                `;
                const resetBtn = document.getElementById('resetGridFiltersBtn');
                if (resetBtn) {
                    resetBtn.addEventListener('click', () => {
                        activeTag = 'all';
                        if (searchInput) searchInput.value = '';
                        filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filterBtn === 'all'));
                        renderGrid();
                    });
                }
            } else {
                gridEl.innerHTML = list.map((r, i) => createRecipeCardHTML(r, i)).join('');
            }

            if (window.AOS) {
                window.AOS.refresh();
            }
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                activeTag = btn.dataset.filterBtn || 'all';
                filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
                renderGrid();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', renderGrid);
        }

        renderGrid();
    }

    /* ----------------------------------------------------------------------
       6. Video Masterclasses & Basic Skills Populators
       ---------------------------------------------------------------------- */
    let videoTimer = null;

    function initVideoMasterclasses() {
        const playlist = document.getElementById('videoPlaylistGrid');
        if (!playlist) return;

        const videos = getData().videos;
        let currentIdx = 0;

        function loadVideo(idx) {
            currentIdx = idx;
            const v = videos[idx];
            if (!v) return;

            if (videoTimer) {
                clearInterval(videoTimer);
                videoTimer = null;
            }
            document.getElementById('activeVideoThumb').src = v.image;
            document.getElementById('activeVideoBadge').textContent = v.category;
            document.getElementById('activeVideoDuration').textContent = v.duration;
            document.getElementById('activeVideoTitle').textContent = v.title;
            document.getElementById('activeVideoChef').textContent = `${v.chef} • ${v.takeaway}`;
            document.getElementById('activeVideoHighlights').innerHTML = v.highlights
                .map((h) => `<span><i class="bi bi-check2-circle text-warning me-1"></i>${h}</span>`)
                .join('');
            document.getElementById('activeVideoProgressBar').style.width = '12%';
            document.getElementById('activeVideoProgressLabel').textContent = 'Ready to play chapter preview';
            document.getElementById('toggleVideoReelBtn').innerHTML = '<i class="bi bi-play-fill me-1"></i>Play Guided Lesson';

            playlist.querySelectorAll('.video-pick-card').forEach((card, i) => {
                card.classList.toggle('border-warning', i === idx);
            });
        }

        playlist.innerHTML = videos
            .map(
                (v, i) => `
            <div class="col-md-6">
                <button type="button" class="btn text-start w-100 p-2 rounded-3 bg-dark border ${i === 0 ? 'border-warning' : 'border-secondary border-opacity-25'} video-pick-card text-white" data-vid-idx="${i}">
                    <div class="d-flex align-items-center gap-3">
                        <img src="${v.image}" alt="${v.title}" class="rounded-2 flex-shrink-0" style="width:76px;height:56px;object-fit:cover;">
                        <div class="min-w-0">
                            <span class="badge bg-warning bg-opacity-25 text-warning small mb-1">${v.duration}</span>
                            <div class="fw-semibold small text-truncate">${v.title}</div>
                            <div class="text-white-50" style="font-size:0.75rem;">${v.chef}</div>
                        </div>
                    </div>
                </button>
            </div>`
            )
            .join('');

        playlist.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-vid-idx]');
            if (btn) loadVideo(Number(btn.dataset.vidIdx));
        });

        const toggleBtn = document.getElementById('toggleVideoReelBtn');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                if (videoTimer) {
                    clearInterval(videoTimer);
                    videoTimer = null;
                    toggleBtn.innerHTML = '<i class="bi bi-play-fill me-1"></i>Resume Lesson';
                    return;
                }
                let pct = 15;
                toggleBtn.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Playing Guided Preview...';
                videoTimer = setInterval(() => {
                    pct += 5;
                    const bar = document.getElementById('activeVideoProgressBar');
                    const lbl = document.getElementById('activeVideoProgressLabel');
                    if (bar) bar.style.width = `${Math.min(pct, 100)}%`;
                    if (lbl) lbl.textContent = pct >= 100 ? 'Lesson preview complete!' : `Lesson progress: ${pct}%`;
                    if (pct >= 100) {
                        clearInterval(videoTimer);
                        videoTimer = null;
                        toggleBtn.innerHTML = '<i class="bi bi-arrow-repeat me-1"></i>Replay Lesson';
                    }
                }, 260);
            });
        }

        const vidModal = document.getElementById('videoMasterclassModal');
        if (vidModal) {
            vidModal.addEventListener('hidden.bs.modal', () => {
                if (videoTimer) {
                    clearInterval(videoTimer);
                    videoTimer = null;
                }
            });
        }

        loadVideo(0);
    }

    function initBasicSkills() {
        const grid = document.getElementById('basicSkillsGrid');
        if (!grid) return;
        grid.innerHTML = getData().skills
            .map(
                (s) => `
            <div class="col-md-6">
                <div class="p-3 bg-white rounded-3 border h-100">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <span class="d-inline-flex align-items-center justify-content-center rounded-3 bg-warning bg-opacity-25 text-dark" style="width:38px;height:38px;">
                            <i class="bi ${s.icon} fs-5"></i>
                        </span>
                        <span class="badge bg-dark text-warning rounded-pill">${s.level}</span>
                    </div>
                    <h6 class="font-display fw-bold mb-1">${s.title}</h6>
                    <p class="small text-muted mb-0">${s.summary}</p>
                </div>
            </div>`
            )
            .join('');
    }

    /* ----------------------------------------------------------------------
       7. Search, Saved Box, Converter & Event Wiring
       ---------------------------------------------------------------------- */
    function renderGlobalSearchResults(query) {
        const box = document.getElementById('globalSearchResults');
        if (!box) return;
        const q = query.trim().toLowerCase();
        const matches = getData().recipes
            .filter((r) => !q || `${r.title} ${r.categoryLabel} ${r.summary} ${r.badge}`.toLowerCase().includes(q))
            .slice(0, 8);

        if (matches.length === 0) {
            box.innerHTML = `<div class="col-12 text-center py-4 text-muted">No recipes match "${query}". Try "pasta", "pizza", "chocolate", or "burger".</div>`;
            return;
        }

        box.innerHTML = matches
            .map(
                (r) => `
            <div class="col-md-6">
                <div class="d-flex align-items-center gap-3 p-2 bg-white rounded-3 border shadow-sm h-100">
                    <img src="${r.image}" alt="${r.title}" class="rounded-3 flex-shrink-0" style="width:74px;height:74px;object-fit:cover;">
                    <div class="flex-grow-1 min-w-0">
                        <span class="badge bg-warning bg-opacity-25 text-dark mb-1" style="font-size:0.7rem;">${r.categoryLabel}</span>
                        <h6 class="fw-bold mb-1 text-truncate">${r.title}</h6>
                        <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none fw-bold text-dark open-recipe-btn" data-recipe-id="${r.id}">
                            Open Recipe <i class="bi bi-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>`
            )
            .join('');
    }

    function renderSavedModalBody() {
        const body = document.getElementById('savedBoxBody');
        if (!body) return;
        const saved = getSavedIds();
        const items = getData().recipes.filter((r) => saved.includes(r.id));

        if (items.length === 0) {
            body.innerHTML = `
                <div class="text-center py-4">
                    <i class="bi bi-heart fs-1 text-muted d-block mb-2"></i>
                    <h5 class="font-display fw-bold">Your Recipe Box is empty</h5>
                    <p class="text-muted small mb-0">Tap the heart icon on any recipe card to save your favorites here.</p>
                </div>`;
            return;
        }

        body.innerHTML = `
            <div class="row g-3">
                ${items
                    .map(
                        (r) => `
                    <div class="col-md-6">
                        <div class="d-flex align-items-center gap-3 p-2 bg-white rounded-3 border">
                            <img src="${r.image}" alt="${r.title}" class="rounded-3 flex-shrink-0" style="width:72px;height:72px;object-fit:cover;">
                            <div class="flex-grow-1 min-w-0">
                                <div class="small text-warning fw-bold">${r.categoryLabel}</div>
                                <div class="fw-bold text-truncate">${r.title}</div>
                                <div class="d-flex gap-2 mt-1">
                                    <button type="button" class="btn btn-dark btn-sm py-0 px-2 rounded-pill open-recipe-btn" data-recipe-id="${r.id}">Cook</button>
                                    <button type="button" class="btn btn-sm py-0 px-2 rounded-pill btn-outline-danger" data-save-id="${r.id}">Remove</button>
                                </div>
                            </div>
                        </div>
                    </div>`
                    )
                    .join('')}
            </div>`;
    }

    function updateConverter() {
        const valInput = document.getElementById('convInputVal');
        const modeSelect = document.getElementById('convMode');
        const out = document.getElementById('convResultText');
        if (!valInput || !modeSelect || !out) return;

        const v = parseFloat(valInput.value);
        if (Number.isNaN(v)) {
            out.textContent = 'Enter a number';
            return;
        }
        const m = modeSelect.value;
        const results = {
            cup_ml: `${(v * 236.588).toFixed(1)} ml`,
            oz_g: `${(v * 28.3495).toFixed(1)} g`,
            g_oz: `${(v / 28.3495).toFixed(2)} oz`,
            f_c: `${(((v - 32) * 5) / 9).toFixed(0)} °C`,
            c_f: `${((v * 9) / 5 + 32).toFixed(0)} °F`
        };
        out.textContent = results[m] || '';
    }

    function bindSharedEvents() {
        document.body.addEventListener('click', (e) => {
            const waLink = e.target.closest('[data-wa-share]');
            if (waLink) {
                const customMsg = waLink.dataset.waMessage;
                if (customMsg) {
                    waLink.href = buildWhatsAppUrl(customMsg);
                }
                const source = waLink.dataset.waSource || 'WhatsApp Button';
                const snippet = customMsg ? customMsg.slice(0, 64) : `Shared page greeting to ${DISPLAY_PHONE}`;
                logContactActivity('WhatsApp Share', `${source}: ${snippet}`, 'Opened');
                showToast(`Opening WhatsApp chat on ${DISPLAY_PHONE}...`, 'success');
                return;
            }

            const callLink = e.target.closest('[data-call-log]');
            if (callLink) {
                const source = callLink.dataset.callSource || 'Direct Call';
                logContactActivity('Voice Call', `${source} to ${DISPLAY_PHONE}`, 'Dialed');
                showToast(`Dialing ${DISPLAY_PHONE} — logged in Call Log`, 'success');
                return;
            }

            const recipeBtn = e.target.closest('.open-recipe-btn');
            if (recipeBtn) {
                const searchEl = document.getElementById('globalSearchModal');
                const savedEl = document.getElementById('savedBoxModal');
                if (searchEl && searchEl.classList.contains('show')) {
                    bootstrap.Modal.getInstance(searchEl)?.hide();
                }
                if (savedEl && savedEl.classList.contains('show')) {
                    bootstrap.Modal.getInstance(savedEl)?.hide();
                }
                openRecipeModal(recipeBtn.dataset.recipeId);
                return;
            }

            const saveBtn = e.target.closest('[data-save-id]');
            if (saveBtn) {
                toggleSaveRecipe(saveBtn.dataset.saveId);
                return;
            }

            const scaleBtn = e.target.closest('.scale-btn');
            if (scaleBtn && currentModalRecipeId) {
                currentScale = Number(scaleBtn.dataset.scale);
                document.querySelectorAll('.scale-btn').forEach((b) => {
                    const active = b === scaleBtn;
                    b.classList.toggle('btn-dark', active);
                    b.classList.toggle('btn-outline-dark', !active);
                    b.classList.toggle('active', active);
                });
                const recipe = getData().recipes.find((r) => r.id === currentModalRecipeId);
                if (recipe) renderModalIngredients(recipe, currentScale);
            }
        });

        const modalSaveBtn = document.getElementById('modalSaveRecipeBtn');
        if (modalSaveBtn) {
            modalSaveBtn.addEventListener('click', () => {
                if (currentModalRecipeId) toggleSaveRecipe(currentModalRecipeId);
            });
        }

        const searchInput = document.getElementById('globalSearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => renderGlobalSearchResults(e.target.value));
        }

        const searchModal = document.getElementById('globalSearchModal');
        if (searchModal) {
            searchModal.addEventListener('shown.bs.modal', () => {
                renderGlobalSearchResults(searchInput ? searchInput.value : '');
                searchInput?.focus();
            });
        }

        const savedModal = document.getElementById('savedBoxModal');
        if (savedModal) {
            savedModal.addEventListener('show.bs.modal', renderSavedModalBody);
        }

        const convVal = document.getElementById('convInputVal');
        const convMode = document.getElementById('convMode');
        if (convVal && convMode) {
            convVal.addEventListener('input', updateConverter);
            convMode.addEventListener('change', updateConverter);
            updateConverter();
        }

        const backTop = document.getElementById('backToTopBtn');
        if (backTop) {
            backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        }

        initVideoMasterclasses();
        initBasicSkills();
    }

    /* ----------------------------------------------------------------------
       8. Header Scroll, Offcanvas Auto-Close, Forms & AOS Init
       ---------------------------------------------------------------------- */
    function initPageChrome() {
        const navbar = document.querySelector('.site-navbar');
        const backTop = document.getElementById('backToTopBtn');

        function handleScroll() {
            const y = window.scrollY || window.pageYOffset;
            if (navbar) navbar.classList.toggle('is-scrolled', y > 36);
            if (backTop) backTop.classList.toggle('is-visible', y > 380);
        }
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        // Auto-close mobile offcanvas when anchor link clicked
        const offcanvasEl = document.getElementById('mobileOffcanvasNav');
        if (offcanvasEl && window.bootstrap) {
            offcanvasEl.querySelectorAll('a[href^="#"]').forEach((link) => {
                link.addEventListener('click', () => {
                    bootstrap.Offcanvas.getInstance(offcanvasEl)?.hide();
                });
            });
        }

        // Contact Page WhatsApp Shared Message Builder & Call Log Controls
        renderCallLogTable();
        const waForm = document.getElementById('waQuickMessageForm');
        const waTextInput = document.getElementById('waMessageInput');
        const waNameInput = document.getElementById('waSenderName');
        const waTopicSelect = document.getElementById('waTopicSelect');
        const waPreview = document.getElementById('waSharedPreview');

        function syncWaPreview() {
            if (!waPreview || !waTextInput) return;
            const sender = (waNameInput?.value || '').trim() || 'A PraRoz Home Cook';
            const topic = waTopicSelect?.value || 'Recipe Question';
            const body = waTextInput.value.trim() || 'Hello PraRoz! I would like recipe advice and kitchen support.';
            waPreview.textContent = `Hi PraRoz Kitchen (${DISPLAY_PHONE}), I'm ${sender}. Topic: ${topic}. Message: ${body}`;
        }

        if (waForm && waTextInput) {
            [waNameInput, waTopicSelect, waTextInput].forEach((el) => {
                el?.addEventListener('input', syncWaPreview);
                el?.addEventListener('change', syncWaPreview);
            });
            document.querySelectorAll('[data-wa-preset]').forEach((chip) => {
                chip.addEventListener('click', () => {
                    waTextInput.value = chip.dataset.waPreset || '';
                    syncWaPreview();
                });
            });
            syncWaPreview();

            waForm.addEventListener('submit', (e) => {
                e.preventDefault();
                syncWaPreview();
                const fullMsg = waPreview ? waPreview.textContent : waTextInput.value;
                const url = buildWhatsAppUrl(fullMsg);
                logContactActivity('WhatsApp Share', `Custom Message: ${fullMsg.slice(0, 68)}...`, 'Sent');
                showToast(`Launching WhatsApp shared message to ${DISPLAY_PHONE}`, 'success');
                window.open(url, '_blank', 'noopener,noreferrer');
            });
        }

        const callbackForm = document.getElementById('callbackRequestForm');
        if (callbackForm) {
            callbackForm.addEventListener('submit', (event) => {
                event.preventDefault();
                event.stopPropagation();
                if (callbackForm.checkValidity()) {
                    const caller = document.getElementById('cbName')?.value.trim() || 'Guest';
                    const phone = document.getElementById('cbPhone')?.value.trim() || DISPLAY_PHONE;
                    const topic = document.getElementById('cbTopic')?.value || 'Kitchen Support';
                    logContactActivity('Callback Request', `${caller} (${phone}) — ${topic}`, 'Queued');
                    showToast('Callback logged! Our chef desk will reach out shortly.', 'success');
                    callbackForm.reset();
                    callbackForm.classList.remove('was-validated');
                } else {
                    callbackForm.classList.add('was-validated');
                }
            });
        }

        const clearLogBtn = document.getElementById('clearCallLogBtn');
        if (clearLogBtn) {
            clearLogBtn.addEventListener('click', () => {
                saveCallLogs(getDefaultCallLogs());
                showToast('Call log reset to default studio records.', 'secondary');
            });
        }

        // Bootstrap client-side validation for newsletter & contact forms
        document.querySelectorAll('.needs-validation:not(#callbackRequestForm)').forEach((form) => {
            form.addEventListener('submit', (event) => {
                event.preventDefault();
                event.stopPropagation();
                if (form.checkValidity()) {
                    showToast('Thank you! Your message / subscription has been confirmed.', 'success');
                    form.reset();
                    form.classList.remove('was-validated');
                } else {
                    form.classList.add('was-validated');
                }
            });
        });

        // Stat counters animation on About page
        const counters = document.querySelectorAll('[data-counter-target]');
        if (counters.length && 'IntersectionObserver' in window) {
            const obs = new IntersectionObserver(
                (entries, observer) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const el = entry.target;
                        const target = Number(el.dataset.counterTarget || 0);
                        const suffix = el.dataset.counterSuffix || '';
                        let start = 0;
                        const step = Math.max(1, Math.ceil(target / 40));
                        const timer = setInterval(() => {
                            start += step;
                            if (start >= target) {
                                el.textContent = `${target}${suffix}`;
                                clearInterval(timer);
                            } else {
                                el.textContent = `${start}${suffix}`;
                            }
                        }, 28);
                        observer.unobserve(el);
                    });
                },
                { threshold: 0.3 }
            );
            counters.forEach((c) => obs.observe(c));
        }

        // Keyboard shortcut '/' to open search
        document.addEventListener('keydown', (e) => {
            if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) {
                e.preventDefault();
                const sm = document.getElementById('globalSearchModal');
                if (sm && window.bootstrap) bootstrap.Modal.getOrCreateInstance(sm).show();
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        injectSharedUI();
        initRecipeGrids();
        initPageChrome();
        updateSavedCounters();

        if (window.AOS) {
            try {
                window.AOS.init({
                    duration: 750,
                    easing: 'ease-out-cubic',
                    once: true,
                    offset: 48
                });
            } catch (err) {
                // Graceful fallback if AOS fails
            }
        }
    });
})();
