/* ==========================================================================
   iPhone Toolkit Việt Nam — Core Application Logic (Pure Vanilla JS)
   ========================================================================== */
(function () {
  'use strict';

  const CATEGORY_LABELS = {
    sideload: 'Sideload & cài đặt',
    customize: 'Tùy biến',
    emulator: 'Giả lập',
    media: 'Đa phương tiện',
    files: 'Tệp tin',
    productivity: 'Năng suất',
    safety: 'An toàn',
    developer: 'Lập trình'
  };

  const DEVICE_MODELS = {
    'iphone-11': {
      label: 'iPhone 11',
      isIphone11: true,
      maxIos: null,
      hwNote: ''
    },
    'iphone-11-pro': {
      label: 'iPhone 11 Pro / 11 Pro Max',
      isIphone11: true,
      maxIos: null,
      hwNote: ''
    },
    'iphone-8-x': {
      label: 'iPhone 8 / 8 Plus / iPhone X',
      isIphone11: false,
      maxIos: [16, 7, 99],
      hwNote: 'Lưu ý phần cứng: Dòng iPhone 8 / 8 Plus / iPhone X chính thức hỗ trợ tối đa đến nhánh iOS 16.7.x.'
    },
    'iphone-xr-xs': {
      label: 'iPhone XR / XS / XS Max',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-se': {
      label: 'iPhone SE (2020 / 2022)',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-12': {
      label: 'iPhone 12 Series',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-13': {
      label: 'iPhone 13 Series',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-14': {
      label: 'iPhone 14 Series',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-15': {
      label: 'iPhone 15 Series',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-16': {
      label: 'iPhone 16 Series',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-16e': {
      label: 'iPhone 16e',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-17': {
      label: 'iPhone 17',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-air': {
      label: 'iPhone Air',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    },
    'iphone-17-pro': {
      label: 'iPhone 17 Pro / 17 Pro Max',
      isIphone11: false,
      maxIos: null,
      hwNote: ''
    }
  };

  const FAVORITES_STORAGE_KEY = 'iphone-toolkit:favorites:v1';
  const COMPARE_STORAGE_KEY = 'iphone-toolkit:compare:v1';
  const MAX_COMPARE = 3;
  const viCollator = new Intl.Collator('vi', { sensitivity: 'base' });

  const state = {
    tools: [],
    toolsById: new Map(),
    sortedOrders: {
      'name-asc': [],
      'updated-desc': [],
      'updated-asc': []
    },
    mountedSortBy: '',
    cardNodes: new Map(),
    verifiedCount: 0,
    filteredTools: [],
    favorites: new Set(),
    compareIds: [],
    compareNotice: '',
    isSample: false,
    dataLoaded: false,
    activeToolId: null,
    lastFocusedElement: null,
    lastDeviceCheckKey: '',
    deferredInstallPrompt: null
  };

  const dom = {};

  /* ------------------------------------------------------------------------
     Security & Parsing Helpers (Anti-XSS, HTTP/HTTPS only, Vietnamese text)
     ------------------------------------------------------------------------ */

  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeHttpUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch (_) {
      return '';
    }
    return '';
  }

  function foldVietnamese(text) {
    if (!text) return '';
    return String(text)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function foldVietnameseClean(text) {
    const folded = foldVietnamese(text);
    if (!folded) return '';
    return folded
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function categoryLabel(slug) {
    if (slug === null || slug === undefined) return 'Chưa phân loại';
    const raw = String(slug).trim();
    if (!raw) return 'Chưa phân loại';
    if (Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, raw)) {
      return CATEGORY_LABELS[raw];
    }
    const lower = raw.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, lower)) {
      return CATEGORY_LABELS[lower];
    }
    return raw;
  }

  function shortLicenseLabel(rawLicense) {
    if (rawLicense === null || rawLicense === undefined) return 'Chưa xác minh';
    const raw = String(rawLicense).trim();
    if (!raw || raw.toLowerCase() === 'chưa xác minh') return 'Chưa xác minh';
    if (raw.toUpperCase().startsWith('NOASSERTION')) {
      return 'Chưa nhận diện SPDX';
    }
    let short = raw;
    const parenIdx = short.indexOf(' (');
    if (parenIdx !== -1) {
      short = short.slice(0, parenIdx).trim();
    }
    const semiIdx = short.indexOf(';');
    if (semiIdx !== -1) {
      short = short.slice(0, semiIdx).trim();
    }
    if (!short) return 'Chưa xác minh';
    if (short.toUpperCase().startsWith('NOASSERTION')) {
      return 'Chưa nhận diện SPDX';
    }
    return short;
  }

  function parseIphone11Support(rawVal) {
    if (rawVal === true) {
      return { supported: true, unknown: false, label: 'Có hỗ trợ' };
    }
    if (rawVal === false) {
      return { supported: false, unknown: false, label: 'Không hỗ trợ' };
    }
    if (typeof rawVal === 'string') {
      const raw = rawVal.trim();
      const lower = raw.toLowerCase();
      if (
        !raw ||
        lower === 'chưa xác minh' ||
        lower === 'chưa rõ' ||
        lower === 'không rõ' ||
        lower === 'unknown' ||
        lower === 'n/a' ||
        lower.startsWith('chưa ')
      ) {
        return { supported: false, unknown: true, label: raw || 'Chưa rõ' };
      }
      if (lower === 'false' || lower === 'no' || lower.startsWith('không')) {
        return { supported: false, unknown: false, label: raw };
      }
      if (
        lower === 'true' ||
        lower === 'yes' ||
        lower.startsWith('có') ||
        lower.includes('hỗ trợ') ||
        lower.includes('tương thích') ||
        lower === 'supported'
      ) {
        return {
          supported: true,
          unknown: false,
          label: lower === 'true' ? 'Có hỗ trợ' : raw
        };
      }
      return { supported: true, unknown: false, label: raw };
    }
    return { supported: false, unknown: true, label: 'Chưa rõ' };
  }

  function parseIosVersion(rawVal) {
    if (rawVal === null || rawVal === undefined) return null;
    const raw = String(rawVal).trim();
    if (!raw) return null;
    const lower = raw.toLowerCase();
    if (
      lower.includes('chưa xác minh') ||
      lower.includes('chưa rõ') ||
      lower.includes('không rõ') ||
      lower === 'unknown' ||
      lower === 'n/a'
    ) {
      return null;
    }
    const match = raw.match(/(\d+)(?:\.(\d+))?(?:\.(\d+))?/);
    if (!match) return null;
    const major = parseInt(match[1], 10);
    if (Number.isNaN(major) || major < 1 || major > 35) return null;
    const minor = match[2] !== undefined ? parseInt(match[2], 10) : 0;
    const patch = match[3] !== undefined ? parseInt(match[3], 10) : 0;
    return [major, minor, patch];
  }

  function compareVersions(verA, verB) {
    for (let i = 0; i < 3; i += 1) {
      const a = verA[i] || 0;
      const b = verB[i] || 0;
      if (a > b) return 1;
      if (a < b) return -1;
    }
    return 0;
  }

  function formatVersionTuple(ver) {
    if (!ver) return 'chưa rõ';
    if (ver[2] > 0) return `${ver[0]}.${ver[1]}.${ver[2]}`;
    return `${ver[0]}.${ver[1]}`;
  }

  function parseTimestamp(rawDate) {
    if (typeof rawDate !== 'string') return null;
    const trimmed = rawDate.trim();
    if (!trimmed) return null;
    const lower = trimmed.toLowerCase();
    if (lower.includes('chưa') || lower.includes('không rõ') || lower === 'n/a') {
      return null;
    }
    const ts = Date.parse(trimmed);
    return Number.isNaN(ts) ? null : ts;
  }

  function normalizeTool(raw, index) {
    const obj = raw && typeof raw === 'object' ? raw : {};
    const id = String(obj.id || `tool-${index + 1}`).trim();
    const name = String(obj.name || 'Chưa đặt tên').trim();
    const category = String(obj.category || '').trim() || 'Chưa phân loại';
    const description_vi = String(obj.description_vi || '').trim() || 'Chưa có mô tả chi tiết.';
    const github_url = sanitizeHttpUrl(obj.github_url);
    const homepage = sanitizeHttpUrl(obj.homepage);
    const ios_min = String(obj.ios_min ?? '').trim();
    const iphone11 = typeof obj.iphone11 === 'boolean' ? obj.iphone11 : String(obj.iphone11 ?? '').trim();
    const license = String(obj.license || '').trim() || 'Chưa xác minh';
    const last_updated = String(obj.last_updated ?? '').trim();
    const install_method_vi = String(obj.install_method_vi || '').trim() || 'Chưa xác minh';
    const risk_vi = String(obj.risk_vi || '').trim() || 'Chưa xác minh';
    const verified = obj.verified === true;
    const source_note = String(obj.source_note ?? '').trim();

    const iphone11Info = parseIphone11Support(iphone11);
    const iosMinTuple = parseIosVersion(ios_min);
    const updatedTs = parseTimestamp(last_updated);
    const categoryDisplay = categoryLabel(category);
    const shortLicense = shortLicenseLabel(license);
    const iosDisplay = iosMinTuple ? `iOS ${ios_min}+` : 'Chưa xác minh';
    const updatedDisplay = last_updated || 'Chưa xác minh';

    const searchHaystackRaw = `${name} ${id} ${category} ${categoryDisplay} ${description_vi} ${license} ${install_method_vi}`.toLowerCase();
    const searchHaystackFolded = foldVietnamese(searchHaystackRaw);
    const searchHaystackClean = foldVietnameseClean(searchHaystackRaw);

    return {
      id,
      name,
      category,
      description_vi,
      github_url,
      homepage,
      ios_min,
      iphone11,
      license,
      last_updated,
      install_method_vi,
      risk_vi,
      verified,
      source_note,
      _iphone11: iphone11Info,
      _iosMinTuple: iosMinTuple,
      _updatedTs: updatedTs,
      _categoryDisplay: categoryDisplay,
      _shortLicense: shortLicense,
      _iosDisplay: iosDisplay,
      _updatedDisplay: updatedDisplay,
      _searchRaw: searchHaystackRaw,
      _searchFolded: searchHaystackFolded,
      _searchClean: searchHaystackClean
    };
  }

  /* ------------------------------------------------------------------------
     Local Storage Helpers (Favorites & Compare Selection)
     ------------------------------------------------------------------------ */

  function readStorageArray(key) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item) => typeof item === 'string' && item.trim().length > 0);
    } catch (_) {
      return [];
    }
  }

  function writeStorageArray(key, arr) {
    try {
      window.localStorage.setItem(key, JSON.stringify(arr));
    } catch (_) {
      // Ignore storage quota / private mode restrictions
    }
  }

  function loadPersistedSelections() {
    state.favorites = new Set(readStorageArray(FAVORITES_STORAGE_KEY));
    const savedCompare = readStorageArray(COMPARE_STORAGE_KEY);
    const uniqueCompare = [];
    for (const id of savedCompare) {
      if (!uniqueCompare.includes(id)) {
        uniqueCompare.push(id);
        if (uniqueCompare.length >= MAX_COMPARE) break;
      }
    }
    state.compareIds = uniqueCompare;
  }

  function saveFavorites() {
    writeStorageArray(FAVORITES_STORAGE_KEY, Array.from(state.favorites));
  }

  function saveCompareIds() {
    writeStorageArray(COMPARE_STORAGE_KEY, state.compareIds);
  }

  function getActiveFavoritesCount() {
    let count = 0;
    for (const id of state.favorites) {
      if (state.toolsById.has(id)) count += 1;
    }
    return count;
  }

  function getActiveCompareTools() {
    const tools = [];
    for (const id of state.compareIds) {
      const tool = state.toolsById.get(id);
      if (tool) tools.push(tool);
    }
    return tools;
  }

  function extractToolsPayload(payload) {
    if (Array.isArray(payload)) {
      return { list: payload, explicitSample: false };
    }
    if (payload && typeof payload === 'object' && Array.isArray(payload.tools)) {
      return { list: payload.tools, explicitSample: payload.is_sample === true };
    }
    throw new Error('Dữ liệu JSON không đúng cấu trúc mảng công cụ.');
  }

  /* ------------------------------------------------------------------------
     Data Fetching (Primary: data/tools.json -> Fallback: data/tools.sample.json)
     ------------------------------------------------------------------------ */

  async function loadToolsData() {
    let rawList = [];
    let usingSample = false;

    try {
      const primaryRes = await fetch('./data/tools.json', {
        headers: { Accept: 'application/json' }
      });
      if (!primaryRes.ok) {
        throw new Error(`HTTP ${primaryRes.status}`);
      }
      const primaryJson = await primaryRes.json();
      const extracted = extractToolsPayload(primaryJson);
      rawList = extracted.list;
      usingSample = extracted.explicitSample;
    } catch (_) {
      const sampleRes = await fetch('./data/tools.sample.json', {
        headers: { Accept: 'application/json' }
      });
      if (!sampleRes.ok) {
        throw new Error(`Không thể tải dữ liệu mẫu (HTTP ${sampleRes.status})`);
      }
      const sampleJson = await sampleRes.json();
      const extracted = extractToolsPayload(sampleJson);
      rawList = extracted.list;
      usingSample = true;
    }

    state.tools = rawList.map(normalizeTool);
    state.toolsById = new Map(state.tools.map((tool) => [tool.id, tool]));
    state.verifiedCount = state.tools.reduce((acc, tool) => acc + (tool.verified ? 1 : 0), 0);
    state.isSample = usingSample;
    state.dataLoaded = true;

    // Precompute sorted orders once using cached Vietnamese collator
    const byNameAsc = state.tools.slice().sort((a, b) => viCollator.compare(a.name, b.name));
    byNameAsc.forEach((tool, idx) => {
      tool._nameRank = idx;
    });
    const byUpdatedDesc = byNameAsc.slice().sort((a, b) => {
      if (a._updatedTs !== null && b._updatedTs !== null && a._updatedTs !== b._updatedTs) {
        return b._updatedTs - a._updatedTs;
      }
      if (a._updatedTs !== null && b._updatedTs === null) return -1;
      if (a._updatedTs === null && b._updatedTs !== null) return 1;
      return a._nameRank - b._nameRank;
    });
    const byUpdatedAsc = byNameAsc.slice().sort((a, b) => {
      if (a._updatedTs !== null && b._updatedTs !== null && a._updatedTs !== b._updatedTs) {
        return a._updatedTs - b._updatedTs;
      }
      if (a._updatedTs !== null && b._updatedTs === null) return -1;
      if (a._updatedTs === null && b._updatedTs !== null) return 1;
      return a._nameRank - b._nameRank;
    });
    state.sortedOrders = {
      'name-asc': byNameAsc,
      'updated-desc': byUpdatedDesc,
      'updated-asc': byUpdatedAsc
    };

    // Prune stale compare IDs that do not exist in the loaded dataset
    if (!usingSample) {
      const validCompare = state.compareIds.filter((id) => state.toolsById.has(id)).slice(0, MAX_COMPARE);
      if (validCompare.length !== state.compareIds.length) {
        state.compareIds = validCompare;
        saveCompareIds();
      }
    }
  }

  /* ------------------------------------------------------------------------
     DOM Initialization & Dynamic Filters
     ------------------------------------------------------------------------ */

  function cacheDom() {
    dom.sampleBanner = document.getElementById('sample-banner');
    dom.pwaBadgeText = document.getElementById('pwa-badge-text');
    dom.pwaInstallBtn = document.getElementById('pwa-install-btn');

    dom.statCount = document.getElementById('stat-count');
    dom.statVerified = document.getElementById('stat-verified');
    dom.statSource = document.getElementById('stat-source');
    dom.statSourceSub = document.getElementById('stat-source-sub');

    dom.searchInput = document.getElementById('search-input');
    dom.clearSearchBtn = document.getElementById('clear-search-btn');
    dom.filterCategory = document.getElementById('filter-category');
    dom.filterIos = document.getElementById('filter-ios');
    dom.filterLicense = document.getElementById('filter-license');
    dom.sortSelect = document.getElementById('sort-select');
    dom.filterIphone11 = document.getElementById('filter-iphone11');
    dom.filterFavorites = document.getElementById('filter-favorites');
    dom.filterFavoritesCard = dom.filterFavorites ? dom.filterFavorites.closest('.checkbox-card-fav') : null;
    dom.favoritesCount = document.getElementById('favorites-count');
    dom.resetFiltersBtn = document.getElementById('reset-filters-btn');
    dom.shareLinkBtn = document.getElementById('share-link-btn');
    dom.shareStatus = document.getElementById('share-status');
    dom.toolsSection = document.getElementById('tools-section');
    dom.backToFiltersBtn = document.getElementById('back-to-filters-btn');

    dom.resultsBar = document.getElementById('results-bar');
    dom.resultsSummary = document.getElementById('results-summary');
    dom.resultsIosNote = document.getElementById('results-ios-note');

    dom.compareBar = document.getElementById('compare-bar');
    dom.compareBarStatus = document.getElementById('compare-bar-status');
    dom.compareJumpBtn = document.getElementById('compare-jump-btn');
    dom.compareBarClearBtn = document.getElementById('compare-bar-clear-btn');
    dom.compareBarChips = document.getElementById('compare-bar-chips');
    dom.compareBarNotice = document.getElementById('compare-bar-notice');

    dom.compareSection = document.getElementById('compare-section');
    dom.compareClearBtn = document.getElementById('compare-clear-btn');
    dom.compareEmpty = document.getElementById('compare-empty');
    dom.compareEmptyCta = document.getElementById('compare-empty-cta');
    dom.compareContent = document.getElementById('compare-content');
    dom.compareHint = document.getElementById('compare-hint');
    dom.compareThead = document.getElementById('compare-thead');
    dom.compareTbody = document.getElementById('compare-tbody');

    dom.toolsGrid = document.getElementById('tools-grid');
    dom.emptyState = document.getElementById('empty-state');
    dom.emptyStateTitle = document.getElementById('empty-state-title');
    dom.emptyStateDesc = document.getElementById('empty-state-desc');
    dom.emptyResetBtn = document.getElementById('empty-reset-btn');

    dom.deviceModel = document.getElementById('device-model');
    dom.deviceIos = document.getElementById('device-ios');
    dom.deviceCheckBtn = document.getElementById('device-check-btn');
    dom.deviceCheckResults = document.getElementById('device-check-results');
    dom.presetChips = Array.from(document.querySelectorAll('[data-ios-preset]'));

    dom.modal = document.getElementById('tool-modal');
    dom.modalPanel = dom.modal.querySelector('.modal-panel');
    dom.modalCategory = document.getElementById('modal-category');
    dom.modalTitle = document.getElementById('modal-title');
    dom.modalBody = document.getElementById('modal-body');
    dom.modalQuickActions = document.getElementById('modal-quick-actions');
    dom.modalCompareNotice = document.getElementById('modal-compare-notice');
    dom.modalLinks = document.getElementById('modal-links');
    dom.modalCloseBtn = document.getElementById('modal-close-btn');
    dom.modalFooterClose = document.getElementById('modal-footer-close');

    dom.bgLandmarks = [
      dom.backToFiltersBtn,
      document.querySelector('.skip-link'),
      dom.sampleBanner,
      document.querySelector('.site-header'),
      document.getElementById('main-content'),
      document.querySelector('.site-footer')
    ].filter(Boolean);
  }

  function populateSelectOptions(selectEl, defaultLabel, items) {
    const currentValue = selectEl.value;
    const seen = new Set();
    const uniqueOptions = [];

    for (const item of items) {
      const val = typeof item === 'object' && item !== null ? item.value : item;
      const label = typeof item === 'object' && item !== null ? item.label : item;
      if (!val || seen.has(val)) continue;
      seen.add(val);
      uniqueOptions.push({ value: val, label: label || val });
    }

    uniqueOptions.sort((a, b) => viCollator.compare(a.label, b.label));

    let html = `<option value="">${escapeHtml(defaultLabel)}</option>`;
    for (const opt of uniqueOptions) {
      html += `<option value="${escapeHtml(opt.value)}">${escapeHtml(opt.label)}</option>`;
    }
    selectEl.innerHTML = html;

    if (currentValue && seen.has(currentValue)) {
      selectEl.value = currentValue;
    }
  }

  function populateDynamicFilters() {
    populateSelectOptions(
      dom.filterCategory,
      'Tất cả nhóm',
      state.tools.map((t) => ({
        value: t.category,
        label: t._categoryDisplay
      }))
    );
    populateSelectOptions(
      dom.filterLicense,
      'Tất cả giấy phép',
      state.tools.map((t) => t._shortLicense)
    );
  }

  /* ------------------------------------------------------------------------
     Reusable Tool Card Nodes + Favorites & Compare State Sync
     ------------------------------------------------------------------------ */

  function buildToolCardNodes() {
    state.cardNodes.clear();
    const template = document.createElement('template');

    for (const tool of state.tools) {
      const verifiedBadge = tool.verified
        ? '<span class="badge badge-verified">✓ Đã xác minh</span>'
        : '<span class="badge badge-unverified">Chưa xác minh</span>';

      const iosBadgeSlot = tool._iosMinTuple
        ? '<span class="badge badge-ios-ok" data-role="ios-ok-badge" hidden></span>'
        : '<span class="badge badge-ios-unknown">? iOS chưa xác minh</span>';

      const iosChipClass = tool._iosMinTuple ? 'meta-chip' : 'meta-chip meta-chip-unknown';
      const iphone11ChipClass = tool._iphone11.unknown ? 'meta-chip meta-chip-unknown' : 'meta-chip';

      template.innerHTML = `
        <article class="tool-card" data-tool-id="${escapeHtml(tool.id)}">
          <div class="tool-card-top">
            <div class="tool-badges">
              <span class="badge badge-cyan">${escapeHtml(tool._categoryDisplay)}</span>
              ${verifiedBadge}
              ${iosBadgeSlot}
            </div>
            <h3 class="tool-name">${escapeHtml(tool.name)}</h3>
            <p class="tool-desc">${escapeHtml(tool.description_vi)}</p>
          </div>

          <div>
            <ul class="tool-meta-list" aria-label="Thông số tóm tắt">
              <li class="${iosChipClass}">iOS tối thiểu: <strong>${escapeHtml(tool._iosDisplay)}</strong></li>
              <li class="${iphone11ChipClass}">iPhone 11: <strong>${escapeHtml(tool._iphone11.label)}</strong></li>
              <li class="meta-chip">Giấy phép: <strong>${escapeHtml(tool._shortLicense)}</strong></li>
            </ul>

            <div class="tool-card-footer">
              <span class="tool-updated">Kiểm chứng: ${escapeHtml(tool._updatedDisplay)}</span>
              <div class="tool-card-actions">
                <button
                  type="button"
                  class="card-action-btn card-fav-btn"
                  data-action="favorite"
                  data-tool-id="${escapeHtml(tool.id)}"
                  aria-pressed="false"
                  aria-label="Thêm ${escapeHtml(tool.name)} vào yêu thích"
                  title="Yêu thích"
                >☆</button>
                <button
                  type="button"
                  class="card-action-btn card-compare-btn"
                  data-action="compare"
                  data-tool-id="${escapeHtml(tool.id)}"
                  aria-pressed="false"
                  aria-label="Chọn ${escapeHtml(tool.name)} để so sánh"
                >+ So sánh</button>
                <button
                  type="button"
                  class="tool-detail-btn"
                  data-action="detail"
                  data-tool-id="${escapeHtml(tool.id)}"
                  aria-label="Xem chi tiết công cụ ${escapeHtml(tool.name)}"
                >Chi tiết →</button>
              </div>
            </div>
          </div>
        </article>
      `.trim();

      const card = template.content.firstElementChild;
      state.cardNodes.set(tool.id, {
        card,
        iosOkBadge: card.querySelector('[data-role="ios-ok-badge"]'),
        favBtn: card.querySelector('[data-action="favorite"]'),
        compareBtn: card.querySelector('[data-action="compare"]'),
        lastIosLabel: '',
        iosBadgeHidden: true,
        isHidden: false
      });
    }

    // Mount all cards once in default name-asc order so filters only toggle hidden
    const frag = document.createDocumentFragment();
    for (const tool of state.sortedOrders['name-asc']) {
      const refs = state.cardNodes.get(tool.id);
      if (refs) frag.appendChild(refs.card);
    }
    dom.toolsGrid.replaceChildren(frag);
    state.mountedSortBy = 'name-asc';

    syncAllCardActionStates();
  }

  function syncCardActionState(toolId) {
    const tool = state.toolsById.get(toolId);
    const refs = state.cardNodes.get(toolId);
    if (!tool || !refs) return;

    const isFav = state.favorites.has(toolId);
    const isCompared = state.compareIds.includes(toolId);
    const compareAtLimit = state.compareIds.length >= MAX_COMPARE && !isCompared;

    refs.card.classList.toggle('is-favorite', isFav);
    refs.card.classList.toggle('is-compared', isCompared);

    if (refs.favBtn) {
      refs.favBtn.classList.toggle('is-active', isFav);
      refs.favBtn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
      const favLabel = isFav
        ? `Bỏ ${tool.name} khỏi yêu thích`
        : `Thêm ${tool.name} vào yêu thích`;
      refs.favBtn.setAttribute('aria-label', favLabel);
      refs.favBtn.setAttribute('title', isFav ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích');
      refs.favBtn.textContent = isFav ? '★' : '☆';
    }

    if (refs.compareBtn) {
      refs.compareBtn.classList.toggle('is-active', isCompared);
      refs.compareBtn.classList.toggle('is-limit', compareAtLimit);
      refs.compareBtn.setAttribute('aria-pressed', isCompared ? 'true' : 'false');
      refs.compareBtn.setAttribute(
        'aria-label',
        isCompared
          ? `Bỏ ${tool.name} khỏi danh sách so sánh`
          : `Chọn ${tool.name} để so sánh`
      );
      refs.compareBtn.textContent = isCompared ? '✓ Đã chọn' : '+ So sánh';
    }
  }

  function syncAllCardActionStates() {
    for (const toolId of state.cardNodes.keys()) {
      syncCardActionState(toolId);
    }
  }

  function updateFavoritesBadge() {
    const count = getActiveFavoritesCount();
    if (dom.favoritesCount) {
      dom.favoritesCount.textContent = String(count);
    }
    if (dom.filterFavorites) {
      dom.filterFavorites.setAttribute(
        'aria-label',
        `Chỉ hiển thị công cụ yêu thích (${count} mục)`
      );
    }
  }

  function toggleFavorite(toolId) {
    if (!state.toolsById.has(toolId)) return;

    if (state.favorites.has(toolId)) {
      state.favorites.delete(toolId);
    } else {
      state.favorites.add(toolId);
    }

    saveFavorites();
    updateFavoritesBadge();
    syncCardActionState(toolId);

    if (state.activeToolId === toolId) {
      renderModalQuickActions(state.toolsById.get(toolId));
    }

    if (dom.filterFavorites && dom.filterFavorites.checked) {
      applyFiltersAndRender();
    }
  }

  function renderModalCompareNotice() {
    if (!dom.modalCompareNotice) return;
    if (state.compareNotice && !dom.modal.hidden) {
      dom.modalCompareNotice.textContent = state.compareNotice;
      dom.modalCompareNotice.hidden = false;
    } else {
      dom.modalCompareNotice.textContent = '';
      dom.modalCompareNotice.hidden = true;
    }
  }

  function toggleCompare(toolId) {
    if (!state.toolsById.has(toolId)) return;

    const wasAtLimit = state.compareIds.length >= MAX_COMPARE;
    const existingIndex = state.compareIds.indexOf(toolId);
    if (existingIndex !== -1) {
      state.compareIds.splice(existingIndex, 1);
      state.compareNotice = '';
    } else if (state.compareIds.length >= MAX_COMPARE) {
      state.compareNotice =
        'Chỉ chọn tối đa 3 công cụ để so sánh cùng lúc. Hãy bỏ bớt 1 mục hoặc nhấn "Xóa lựa chọn" trước khi thêm mới.';
      renderCompareBar();
      renderModalCompareNotice();
      return;
    } else {
      state.compareIds.push(toolId);
      state.compareNotice = '';
    }

    const isAtLimit = state.compareIds.length >= MAX_COMPARE;
    saveCompareIds();
    if (wasAtLimit !== isAtLimit) {
      syncAllCardActionStates();
    } else {
      syncCardActionState(toolId);
    }
    renderCompareUI();

    if (state.activeToolId) {
      renderModalQuickActions(state.toolsById.get(state.activeToolId));
    }
  }

  function removeCompareTool(toolId, focusContext) {
    const idx = state.compareIds.indexOf(toolId);
    if (idx === -1) return;
    const wasAtLimit = state.compareIds.length >= MAX_COMPARE;
    state.compareIds.splice(idx, 1);
    state.compareNotice = '';
    const isAtLimit = state.compareIds.length >= MAX_COMPARE;

    saveCompareIds();
    if (wasAtLimit !== isAtLimit) {
      syncAllCardActionStates();
    } else {
      syncCardActionState(toolId);
    }
    renderCompareUI();

    if (focusContext === 'bar') {
      const chips = dom.compareBarChips
        ? Array.from(dom.compareBarChips.querySelectorAll('.compare-chip-btn'))
        : [];
      if (chips.length > 0) {
        chips[Math.min(idx, chips.length - 1)].focus();
      } else if (dom.compareJumpBtn) {
        dom.compareJumpBtn.focus();
      }
    } else if (focusContext === 'table') {
      const btns = dom.compareThead
        ? Array.from(dom.compareThead.querySelectorAll('.compare-remove-btn'))
        : [];
      if (btns.length > 0) {
        btns[Math.min(idx, btns.length - 1)].focus();
      } else if (dom.compareEmptyCta) {
        dom.compareEmptyCta.focus();
      }
    }

    if (state.activeToolId) {
      renderModalQuickActions(state.toolsById.get(state.activeToolId));
    }
  }

  function clearCompareSelection(focusContext) {
    if (state.compareIds.length === 0 && !state.compareNotice) return;
    const prevIds = state.compareIds.slice();
    const wasAtLimit = prevIds.length >= MAX_COMPARE;
    state.compareIds = [];
    state.compareNotice = '';
    saveCompareIds();

    if (wasAtLimit) {
      syncAllCardActionStates();
    } else {
      for (const id of prevIds) {
        syncCardActionState(id);
      }
    }
    renderCompareUI();

    if (focusContext === 'bar' && dom.compareJumpBtn) {
      dom.compareJumpBtn.focus();
    } else if (focusContext === 'table' && dom.compareEmptyCta) {
      dom.compareEmptyCta.focus();
    }

    if (state.activeToolId) {
      renderModalQuickActions(state.toolsById.get(state.activeToolId));
    }
  }

  function renderCompareBar() {
    if (!dom.compareBar) return;
    const activeTools = getActiveCompareTools();
    const count = activeTools.length;

    if (dom.compareBarStatus) {
      dom.compareBarStatus.innerHTML =
        `So sánh: <strong>${count} / ${MAX_COMPARE}</strong> công cụ đã chọn`;
    }

    if (dom.compareBarClearBtn) {
      dom.compareBarClearBtn.hidden = count === 0;
    }

    if (dom.compareJumpBtn) {
      dom.compareJumpBtn.textContent =
        count > 0 ? `Xem bảng so sánh (${count})` : 'Xem bảng so sánh';
    }

    if (dom.compareBarChips) {
      if (count === 0) {
        dom.compareBarChips.hidden = true;
        dom.compareBarChips.innerHTML = '';
      } else {
        dom.compareBarChips.hidden = false;
        dom.compareBarChips.innerHTML = activeTools
          .map(
            (tool) => `
              <button
                type="button"
                class="compare-chip-btn"
                data-remove-compare="${escapeHtml(tool.id)}"
                aria-label="Bỏ ${escapeHtml(tool.name)} khỏi danh sách so sánh"
              >
                <span class="compare-chip-name">${escapeHtml(tool.name)}</span>
                <span class="compare-chip-x" aria-hidden="true">✕</span>
              </button>
            `
          )
          .join('');
      }
    }

    if (dom.compareBarNotice) {
      if (state.compareNotice) {
        dom.compareBarNotice.textContent = state.compareNotice;
        dom.compareBarNotice.hidden = false;
      } else {
        dom.compareBarNotice.textContent = '';
        dom.compareBarNotice.hidden = true;
      }
    }
  }

  function renderCompareTable() {
    if (!dom.compareSection) return;
    const activeTools = getActiveCompareTools();
    const count = activeTools.length;

    if (dom.compareClearBtn) {
      dom.compareClearBtn.hidden = count === 0;
    }

    if (count === 0) {
      dom.compareEmpty.hidden = false;
      dom.compareContent.hidden = true;
      dom.compareThead.innerHTML = '';
      dom.compareTbody.innerHTML = '';
      return;
    }

    dom.compareEmpty.hidden = true;
    dom.compareContent.hidden = false;

    if (dom.compareHint) {
      if (count === 1) {
        dom.compareHint.textContent =
          'Đã chọn 1 / 3 công cụ. Hãy chọn thêm 1–2 công cụ nữa ở danh sách phía trên để đối chiếu trực tiếp cạnh nhau.';
        dom.compareHint.hidden = false;
      } else {
        dom.compareHint.textContent = '';
        dom.compareHint.hidden = true;
      }
    }

    dom.compareThead.innerHTML = `
      <tr>
        ${activeTools
          .map(
            (tool, colIdx) => `
              <th id="compare-col-${colIdx}" scope="col" class="compare-col-head">
                <div class="compare-head-inner">
                  <span class="compare-tool-title">${escapeHtml(tool.name)}</span>
                  <button
                    type="button"
                    class="compare-remove-btn"
                    data-remove-compare="${escapeHtml(tool.id)}"
                    aria-label="Bỏ ${escapeHtml(tool.name)} khỏi bảng so sánh"
                  ><span aria-hidden="true">✕</span> Bỏ</button>
                </div>
              </th>
            `
          )
          .join('')}
      </tr>
    `;

    let attrRowIdx = 0;
    const buildRow = (label, cellRenderer) => {
      const rowId = `compare-attr-${attrRowIdx++}`;
      return `
        <tr class="compare-attr-row">
          <th id="${rowId}" colspan="${count}" scope="rowgroup">${escapeHtml(label)}</th>
        </tr>
        <tr class="compare-val-row">
          ${activeTools
            .map(
              (tool, colIdx) =>
                `<td headers="compare-col-${colIdx} ${rowId}">${cellRenderer(tool)}</td>`
            )
            .join('')}
        </tr>
      `;
    };

    const rowsHtml = [
      buildRow('Nhóm', (tool) => `<strong>${escapeHtml(tool._categoryDisplay)}</strong>`),
      buildRow('iOS tối thiểu', (tool) =>
        tool._iosMinTuple
          ? `<strong>${escapeHtml(tool._iosDisplay)}</strong>`
          : '<span class="compare-val-unknown">Chưa xác minh</span>'
      ),
      buildRow('iPhone 11', (tool) => {
        if (tool._iphone11.unknown) {
          return '<span class="compare-val-unknown">Chưa rõ</span>';
        }
        if (tool._iphone11.supported) {
          return `<span class="compare-val-ok">✓ ${escapeHtml(tool._iphone11.label)}</span>`;
        }
        return `<span class="compare-val-no">✕ ${escapeHtml(tool._iphone11.label)}</span>`;
      }),
      buildRow('Giấy phép', (tool) => escapeHtml(tool.license)),
      buildRow('Cách cài đặt', (tool) => escapeHtml(tool.install_method_vi)),
      buildRow('Rủi ro & lưu ý', (tool) => escapeHtml(tool.risk_vi)),
      buildRow('Ngày kiểm chứng', (tool) => escapeHtml(tool._updatedDisplay)),
      buildRow('Liên kết chính thức', (tool) => {
        const links = [];
        if (tool.github_url) {
          links.push(
            `<a class="compare-link-btn" href="${escapeHtml(tool.github_url)}" target="_blank" rel="noopener noreferrer" aria-label="Mở GitHub của ${escapeHtml(tool.name)}">GitHub ↗</a>`
          );
        }
        if (tool.homepage) {
          links.push(
            `<a class="compare-link-btn compare-link-btn-secondary" href="${escapeHtml(tool.homepage)}" target="_blank" rel="noopener noreferrer" aria-label="Mở trang chủ của ${escapeHtml(tool.name)}">Trang chủ ↗</a>`
          );
        }
        if (links.length === 0) {
          return '<span class="compare-val-unknown">Chưa khai báo</span>';
        }
        return `<div class="compare-links-stack">${links.join('')}</div>`;
      })
    ].join('');

    dom.compareTbody.innerHTML = rowsHtml;
  }

  function renderCompareUI() {
    renderCompareBar();
    renderCompareTable();
  }

  /* ------------------------------------------------------------------------
     Filtering, Sorting & Rendering Tool Cards + Stats
     ------------------------------------------------------------------------ */

  function applyFiltersAndRender() {
    const rawQuery = dom.searchInput.value.trim();
    const queryLower = rawQuery.toLowerCase();
    const queryFolded = foldVietnamese(rawQuery);
    const queryClean = foldVietnameseClean(rawQuery);
    const selectedCategory = dom.filterCategory.value;
    const selectedIos = dom.filterIos ? dom.filterIos.value : '';
    const userIosTuple = parseIosVersion(selectedIos);
    const selectedLicense = dom.filterLicense.value;
    const onlyIphone11 = dom.filterIphone11.checked;
    const onlyFavorites = dom.filterFavorites ? dom.filterFavorites.checked : false;
    const sortBy = dom.sortSelect.value;

    if (dom.filterFavoritesCard) {
      dom.filterFavoritesCard.classList.toggle('is-checked', onlyFavorites);
    }

    dom.clearSearchBtn.hidden = rawQuery.length === 0;

    const orderedSource = state.sortedOrders[sortBy] || state.sortedOrders['name-asc'] || state.tools;
    const filtered = orderedSource.filter((tool) => {
      if (onlyFavorites && !state.favorites.has(tool.id)) {
        return false;
      }
      if (rawQuery) {
        const matchesRaw = tool._searchRaw.includes(queryLower);
        const matchesFolded = queryFolded ? tool._searchFolded.includes(queryFolded) : false;
        const matchesClean = queryClean ? tool._searchClean.includes(queryClean) : false;
        if (!matchesRaw && !matchesFolded && !matchesClean) return false;
      }
      if (selectedCategory && tool.category !== selectedCategory) {
        return false;
      }
      if (userIosTuple && tool._iosMinTuple && compareVersions(userIosTuple, tool._iosMinTuple) < 0) {
        return false;
      }
      if (selectedLicense && tool._shortLicense !== selectedLicense) {
        return false;
      }
      if (onlyIphone11 && !tool._iphone11.supported) {
        return false;
      }
      return true;
    });

    state.filteredTools = filtered;
    renderStats();
    renderResultsSummary({
      rawQuery,
      selectedCategory,
      selectedIos,
      userIosTuple,
      selectedLicense,
      onlyIphone11,
      onlyFavorites
    });
    renderToolCards(selectedIos, userIosTuple, onlyFavorites, sortBy);
    syncUrlState();
  }

  /* ------------------------------------------------------------------------
     URL State (chia sẻ link đã lọc) & nút chia sẻ
     Tham số: q, category, ios, license, ip11=1, fav=1, sort.
     Giá trị lạ khi khôi phục sẽ bị bỏ qua an toàn.
     ------------------------------------------------------------------------ */

  let urlSyncTimer = null;

  function buildFilterQueryString() {
    const params = new URLSearchParams();
    const q = dom.searchInput.value.trim();
    if (q) params.set('q', q);
    if (dom.filterCategory.value) params.set('category', dom.filterCategory.value);
    if (dom.filterIos && dom.filterIos.value) params.set('ios', dom.filterIos.value);
    if (dom.filterLicense.value) params.set('license', dom.filterLicense.value);
    if (dom.filterIphone11.checked) params.set('ip11', '1');
    if (dom.filterFavorites && dom.filterFavorites.checked) params.set('fav', '1');
    if (dom.sortSelect.value && dom.sortSelect.value !== 'name-asc') {
      params.set('sort', dom.sortSelect.value);
    }
    return params.toString();
  }

  function writeUrlState() {
    const qs = buildFilterQueryString();
    const next = window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash;
    const current = window.location.pathname + window.location.search + window.location.hash;
    if (next !== current) {
      window.history.replaceState(null, '', next);
    }
  }

  function syncUrlState(immediate) {
    if (urlSyncTimer !== null) {
      window.clearTimeout(urlSyncTimer);
      urlSyncTimer = null;
    }
    if (immediate) {
      writeUrlState();
      return;
    }
    urlSyncTimer = window.setTimeout(() => {
      urlSyncTimer = null;
      writeUrlState();
    }, 300);
  }

  function selectHasValue(selectEl, value) {
    if (!selectEl || !value) return false;
    return Array.from(selectEl.options).some((opt) => opt.value === value);
  }

  function restoreUrlState() {
    let params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (_) {
      return;
    }
    const q = params.get('q');
    if (q) dom.searchInput.value = q.slice(0, 100);
    const category = params.get('category');
    if (selectHasValue(dom.filterCategory, category)) dom.filterCategory.value = category;
    const ios = params.get('ios');
    if (selectHasValue(dom.filterIos, ios)) dom.filterIos.value = ios;
    const license = params.get('license');
    if (selectHasValue(dom.filterLicense, license)) dom.filterLicense.value = license;
    const ip11 = params.get('ip11');
    if (ip11 === '1' || ip11 === 'true') dom.filterIphone11.checked = true;
    const fav = params.get('fav');
    if ((fav === '1' || fav === 'true') && dom.filterFavorites) dom.filterFavorites.checked = true;
    const sort = params.get('sort');
    if (selectHasValue(dom.sortSelect, sort)) dom.sortSelect.value = sort;
  }

  function setShareStatus(message) {
    if (dom.shareStatus) dom.shareStatus.textContent = message;
  }

  async function copyShareLink(url) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(url);
        return true;
      }
      throw new Error('clipboard unavailable');
    } catch (_) {
      try {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (_) {
        return false;
      }
    }
  }

  async function shareCurrentLink() {
    syncUrlState(true);
    const url = window.location.href;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: document.title,
          text: 'iPhone Toolkit Việt Nam — danh mục công cụ iPhone mã nguồn mở kèm bộ lọc đã chọn',
          url
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        // Chia sẻ hệ thống lỗi/không khả dụng: chuyển sang sao chép.
      }
    }
    const copied = await copyShareLink(url);
    setShareStatus(
      copied
        ? 'Đã sao chép liên kết'
        : 'Không sao chép được — hãy sao chép địa chỉ trên thanh trình duyệt'
    );
  }

  /* ------------------------------------------------------------------------
     Nút nổi quay lại bộ lọc khi cuộn sâu
     ------------------------------------------------------------------------ */

  function updateBackToFiltersVisibility() {
    if (!dom.backToFiltersBtn) return;
    const modalOpen = dom.modal && !dom.modal.hidden;
    dom.backToFiltersBtn.hidden = modalOpen || window.scrollY <= 1200;
  }

  function bindBackToFilters() {
    if (!dom.backToFiltersBtn) return;
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          ticking = false;
          updateBackToFiltersVisibility();
        });
      },
      { passive: true }
    );
    dom.backToFiltersBtn.addEventListener('click', () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (dom.toolsSection) {
        dom.toolsSection.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        // Chỉ đưa tiêu điểm về khu vực bộ lọc (không mở bàn phím như khi focus ô tìm kiếm).
        window.setTimeout(
          () => dom.toolsSection.focus({ preventScroll: true }),
          reduced ? 0 : 500
        );
      }
    });
    updateBackToFiltersVisibility();
  }

  function renderResultsSummary(ctx) {
    if (!dom.resultsSummary) return;

    const total = state.tools.length;
    const shown = state.filteredTools.length;
    const unknownIosShown = state.filteredTools.filter((t) => !t._iosMinTuple).length;
    const knownIosShown = shown - unknownIosShown;
    const favTag = ctx.onlyFavorites ? ' trong danh sách yêu thích' : '';
    const hasFilter = Boolean(
      ctx.rawQuery || ctx.selectedCategory || ctx.userIosTuple || ctx.selectedLicense || ctx.onlyIphone11 || ctx.onlyFavorites
    );

    if (ctx.userIosTuple) {
      dom.resultsSummary.textContent =
        `Hiển thị ${shown} / ${total} công cụ${favTag} cho iOS ${ctx.selectedIos} (${knownIosShown} đạt iOS tối thiểu có nguồn, ${unknownIosShown} chưa xác minh ios_min).`;
      if (dom.resultsIosNote) {
        dom.resultsIosNote.textContent =
          'Công cụ chưa rõ ios_min vẫn được giữ lại kèm nhãn "iOS chưa xác minh".';
        dom.resultsIosNote.hidden = false;
      }
      return;
    }

    if (dom.resultsIosNote) {
      dom.resultsIosNote.hidden = true;
    }

    if (hasFilter) {
      const queryPart = ctx.rawQuery ? ` khớp "${ctx.rawQuery}"` : '';
      dom.resultsSummary.textContent =
        `Tìm thấy ${shown} / ${total} công cụ${favTag}${queryPart} (${knownIosShown} có nguồn iOS tối thiểu, ${unknownIosShown} chưa xác minh).`;
    } else {
      dom.resultsSummary.textContent =
        `Đang hiển thị ${shown} / ${total} công cụ (${knownIosShown} có nguồn iOS tối thiểu, ${unknownIosShown} chưa xác minh).`;
    }
  }

  function renderStaticSourceStats() {
    dom.statVerified.textContent = `${state.verifiedCount}`;
    dom.sampleBanner.hidden = !state.isSample;

    dom.statSource.classList.remove('is-sample', 'is-live');
    if (state.isSample) {
      dom.statSource.textContent = 'Dữ liệu mẫu — chưa xác minh';
      dom.statSource.classList.add('is-sample');
      dom.statSourceSub.textContent = 'Nguồn dự phòng: data/tools.sample.json';
    } else {
      dom.statSource.textContent = 'Dữ liệu chính thức';
      dom.statSource.classList.add('is-live');
      dom.statSourceSub.textContent = 'Nguồn chính: data/tools.json';
    }
  }

  function renderStats() {
    dom.statCount.textContent = `${state.filteredTools.length} / ${state.tools.length}`;
  }

  function renderToolCards(selectedIos, userIosTuple, onlyFavorites, sortBy) {
    if (sortBy && sortBy !== state.mountedSortBy) {
      const ordered = state.sortedOrders[sortBy] || state.sortedOrders['name-asc'];
      const frag = document.createDocumentFragment();
      for (const tool of ordered) {
        const refs = state.cardNodes.get(tool.id);
        if (refs) frag.appendChild(refs.card);
      }
      dom.toolsGrid.replaceChildren(frag);
      state.mountedSortBy = sortBy;
    }

    if (state.filteredTools.length === 0) {
      dom.toolsGrid.hidden = true;
      dom.emptyState.hidden = false;

      const favCount = getActiveFavoritesCount();
      if (onlyFavorites && favCount === 0) {
        dom.emptyStateTitle.textContent = 'Chưa có công cụ yêu thích nào';
        dom.emptyStateDesc.textContent =
          'Chạm vào nút ☆ trên bất kỳ thẻ công cụ nào để lưu danh sách yêu thích ngay trên trình duyệt của bạn.';
        dom.emptyResetBtn.textContent = 'Tắt lọc yêu thích & hiện tất cả';
      } else if (onlyFavorites && favCount > 0) {
        dom.emptyStateTitle.textContent = 'Không có công cụ yêu thích nào khớp bộ lọc';
        dom.emptyStateDesc.textContent =
          `Bạn đang lưu ${favCount} công cụ yêu thích nhưng chưa có mục nào khớp các điều kiện tìm kiếm/lọc khác.`;
        dom.emptyResetBtn.textContent = 'Xóa bộ lọc & hiện tất cả';
      } else {
        dom.emptyStateTitle.textContent = 'Không tìm thấy công cụ phù hợp';
        dom.emptyStateDesc.textContent =
          'Hãy thử đổi từ khóa khác hoặc đặt lại các điều kiện lọc hiện tại.';
        dom.emptyResetBtn.textContent = 'Xóa bộ lọc & hiện tất cả';
      }
      return;
    }

    dom.emptyState.hidden = true;
    dom.toolsGrid.hidden = false;

    const iosOkText = userIosTuple ? `✓ Chạy được iOS ${selectedIos}` : '';
    const visibleIds = new Set(state.filteredTools.map((t) => t.id));

    for (const [toolId, refs] of state.cardNodes) {
      const shouldHide = !visibleIds.has(toolId);
      if (refs.isHidden !== shouldHide) {
        refs.card.hidden = shouldHide;
        refs.isHidden = shouldHide;
      }
      if (!shouldHide && refs.iosOkBadge) {
        if (userIosTuple) {
          if (refs.lastIosLabel !== iosOkText) {
            refs.iosOkBadge.textContent = iosOkText;
            refs.lastIosLabel = iosOkText;
          }
          if (refs.iosBadgeHidden) {
            refs.iosOkBadge.hidden = false;
            refs.iosBadgeHidden = false;
          }
        } else if (!refs.iosBadgeHidden) {
          refs.iosOkBadge.hidden = true;
          refs.iosBadgeHidden = true;
        }
      }
    }
  }

  function resetAllFilters(focusSearch) {
    dom.searchInput.value = '';
    dom.filterCategory.value = '';
    if (dom.filterIos) {
      dom.filterIos.value = '';
    }
    dom.filterLicense.value = '';
    dom.filterIphone11.checked = false;
    if (dom.filterFavorites) {
      dom.filterFavorites.checked = false;
    }
    dom.sortSelect.value = 'name-asc';
    applyFiltersAndRender();
    syncUrlState(true);
    if (focusSearch && dom.searchInput) {
      dom.searchInput.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Detail Modal (All Schema Fields, Safe Links, Esc, Backdrop, Focus Trap)
     ------------------------------------------------------------------------ */

  function renderModalQuickActions(tool) {
    if (!dom.modalQuickActions || !tool) return;
    const isFav = state.favorites.has(tool.id);
    const isCompared = state.compareIds.includes(tool.id);
    const compareAtLimit = state.compareIds.length >= MAX_COMPARE && !isCompared;

    dom.modalQuickActions.innerHTML = `
      <button
        type="button"
        class="card-action-btn card-fav-btn${isFav ? ' is-active' : ''}"
        data-modal-action="favorite"
        data-tool-id="${escapeHtml(tool.id)}"
        aria-pressed="${isFav ? 'true' : 'false'}"
        aria-label="${isFav ? `Bỏ ${escapeHtml(tool.name)} khỏi yêu thích` : `Thêm ${escapeHtml(tool.name)} vào yêu thích`}"
      >${isFav ? '★ Đã yêu thích' : '☆ Yêu thích'}</button>
      <button
        type="button"
        class="card-action-btn card-compare-btn${isCompared ? ' is-active' : ''}${compareAtLimit ? ' is-limit' : ''}"
        data-modal-action="compare"
        data-tool-id="${escapeHtml(tool.id)}"
        aria-pressed="${isCompared ? 'true' : 'false'}"
        aria-label="${isCompared ? `Bỏ ${escapeHtml(tool.name)} khỏi danh sách so sánh` : `Chọn ${escapeHtml(tool.name)} để so sánh`}"
      >${isCompared ? '✓ Đang so sánh' : '+ So sánh'}</button>
    `;
    renderModalCompareNotice();
  }

  function setBackgroundInert(isInert) {
    if (!dom.bgLandmarks) return;
    for (const el of dom.bgLandmarks) {
      if (isInert) {
        el.setAttribute('aria-hidden', 'true');
        if ('inert' in el) el.inert = true;
      } else {
        el.removeAttribute('aria-hidden');
        if ('inert' in el) el.inert = false;
      }
    }
  }

  function openToolModal(toolId, triggerElement) {
    const tool = state.toolsById.get(toolId) || state.tools.find((item) => item.id === toolId);
    if (!tool) return;

    state.activeToolId = tool.id;
    state.lastFocusedElement = triggerElement || document.activeElement;

    dom.modal.setAttribute('aria-labelledby', 'modal-title');
    dom.modal.removeAttribute('aria-label');
    dom.modalCategory.textContent = categoryLabel(tool.category);
    dom.modalTitle.textContent = tool.name;

    const verifiedText = tool.verified
      ? 'Đã xác minh'
      : state.isSample
        ? 'Chưa xác minh (Dữ liệu mẫu)'
        : 'Chưa xác minh';

    const iosMinText = tool._iosMinTuple
      ? `${tool.ios_min} (tối thiểu iOS ${formatVersionTuple(tool._iosMinTuple)})`
      : tool.ios_min
        ? `${tool.ios_min} (chưa rõ phiên bản số)`
        : 'Chưa xác minh (chưa có nguồn chính thức)';

    const iphone11RawDisplay =
      typeof tool.iphone11 === 'boolean'
        ? tool.iphone11
          ? 'Có hỗ trợ (true)'
          : 'Không hỗ trợ (false)'
        : tool.iphone11 || 'Chưa rõ';

    const lastUpdatedDisplay = tool.last_updated || 'Chưa xác minh';
    const sourceNoteDisplay = tool.source_note || 'Chưa ghi nguồn kiểm chứng.';

    const githubFieldHtml = tool.github_url
      ? `<a class="detail-link-text" href="${escapeHtml(tool.github_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(tool.github_url)}</a>`
      : '<span>Chưa khai báo</span>';

    const homepageFieldHtml = tool.homepage
      ? `<a class="detail-link-text" href="${escapeHtml(tool.homepage)}" target="_blank" rel="noopener noreferrer">${escapeHtml(tool.homepage)}</a>`
      : '<span>Chưa khai báo / Chưa xác minh</span>';

    dom.modalBody.innerHTML = `
      <div class="detail-section">
        <span class="detail-label">Mô tả công cụ</span>
        <p class="detail-text">${escapeHtml(tool.description_vi)}</p>
      </div>

      <dl class="detail-grid" style="margin: 0;">
        <div class="detail-kv">
          <dt class="detail-label">Mã định danh (ID)</dt>
          <dd><code>${escapeHtml(tool.id)}</code></dd>
        </div>
        <div class="detail-kv">
          <dt class="detail-label">Trạng thái xác minh</dt>
          <dd>${escapeHtml(verifiedText)}</dd>
        </div>
        <div class="detail-kv">
          <dt class="detail-label">Yêu cầu iOS tối thiểu</dt>
          <dd>${escapeHtml(iosMinText)}</dd>
        </div>
        <div class="detail-kv">
          <dt class="detail-label">Hỗ trợ iPhone 11</dt>
          <dd>${escapeHtml(iphone11RawDisplay)}</dd>
        </div>
        <div class="detail-kv">
          <dt class="detail-label">Giấy phép mã nguồn</dt>
          <dd>${escapeHtml(tool.license)}</dd>
        </div>
        <div class="detail-kv">
          <dt class="detail-label">Ngày kiểm chứng</dt>
          <dd>${escapeHtml(lastUpdatedDisplay)}</dd>
        </div>
        <div class="detail-kv">
          <dt class="detail-label">Kho mã nguồn GitHub</dt>
          <dd>${githubFieldHtml}</dd>
        </div>
        <div class="detail-kv">
          <dt class="detail-label">Trang chủ dự án</dt>
          <dd>${homepageFieldHtml}</dd>
        </div>
      </dl>

      <div class="detail-section">
        <span class="detail-label">Phương thức cài đặt &amp; sử dụng</span>
        <p class="detail-text">${escapeHtml(tool.install_method_vi)}</p>
      </div>

      <div class="detail-section detail-section-warn">
        <span class="detail-label">Cảnh báo rủi ro &amp; lưu ý</span>
        <p class="detail-text">${escapeHtml(tool.risk_vi)}</p>
      </div>

      <div class="detail-section">
        <span class="detail-label">Nguồn kiểm chứng</span>
        <p class="detail-text">${escapeHtml(sourceNoteDisplay)}</p>
      </div>
    `;

    let linksHtml = '';
    if (tool.github_url) {
      linksHtml += `
        <a
          class="btn btn-primary"
          href="${escapeHtml(tool.github_url)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Mở kho mã nguồn GitHub của ${escapeHtml(tool.name)} trong thẻ mới"
        >
          Mã nguồn GitHub ↗
        </a>
      `;
    }
    if (tool.homepage) {
      linksHtml += `
        <a
          class="btn btn-ghost"
          href="${escapeHtml(tool.homepage)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Mở trang chủ của ${escapeHtml(tool.name)} trong thẻ mới"
        >
          Trang chủ ↗
        </a>
      `;
    }
    dom.modalLinks.innerHTML = linksHtml;

    dom.modal.hidden = false;
    document.body.classList.add('modal-open');
    updateBackToFiltersVisibility();
    setBackgroundInert(true);
    renderModalQuickActions(tool);
    dom.modalBody.scrollTop = 0;

    requestAnimationFrame(() => {
      dom.modalCloseBtn.focus();
    });
  }

  function closeToolModal() {
    if (dom.modal.hidden) return;
    dom.modal.hidden = true;
    document.body.classList.remove('modal-open');
    updateBackToFiltersVisibility();
    setBackgroundInert(false);
    if (dom.modalCompareNotice) {
      dom.modalCompareNotice.textContent = '';
      dom.modalCompareNotice.hidden = true;
    }
    state.activeToolId = null;

    const target = state.lastFocusedElement;
    state.lastFocusedElement = null;
    if (
      target &&
      target.isConnected &&
      target.offsetParent !== null &&
      typeof target.focus === 'function'
    ) {
      target.focus();
    } else if (dom.emptyState && !dom.emptyState.hidden && dom.emptyResetBtn) {
      dom.emptyResetBtn.focus();
    } else if (dom.filterFavorites && dom.filterFavorites.checked) {
      dom.filterFavorites.focus();
    } else if (dom.searchInput) {
      dom.searchInput.focus();
    }
  }

  function getModalFocusableElements() {
    const selector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])'
    ].join(',');

    return Array.from(dom.modalPanel.querySelectorAll(selector)).filter(
      (el) => !el.hidden && el.offsetParent !== null
    );
  }

  function handleModalKeydown(event) {
    if (dom.modal.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeToolModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusables = getModalFocusableElements();
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || !dom.modalPanel.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !dom.modalPanel.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  /* ------------------------------------------------------------------------
     Device Compatibility Checker (data-feature="device-check")
     ------------------------------------------------------------------------ */

  function syncPresetChipHighlight(rawIosText) {
    const trimmed = String(rawIosText || '').trim();
    for (const chip of dom.presetChips) {
      const active = chip.getAttribute('data-ios-preset') === trimmed;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function evaluateDeviceCompatibility() {
    if (!state.dataLoaded) return;

    const modelKey = dom.deviceModel.value;
    const modelInfo = DEVICE_MODELS[modelKey] || {
      label: dom.deviceModel.options[dom.deviceModel.selectedIndex]?.text || 'iPhone',
      isIphone11: modelKey.includes('iphone-11'),
      maxIos: null,
      hwNote: ''
    };

    const rawUserIos = dom.deviceIos.value.trim();
    syncPresetChipHighlight(rawUserIos);

    const userIosTuple = parseIosVersion(rawUserIos);
    const checkKey = `${modelKey}|${userIosTuple ? userIosTuple.join('.') : 'invalid'}`;
    if (checkKey === state.lastDeviceCheckKey) {
      return;
    }
    state.lastDeviceCheckKey = checkKey;

    if (!userIosTuple) {
      dom.deviceCheckResults.innerHTML = `
        <div class="device-summary">
          <strong>Chưa nhận diện được phiên bản iOS.</strong>
          Vui lòng nhập số phiên bản hợp lệ (ví dụ: <code>15.8</code>, <code>16.7</code>, <code>17.4</code>) hoặc bấm nút chọn nhanh ở trên.
          <div class="device-hw-note">Kết quả gợi ý dựa trên dữ liệu khai báo, chưa xác minh trên máy thật.</div>
        </div>
      `;
      return;
    }

    const formattedUserIos = formatVersionTuple(userIosTuple);
    const exceedsHardwareMax =
      modelInfo.maxIos && compareVersions(userIosTuple, modelInfo.maxIos) > 0;

    const compatible = [];
    const uncertain = [];
    const incompatible = [];

    for (const tool of state.tools) {
      const reasons = [];
      let isBlocked = false;
      let hasUnknown = false;

      // 1. Check ios_min
      if (!tool._iosMinTuple) {
        hasUnknown = true;
        reasons.push('Yêu cầu iOS tối thiểu: chưa rõ');
      } else if (compareVersions(userIosTuple, tool._iosMinTuple) >= 0) {
        reasons.push(`Đạt iOS tối thiểu (${tool.ios_min}+)`);
      } else {
        isBlocked = true;
        reasons.push(`Cần tối thiểu iOS ${tool.ios_min} (máy bạn đang iOS ${formattedUserIos})`);
      }

      // 2. Check iphone11 flag when checking iPhone 11 / 11 Pro
      if (modelInfo.isIphone11) {
        if (tool._iphone11.unknown) {
          hasUnknown = true;
          reasons.push('Hỗ trợ iPhone 11: chưa rõ');
        } else if (!tool._iphone11.supported) {
          isBlocked = true;
          reasons.push('Khai báo không hỗ trợ iPhone 11');
        } else {
          reasons.push(`iPhone 11: ${tool._iphone11.label}`);
        }
      }

      const entry = {
        tool,
        reasonText: reasons.join(' • ')
      };

      if (isBlocked) {
        incompatible.push(entry);
      } else if (hasUnknown) {
        uncertain.push(entry);
      } else {
        compatible.push(entry);
      }
    }

    const hwWarningHtml = exceedsHardwareMax
      ? `<div class="device-hw-note">⚠️ ${escapeHtml(modelInfo.hwNote)} Hãy kiểm tra lại phiên bản iOS thực tế trong Cài đặt &gt; Cài đặt chung &gt; Giới thiệu.</div>`
      : '';

    const renderGroup = (title, cssClass, items, emptyMsg) => {
      if (items.length === 0) {
        return `
          <div class="compat-group ${cssClass}">
            <h3 class="compat-group-title">${escapeHtml(title)} (0)</h3>
            <p class="compat-item-reason" style="margin:0;">${escapeHtml(emptyMsg)}</p>
          </div>
        `;
      }

      const listHtml = items
        .map(
          ({ tool, reasonText }) => `
            <li>
              <button
                type="button"
                class="compat-item-btn"
                data-open-tool="${escapeHtml(tool.id)}"
                aria-label="Mở chi tiết ${escapeHtml(tool.name)} — ${escapeHtml(reasonText)}"
              >
                <span class="compat-item-name">${escapeHtml(tool.name)} (${escapeHtml(categoryLabel(tool.category))})</span>
                <span class="compat-item-reason">${escapeHtml(reasonText)}</span>
              </button>
            </li>
          `
        )
        .join('');

      return `
        <div class="compat-group ${cssClass}">
          <h3 class="compat-group-title">${escapeHtml(title)} (${items.length})</h3>
          <ul class="compat-list">${listHtml}</ul>
        </div>
      `;
    };

    dom.deviceCheckResults.innerHTML = `
      <div class="device-summary">
        Đang kiểm tra cho <strong>${escapeHtml(modelInfo.label)}</strong> chạy <strong>iOS ${escapeHtml(formattedUserIos)}</strong>:
        có <strong>${compatible.length}</strong> công cụ phù hợp, <strong>${uncertain.length}</strong> công cụ thông số chưa rõ và <strong>${incompatible.length}</strong> công cụ chưa đáp ứng.
        <div class="device-hw-note">Kết quả gợi ý dựa trên dữ liệu khai báo, chưa xác minh trên máy thật.</div>
        ${hwWarningHtml}
      </div>
      ${renderGroup(
        '✓ Công cụ phù hợp để tham khảo',
        'compat-ok',
        compatible,
        'Không có công cụ nào khớp hoàn toàn thông số đã khai báo.'
      )}
      ${renderGroup(
        '? Cần kiểm tra thêm (iOS tối thiểu: chưa rõ)',
        'compat-unknown',
        uncertain,
        'Tất cả công cụ còn lại đều đã có thông số phiên bản rõ ràng.'
      )}
      ${renderGroup(
        '✕ Chưa đáp ứng yêu cầu phiên bản / thiết bị',
        'compat-no',
        incompatible,
        'Không có công cụ nào bị loại trừ ở cấu hình này.'
      )}
    `;
  }

  /* ------------------------------------------------------------------------
     PWA & Service Worker Registration (data-feature="pwa")
     ------------------------------------------------------------------------ */

  function updateNetworkBadge(swReady) {
    if (!navigator.onLine) {
      dom.pwaBadgeText.textContent = 'Đang ngoại tuyến — dùng bộ nhớ đệm';
      dom.pwaBadgeText.classList.add('is-offline');
      return;
    }
    dom.pwaBadgeText.classList.remove('is-offline');
    if (swReady) {
      dom.pwaBadgeText.textContent = 'PWA: Sẵn sàng chạy ngoại tuyến';
    } else {
      dom.pwaBadgeText.textContent = 'Trực tuyến (chế độ trình duyệt)';
    }
  }

  async function registerServiceWorker() {
    let swReady = false;
    if ('serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
        swReady = Boolean(reg);
      } catch (_) {
        swReady = false;
      }
    }
    updateNetworkBadge(swReady);

    window.addEventListener('online', () => updateNetworkBadge(swReady));
    window.addEventListener('offline', () => updateNetworkBadge(swReady));

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      state.deferredInstallPrompt = event;
      dom.pwaInstallBtn.hidden = false;
    });

    window.addEventListener('appinstalled', () => {
      state.deferredInstallPrompt = null;
      dom.pwaInstallBtn.hidden = true;
      dom.pwaBadgeText.textContent = 'PWA: Đã cài vào thiết bị';
    });

    dom.pwaInstallBtn.addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      try {
        await state.deferredInstallPrompt.userChoice;
      } catch (_) {
        // Ignore user dismissal
      }
      state.deferredInstallPrompt = null;
      dom.pwaInstallBtn.hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     Event Binding & Bootstrapping
     ------------------------------------------------------------------------ */

  function bindEvents() {
    dom.searchInput.addEventListener('input', applyFiltersAndRender);
    dom.clearSearchBtn.addEventListener('click', () => {
      dom.searchInput.value = '';
      applyFiltersAndRender();
      dom.searchInput.focus();
    });

    dom.filterCategory.addEventListener('change', applyFiltersAndRender);
    if (dom.filterIos) {
      dom.filterIos.addEventListener('change', applyFiltersAndRender);
    }
    dom.filterLicense.addEventListener('change', applyFiltersAndRender);
    dom.sortSelect.addEventListener('change', applyFiltersAndRender);
    dom.filterIphone11.addEventListener('change', applyFiltersAndRender);
    if (dom.filterFavorites) {
      dom.filterFavorites.addEventListener('change', applyFiltersAndRender);
    }

    dom.resetFiltersBtn.addEventListener('click', () => resetAllFilters(false));
    if (dom.shareLinkBtn) {
      dom.shareLinkBtn.addEventListener('click', shareCurrentLink);
    }
    bindBackToFilters();
    dom.emptyResetBtn.addEventListener('click', () => resetAllFilters(true));

    if (dom.compareBarClearBtn) {
      dom.compareBarClearBtn.addEventListener('click', () => clearCompareSelection('bar'));
    }
    if (dom.compareClearBtn) {
      dom.compareClearBtn.addEventListener('click', () => clearCompareSelection('table'));
    }

    if (dom.compareBarChips) {
      dom.compareBarChips.addEventListener('click', (event) => {
        const removeBtn = event.target.closest('[data-remove-compare]');
        if (!removeBtn) return;
        removeCompareTool(removeBtn.getAttribute('data-remove-compare'), 'bar');
      });
    }

    if (dom.compareThead) {
      dom.compareThead.addEventListener('click', (event) => {
        const removeBtn = event.target.closest('[data-remove-compare]');
        if (!removeBtn) return;
        removeCompareTool(removeBtn.getAttribute('data-remove-compare'), 'table');
      });
    }

    // Delegate favorite, compare, and detail actions on tool cards
    dom.toolsGrid.addEventListener('click', (event) => {
      const actionBtn = event.target.closest('[data-action]');
      if (actionBtn) {
        const action = actionBtn.getAttribute('data-action');
        const toolId = actionBtn.getAttribute('data-tool-id');
        if (action === 'favorite') {
          toggleFavorite(toolId);
          return;
        }
        if (action === 'compare') {
          toggleCompare(toolId);
          return;
        }
        if (action === 'detail') {
          openToolModal(toolId, actionBtn);
          return;
        }
      }

      if (event.target.closest('button, a, input, label')) return;
      const card = event.target.closest('.tool-card[data-tool-id]');
      if (!card) return;
      openToolModal(card.getAttribute('data-tool-id'), card.querySelector('[data-action="detail"]') || card);
    });

    if (dom.modalQuickActions) {
      dom.modalQuickActions.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-modal-action]');
        if (!btn) return;
        const action = btn.getAttribute('data-modal-action');
        const toolId = btn.getAttribute('data-tool-id');
        if (action === 'favorite') {
          toggleFavorite(toolId);
        } else if (action === 'compare') {
          toggleCompare(toolId);
        }
      });
    }

    // Device checker events
    dom.deviceModel.addEventListener('change', evaluateDeviceCompatibility);
    dom.deviceIos.addEventListener('input', evaluateDeviceCompatibility);
    dom.deviceCheckBtn.addEventListener('click', evaluateDeviceCompatibility);

    for (const chip of dom.presetChips) {
      chip.addEventListener('click', () => {
        const presetVal = chip.getAttribute('data-ios-preset') || '';
        dom.deviceIos.value = presetVal;
        evaluateDeviceCompatibility();
      });
    }

    dom.deviceCheckResults.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-tool]');
      if (!trigger) return;
      openToolModal(trigger.getAttribute('data-open-tool'), trigger);
    });

    // Modal close events & focus trap
    dom.modalCloseBtn.addEventListener('click', closeToolModal);
    dom.modalFooterClose.addEventListener('click', closeToolModal);
    dom.modal.addEventListener('click', (event) => {
      if (event.target === dom.modal) {
        closeToolModal();
      }
    });
    document.addEventListener('keydown', handleModalKeydown);
  }

  async function initApp() {
    cacheDom();
    loadPersistedSelections();
    bindEvents();
    registerServiceWorker();

    try {
      await loadToolsData();
      renderStaticSourceStats();
      buildToolCardNodes();
      updateFavoritesBadge();
      renderCompareUI();
      populateDynamicFilters();
      restoreUrlState();
      applyFiltersAndRender();
      syncUrlState(true);
      evaluateDeviceCompatibility();
    } catch (err) {
      dom.statSource.textContent = 'Lỗi nạp dữ liệu';
      dom.statSourceSub.textContent = 'Không thể đọc tệp JSON dữ liệu';
      dom.toolsGrid.hidden = true;
      dom.emptyState.hidden = false;
      dom.emptyStateTitle.textContent = 'Không thể tải dữ liệu công cụ';
      dom.emptyStateDesc.textContent =
        err && err.message
          ? err.message
          : 'Vui lòng kiểm tra kết nối mạng hoặc chạy ứng dụng qua máy chủ HTTP cục bộ.';
      dom.emptyResetBtn.textContent = 'Tải lại trang';
      dom.emptyResetBtn.onclick = () => window.location.reload();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
