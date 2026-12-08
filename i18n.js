'use strict';

// Keep language changes separate from simulation and camera state.
window.EbruI18n = (() => {
    const messages = {
        en: {
            pageTitle: 'Digital Ebru',
            description: 'Make digital ebru with touch, mouse controls or camera hand tracking.',
            language: 'Language', openHelp: 'Open instructions', closeHelp: 'Close instructions',
            howTo: 'HOW TO', makeEbru: 'How to Use',
            helpLead: 'Use your mouse or turn on Camera',
            moveTitle: 'Move the Paint',
            moveHelp: 'Hold the left mouse button and drag. With Camera, pinch thumb + index finger and move.',
            dropTitle: 'Drop Paint',
            dropHelp: 'Right-click once to add a drop. Scroll up/down or drag the middle mouse button vertically to resize it. With Camera, pinch thumb + middle finger.',
            colorTitle: 'Pick a Color',
            colorHelp: 'Choose a swatch or make a custom color in the Paint Color palette.',
            customizeTitle: 'Customize',
            customizeHelp: 'Use the toolbar and left sliders for drop size, flow, background and capture. The eye hides the interface.',
            quality: 'quality', high: 'high', medium: 'medium', low: 'low', veryLow: 'very low',
            resolution: 'sim resolution', diffusion: 'velocity diffusion', pressure: 'pressure',
            vorticity: 'vorticity', radius: 'splat radius', dropSize: 'drop size (%)', shading: 'shading', colorful: 'colorful',
            paused: 'paused', clear: 'Clear Paint', capture: 'Capture', background: 'background color',
            transparent: 'transparent', screenshot: 'take screenshot',
            videoStart: 'Start video recording', videoStop: 'Stop and download',
            videoSaving: 'Preparing video…', videoRecording: 'Recording. Stop to download.',
            videoReady: 'Canvas only · silent video · up to 1080p / 30 fps',
            videoUnsupported: 'Video recording is unavailable in this browser.',
            videoError: 'Could not record the video. Please try again.',
            videoEmpty: 'No video frames captured. Record a little longer.',
            totalVisitors: 'Total visitors', visitorsHint: 'Approximate browser count since 9 Nov 2026. A browser is counted once.',
            visitorsUnavailable: 'Visitor count is temporarily unavailable.',
            openControls: 'Open Controls', closeControls: 'Close Controls',
            hideUi: 'Hide all panels', showUi: 'Show all panels',
            palette: 'PAINT COLOR', oxideRed: 'Red ochre · Gülbahar', oxideYellow: 'Yellow ochre',
            lahor: 'Lahor indigo', ultramarine: 'Ultramarine blue', sapGreen: 'Sap green',
            lac: 'Lac crimson', flowerRed: 'Floral red', lightIndigo: 'Light indigo',
            camlica: 'Çamlıca earth', sootBlack: 'Soot black', pigmentWhite: 'Pigment white', customColor: 'Custom paint color', customColorAction: 'Custom color',
            addToPalette: 'Add to palette', removeFromPalette: 'Remove color',
            paletteSessionOnly: 'Your palette will only be kept for this session.',
            camera: '👁 Camera', cameraOn: '👁 Camera On · Turn Off', loading: '⏳ Loading…',
            loadingTracking: 'LOADING HAND TRACKING…', movePaint: 'MOVE PAINT', paintDrop: 'PAINT DROP',
            separateFingers: 'SEPARATE FINGERS', tracking: 'HAND TRACKING', showHand: 'SHOW YOUR HAND',
            cameraOff: 'CAMERA OFF', cameraPermission: 'Allow camera access to use hand tracking.',
            cameraMissing: 'No camera found. Connect a camera and try again.',
            cameraBusy: 'Camera unavailable. Close other apps using it and try again.',
            cameraError: 'Could not start the camera. Check your connection and try again.'
        },
        tr: {
            pageTitle: 'Dijital Ebru',
            description: 'Dokunarak, fareyle veya kameradan el takibiyle dijital ebru yapın.',
            language: 'Dil', openHelp: 'Yönergeleri aç', closeHelp: 'Yönergeleri kapat',
            howTo: 'NASIL YAPILIR', makeEbru: 'Nasıl Kullanılır?',
            helpLead: 'Fareyi kullan veya kamerayı aç',
            moveTitle: 'Boyayı Hareket Ettir',
            moveHelp: 'Sol fare tuşunu basılı tutup sürükle. Kamerayla kullanırken başparmağınla işaret parmağını birleştir ve elini hareket ettir.',
            dropTitle: 'Boya Damlat',
            dropHelp: 'Boya damlatmak için sağ tıkla. Boyutu değiştirmek için fare tekerleğini çevir veya orta tuşu basılı tutup dikey sürükle. Kamerayla başparmağınla orta parmağını birleştir.',
            colorTitle: 'Renk Seç',
            colorHelp: 'Boya Rengi paletinden bir renk seç veya kendi rengini oluştur.',
            customizeTitle: 'Özelleştir',
            customizeHelp: 'Üst araç çubuğunu ve soldaki kaydırıcıları kullan. Göz simgesiyle arayüzü gizle.',
            quality: 'kalite', high: 'yüksek', medium: 'orta', low: 'düşük', veryLow: 'çok düşük',
            resolution: 'simülasyon çözünürlüğü', diffusion: 'hız sönümlemesi', pressure: 'basınç',
            vorticity: 'girdap', radius: 'damla yarıçapı', dropSize: 'damla boyutu (%)', shading: 'gölgelendirme', colorful: 'çok renkli',
            paused: 'duraklat', clear: 'Boyayı Temizle', capture: 'Görüntü Kaydı', background: 'arka plan rengi',
            transparent: 'saydam arka plan', screenshot: 'görüntüyü kaydet',
            videoStart: 'Video kaydını başlat', videoStop: 'Durdur ve indir',
            videoSaving: 'Video hazırlanıyor…', videoRecording: 'Kaydediliyor. İndirmek için durdur.',
            videoReady: 'Ebru alanı · sessiz video · en çok 1080p / 30 fps',
            videoUnsupported: 'Bu tarayıcı video kaydını desteklemiyor.',
            videoError: 'Video kaydedilemedi. Lütfen tekrar dene.',
            videoEmpty: 'Görüntü kaydedilemedi. Biraz daha uzun kayıt al.',
            totalVisitors: 'Toplam ziyaretçi', visitorsHint: '9 Kasım 2026’dan itibaren tarayıcı bazlı yaklaşık sayı. Aynı tarayıcı bir kez sayılır.',
            visitorsUnavailable: 'Ziyaretçi sayısı şu anda alınamıyor.',
            openControls: 'Ayarları Aç', closeControls: 'Ayarları Kapat',
            hideUi: 'Tüm panelleri gizle', showUi: 'Tüm panelleri göster',
            palette: 'BOYA RENGİ', oxideRed: 'Aşı kırmızısı · Gülbahar', oxideYellow: 'Oksit sarı',
            lahor: 'Lahor çividi', ultramarine: 'Çamaşır çividi', sapGreen: 'Sap yeşili',
            lac: 'Lök · Vişneçürüğü', flowerRed: 'Çiçek kırmızısı', lightIndigo: 'Açık çivit mavisi',
            camlica: 'Çamlıca toprağı', sootBlack: 'İs siyahı', pigmentWhite: 'Üstübeç beyazı', customColor: 'Özel boya rengi', customColorAction: 'Özel renk',
            addToPalette: 'Palete ekle', removeFromPalette: 'Rengi sil',
            paletteSessionOnly: 'Paletin yalnızca bu oturumda saklanacak.',
            camera: '👁 Kamera', cameraOn: '👁 Kamera Açık · Kapat', loading: '⏳ Yükleniyor…',
            loadingTracking: 'EL TAKİBİ YÜKLENİYOR…', movePaint: 'BOYAYI HAREKET ETTİR', paintDrop: 'BOYA DAMLASI',
            separateFingers: 'PARMAKLARINI AYIR', tracking: 'EL TAKİBİ', showHand: 'ELİNİ GÖSTER',
            cameraOff: 'KAMERA KAPALI', cameraPermission: 'El takibi için kameraya erişim izni ver.',
            cameraMissing: 'Kamera bulunamadı. Bir kamera bağlayıp tekrar dene.',
            cameraBusy: 'Kamera kullanılamıyor. Kamerayı kullanan diğer uygulamaları kapatıp tekrar dene.',
            cameraError: 'Kamera başlatılamadı. Bağlantını kontrol edip tekrar dene.'
        }
    };
    const touchMessages = {
        en: {
            helpLead: 'Tap to drop paint · drag to move it',
            moveTitle: 'Drag to Move',
            moveHelp: 'Slide one finger across the canvas to push the paint. Dragging does not add new paint.',
            dropTitle: 'Tap to Add Paint',
            dropHelp: 'Briefly tap the canvas once to add a drop in your selected color. Lift your finger before the next tap.',
            colorHelp: 'Open Colors in the top toolbar and choose a swatch or a custom color.',
            customizeHelp: 'Use the left sliders and top toolbar to adjust paint, flow and capture. The eye hides or shows the interface.'
        },
        tr: {
            helpLead: 'Dokunarak boya ekle · sürükleyerek it',
            moveTitle: 'Sürükleyerek İt',
            moveHelp: 'Parmağını ebru alanında sürükleyerek boyayı hareket ettir. Sürükleme yeni boya eklemez.',
            dropTitle: 'Dokunarak Boya Ekle',
            dropHelp: 'Seçtiğin renkte bir damla eklemek için ebru alanına bir kez kısa dokun. Yeni damla için parmağını kaldırıp tekrar dokun.',
            colorHelp: 'Üst araç çubuğundaki renk paletini aç ve bir renk seç veya özel rengini oluştur.',
            customizeHelp: 'Damla boyutu için sol kaydırıcıları, akış ve kayıt için üst araç çubuğunu kullan. Göz simgesiyle arayüzü gizle veya göster.'
        }
    };
    const storageKey = 'ebru-language';
    let language = 'en';
    try {
        const saved = localStorage.getItem(storageKey);
        if (saved === 'en' || saved === 'tr') language = saved;
    } catch { /* Language selection still works when storage is unavailable. */ }

    const t = key => (window.EbruDevice.touch && touchMessages[language][key]) || messages[language][key] || messages.en[key] || key;
    function apply(root = document) {
        const targets = [
            ['data-i18n', null], ['data-i18n-aria', 'aria-label'],
            ['data-i18n-title', 'title'], ['data-i18n-badge', 'data-badge']
        ];
        for (const [source, attribute] of targets) {
            const elements = [...root.querySelectorAll('[' + source + ']')];
            if (root.matches && root.matches('[' + source + ']')) elements.unshift(root);
            for (const element of elements) {
                const text = t(element.getAttribute(source));
                if (attribute) element.setAttribute(attribute, text);
                else element.textContent = text;
            }
        }
    }
    function bind(element, key) {
        element.dataset.i18n = key;
        element.textContent = t(key);
    }
    function refresh() {
        document.documentElement.lang = language;
        document.title = t('pageTitle');
        for (const selector of ['meta[name="description"]', 'meta[property="og:description"]'])
            document.querySelector(selector)?.setAttribute('content', t('description'));
        document.querySelector('meta[property="og:title"]')?.setAttribute('content', t('pageTitle'));
        apply();
        document.querySelectorAll('[data-language]').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.language === language));
        });
        window.dispatchEvent(new Event('ebru-language-change'));
    }
    function setLanguage(next) {
        if (next !== 'en' && next !== 'tr') return;
        language = next;
        try { localStorage.setItem(storageKey, language); } catch { /* Optional persistence. */ }
        refresh();
    }
    document.querySelectorAll('[data-language]').forEach(button => {
        button.addEventListener('click', () => setLanguage(button.dataset.language));
    });
    window.addEventListener('ebru-device-change', refresh);
    refresh();
    return { t, apply, bind, setLanguage, get language() { return language; } };
})();
