(function () {
  "use strict";

  /* ---------- נתונים והגדרות ---------- */

  const PLACES = [
    { id: "tel-aviv-port", name: "נמל תל אביב", english: "Tel Aviv Port", short: "הנמל", category: "food", lat: 32.0965, lng: 34.7733, kids: true, description: "טיילת עץ רחבה על הים, עם מסעדות, בתי קפה וחנויות." },
    { id: "sarona-market", name: "שרונה מרקט", english: "Sarona Market", short: "שרונה", category: "food", lat: 32.0715, lng: 34.7868, kids: true, description: "שוק אוכל מקורה וממוזג, ליד בתי המושבה הטמפלרית המשופצים." },
    { id: "carmel-market", name: "שוק הכרמל", english: "Carmel Market", short: "שוק הכרמל", category: "food", lat: 32.0687, lng: 34.7690, kids: true, description: "השוק הגדול והצבעוני של העיר, עם פירות, מאפים ואוכל רחוב." },
    { id: "levinsky-market", name: "שוק לוינסקי", english: "Levinsky Market", short: "לוינסקי", category: "food", lat: 32.0602, lng: 34.7726, kids: false, description: "רחוב של תבלינים, פיצוחים ומעדניות ותיקות ליד שכונת פלורנטין." },
    { id: "metzitzim-beach", name: "חוף מציצים", english: "Metzitzim Beach", short: "מציצים", category: "beach", lat: 32.0936, lng: 34.7710, kids: true, description: "חוף משפחתי ונעים, כמה צעדים מנמל תל אביב." },
    { id: "gordon-beach", name: "חוף גורדון", english: "Gordon Beach", short: "גורדון", category: "beach", lat: 32.0828, lng: 34.7675, kids: true, description: "חוף מרכזי ותוסס, מוכר במגרשי הכדורעף שעל החול." },
    { id: "frishman-beach", name: "חוף פרישמן", english: "Frishman Beach", short: "פרישמן", category: "beach", lat: 32.0803, lng: 34.7669, kids: true, description: "חוף רחב במרכז הטיילת, קרוב לבתי מלון ולבתי קפה." },
    { id: "jerusalem-beach", name: "חוף ירושלים", english: "Jerusalem Beach", short: "ירושלים", category: "beach", lat: 32.0739, lng: 34.7642, kids: true, description: "חוף פתוח ורגוע יחסית, קרוב לרחוב אלנבי ולשוק הכרמל." },
    { id: "tel-aviv-museum", name: "מוזיאון תל אביב לאמנות", english: "Tel Aviv Museum of Art", short: "מוזיאון תל אביב", category: "culture", lat: 32.0773, lng: 34.7869, kids: true, description: "אמנות ישראלית ובינלאומית, מודרנית ועכשווית, במבנה מרשים." },
    { id: "habima-theatre", name: "תיאטרון הבימה", english: "Habima Theatre", short: "הבימה", category: "culture", lat: 32.0725, lng: 34.7793, kids: false, description: "התיאטרון הלאומי של ישראל, בכיכר רחבה עם גינה שקועה." },
    { id: "eretz-israel-museum", name: "מוזיאון ארץ ישראל", english: "Eretz Israel Museum", short: "ארץ ישראל", category: "culture", lat: 32.1028, lng: 34.7956, kids: true, description: "ארכאולוגיה, היסטוריה ותרבות מקומית בביתנים סביב תל קסילה." },
    { id: "jaffa-clock-tower", name: "מגדל השעון ביפו", english: "Jaffa Clock Tower", short: "מגדל השעון", category: "culture", lat: 32.0556, lng: 34.7566, kids: true, description: "מגדל מהתקופה העות'מאנית, נקודת פתיחה טובה לסיור ביפו." }
  ];

  const CATEGORY_NAMES = { food: "אוכל", beach: "חופים", culture: "תרבות" };
  const STORAGE = { maps: "tlv-guide-maps-key", gemini: "tlv-guide-gemini-key" };
  const TEL_AVIV = { lat: 32.0806, lng: 34.7760 };
  // גבולות המפה: תל אביב-יפו עם מעט ים ממערב
  const CITY_BOUNDS = { north: 32.150, south: 32.025, west: 34.715, east: 34.855 };
  const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/";
  // המודל הראשי מתבקש לחשוב בקצרה. אם הוא לא עונה בזמן, עוברים לגיבוי
  const MAIN_MODEL = { name: "gemini-3.8-flash", thinking: { thinkingLevel: "LOW" } };
  const BACKUP_MODEL = { name: "gemini-3.5-flash-lite" };
  const CHAT_TIMEOUTS = { main: 15000, backup: 30000 };
  const PLAN_TIMEOUTS = { main: 30000, backup: 40000 }; // מסלול ארוך יותר לכתיבה
  const MAP_TIMEOUT = 20000;
  const MAX_HISTORY = 20; // 10 שאלות ו-10 תשובות

  const TEXT = {
    storage: "הדפדפן לא מאפשר לשמור את המפתחות. כדאי לנסות חלון רגיל ולא חלון פרטי.",
    noKeys: "צריך להדביק לפחות מפתח אחד.",
    badCharacters: "נראה שהודבק כאן משהו שאינו מפתח. העתיקו אותו שוב והדביקו.",
    mapsRejected: "Google לא קיבלה את המפתח למפה. בדקו שהוא הועתק במלואו או הביאו מפתח חדש. אם הוא עבד קודם, ייתכן שנגמרה המכסה להיום.",
    geminiRejected: "המפתח לצ'אט נדחה. בדקו שהוא הועתק במלואו או הביאו מפתח חדש.",
    busy: "המדריך עמוס כרגע או שנגמרה המכסה. נסו שוב בעוד דקה, ואם זה לא עוזר, נסו מחר.",
    offline: "אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.",
    timeout: "המדריך לא ענה בזמן. נסו לשאול שוב בעוד רגע.",
    unclear: "המדריך לא הצליח לבחור מקום מהרשימה. נסו לנסח את השאלה אחרת.",
    saveFailed: "לא הצלחנו לשמור את הקובץ. נסו שוב או פתחו את האתר בדפדפן אחר.",
    planUnclear: "המדריך לא הצליח לבנות מסלול שלם. נסו שוב, או שנו מעט את הבקשה.",
    emptyQuestion: "כתבו קודם שאלה למדריך."
  };

  const $ = (id) => document.getElementById(id);

  const state = {
    keys: readKeys(),
    filter: "all",
    selectedId: null,
    map: null,
    infoWindow: null,
    routeLine: null,
    mapRejected: false,
    markers: new Map(),   // placeId -> { marker, sign, number }
    listItems: new Map(), // placeId -> { item, button, details }
    history: [],
    busy: false,          // בקשה אחת ל-Gemini בכל פעם
    plan: null,           // [{ title, stops: [{ placeId, start, end, reason }] }]
    planDay: 0,
    planOpen: false,
    setupOpener: null
  };

  /* ---------- שמירת מפתחות ---------- */

  function readKeys() {
    try {
      return {
        maps: localStorage.getItem(STORAGE.maps) || "",
        gemini: localStorage.getItem(STORAGE.gemini) || ""
      };
    } catch (error) {
      return { maps: "", gemini: "" };
    }
  }

  function saveKeys(keys) {
    try {
      for (const name of ["maps", "gemini"]) {
        if (keys[name]) {
          localStorage.setItem(STORAGE[name], keys[name]);
        } else {
          localStorage.removeItem(STORAGE[name]);
        }
      }
      const saved = readKeys();
      return saved.maps === keys.maps && saved.gemini === keys.gemini;
    } catch (error) {
      return false;
    }
  }

  // מסיר רווחים וגם סימני כיוון נסתרים שנדבקים לפעמים בהעתקה בעברית
  function cleanKey(value) {
    return value.replace(/[\s\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, "");
  }

  /* ---------- מסך הפתיחה ---------- */

  function showError(element, message) {
    element.textContent = message || "";
    element.hidden = !message;
  }

  function setFieldError(name, message) {
    showError($(name + "KeyError"), message);
    if (message) {
      $(name + "Key").setAttribute("aria-invalid", "true");
    } else {
      $(name + "Key").removeAttribute("aria-invalid");
    }
  }

  function clearSetupErrors() {
    setFieldError("maps", "");
    setFieldError("gemini", "");
    showError($("setupError"), "");
  }

  function openSetup(opener) {
    const setup = $("setup");
    if (!setup.hidden) return; // כבר פתוח: לא מוחקים מה שהוקלד
    clearSetupErrors();
    state.setupOpener = opener || null;
    $("mapsKey").value = state.keys.maps;
    $("geminiKey").value = state.keys.gemini;
    $("setupClose").hidden = !state.keys.maps && !state.keys.gemini;
    setup.hidden = false;
    $("app").inert = true;
    (state.keys.maps && !state.keys.gemini ? $("geminiKey") : $("mapsKey")).focus();
  }

  function closeSetup() {
    if ($("setupClose").hidden) return;
    $("setup").hidden = true;
    $("app").inert = false;
    if (state.setupOpener) state.setupOpener.focus();
  }

  function rejectKey(name, message) {
    openSetup();
    setFieldError(name, message);
    $(name + "Key").focus();
  }

  function submitSetup(event) {
    event.preventDefault();
    clearSetupErrors();

    const keys = { maps: cleanKey($("mapsKey").value), gemini: cleanKey($("geminiKey").value) };
    $("mapsKey").value = keys.maps;
    $("geminiKey").value = keys.gemini;

    if (!keys.maps && !keys.gemini) {
      showError($("setupError"), TEXT.noKeys);
      $("mapsKey").focus();
      return;
    }

    const invalid = ["maps", "gemini"].filter((name) => /[^\x21-\x7E]/.test(keys[name]));
    if (invalid.length) {
      invalid.forEach((name) => setFieldError(name, TEXT.badCharacters));
      $(invalid[0] + "Key").focus();
      return;
    }

    if (!saveKeys(keys)) {
      showError($("setupError"), TEXT.storage);
      return;
    }
    location.reload();
  }

  /* ---------- רשימה, סינון ובחירה ---------- */

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function kidsText(place) {
    return place.kids ? "מתאים לילדים" : "פחות מתאים לילדים";
  }

  function buildList() {
    for (const place of PLACES) {
      const item = document.createElement("li");
      const button = createElement("button", "place " + place.category);
      button.type = "button";

      const english = createElement("span", "place-english", place.english);
      english.lang = "en";
      // הפרטים מוצגים ברשימה רק כשאין מפה שאפשר לפתוח בה חלונית
      const details = createElement("span", "place-details", place.description + " " + kidsText(place) + ".");
      details.hidden = true;

      button.append(createElement("span", "place-name", place.name), english, details);
      button.addEventListener("click", () => selectPlace(place.id));
      item.append(button);
      $("places").append(item);
      state.listItems.set(place.id, { item, button, details });
    }
  }

  // העצירות של היום שמוצג, או null כשלא מוצג מסלול
  function currentStops() {
    return state.planOpen ? state.plan[state.planDay].stops : null;
  }

  function matchesFilter(place) {
    return state.filter === "all" || place.category === state.filter;
  }

  function isVisible(place) {
    const stops = currentStops();
    return stops ? stops.some((stop) => stop.placeId === place.id) : matchesFilter(place);
  }

  function setFilter(filter) {
    state.filter = filter;
    for (const button of $("filters").children) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    }
    refreshPlaces();
  }

  // מעדכן את הרשימה, הסמנים והקו לפי הסינון או לפי היום במסלול
  function refreshPlaces() {
    const stops = currentStops();
    for (const place of PLACES) {
      const visible = isVisible(place);
      state.listItems.get(place.id).item.hidden = !matchesFilter(place);
      const entry = state.markers.get(place.id);
      if (entry) {
        const position = stops ? stops.findIndex((stop) => stop.placeId === place.id) + 1 : 0;
        entry.number.textContent = position || "";
        entry.number.hidden = !position;
        entry.marker.title = position ? position + ". " + place.name : place.name;
        entry.marker.map = visible ? state.map : null;
      }
      if (!visible && place.id === state.selectedId) clearSelection();
    }
    if (state.routeLine) {
      state.routeLine.setPath((stops || []).map((stop) => {
        const place = findPlace(stop.placeId);
        return { lat: place.lat, lng: place.lng };
      }));
    }
    paintSelection();
  }

  function clearSelection() {
    state.selectedId = null;
    if (state.infoWindow) state.infoWindow.close();
  }

  function paintSelection() {
    for (const place of PLACES) {
      const selected = place.id === state.selectedId;
      const { button, details } = state.listItems.get(place.id);
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      details.hidden = !selected || Boolean(state.map);

      const stopButton = $("stops").querySelector('[data-place="' + place.id + '"]');
      if (stopButton) {
        stopButton.classList.toggle("is-selected", selected);
        stopButton.setAttribute("aria-pressed", String(selected));
      }

      const entry = state.markers.get(place.id);
      if (entry) {
        entry.sign.classList.toggle("is-selected", selected);
        entry.marker.zIndex = selected ? 1000 : null;
      }
    }
  }

  function findPlace(placeId) {
    return PLACES.find((place) => place.id === placeId);
  }

  function selectPlace(placeId) {
    const place = findPlace(placeId);
    if (!place) return;
    if (state.planOpen && !isVisible(place)) {
      // המקום ביום אחר במסלול, או בכלל לא במסלול
      const day = state.plan.findIndex(({ stops }) => stops.some((stop) => stop.placeId === placeId));
      if (day === -1) closePlan();
      else showPlanDay(day);
    }
    if (!isVisible(place)) setFilter("all");
    state.selectedId = placeId;
    paintSelection();
    showOnMap(place);
  }

  function showOnMap(place) {
    if (!state.map) return; // אם המפה עוד נטענת, המקום ייפתח כשתהיה מוכנה
    // במסלול לא מתקרבים, כדי שהקו והעצירות האחרות יישארו על המסך
    if (!state.planOpen && state.map.getZoom() < 15) state.map.setZoom(15);
    state.map.panTo({ lat: place.lat, lng: place.lng });

    const title = createElement("div", "info-title", place.name);
    title.dir = "rtl";
    const content = createElement("div", "info");
    content.dir = "rtl";
    content.append(
      createElement("p", "", place.description),
      createElement("p", "info-kids", kidsText(place))
    );
    state.infoWindow.setOptions({ headerContent: title, content: content, ariaLabel: place.name });
    state.infoWindow.open({ map: state.map, anchor: state.markers.get(place.id).marker, shouldFocus: false });
  }

  /* ---------- המפה ---------- */

  function showOverview() {
    if (!state.map) return;
    state.map.setZoom($("map").clientHeight >= 720 ? 14 : 13); // כל 12 המקומות נכנסים למסך
    state.map.setCenter(TEL_AVIV);
  }

  // ממקם את המפה כך שכל המקומות ברשימה נראים, עם שוליים לשלטים
  function fitPlaces(places) {
    if (!state.map) return;
    const lats = places.map((place) => place.lat);
    const lngs = places.map((place) => place.lng);
    const [south, north] = [Math.min(...lats), Math.max(...lats)];
    const [west, east] = [Math.min(...lngs), Math.max(...lngs)];
    const center = { lat: (south + north) / 2, lng: (west + east) / 2 };
    const width = Math.max($("map").clientWidth - 130, 100);
    const height = Math.max($("map").clientHeight - 100, 100);

    let zoom = 15;
    while (zoom > 10) {
      const pixelsPerDegree = 256 * 2 ** zoom / 360;
      const fitsWidth = (east - west) * pixelsPerDegree <= width;
      const fitsHeight = (north - south) * pixelsPerDegree / Math.cos(center.lat * Math.PI / 180) <= height;
      if (fitsWidth && fitsHeight) break;
      zoom--;
    }
    state.map.setZoom(zoom);
    state.map.setCenter(center);
  }

  function showMapMessage(message, buttonText, onClick) {
    $("mapMessageText").textContent = message;
    const button = $("mapMessageButton");
    button.hidden = !buttonText;
    button.textContent = buttonText || "";
    button.onclick = onClick || null;
    $("mapMessage").hidden = false;
  }

  function showMapLoadError() {
    const message = navigator.onLine
      ? "לא הצלחנו לטעון את המפה. בדקו את החיבור לאינטרנט ונסו שוב."
      : TEXT.offline;
    showMapMessage(message, "לנסות שוב", () => location.reload());
  }

  function openSetupFromButton(event) {
    openSetup(event.currentTarget);
  }

  function loadMap() {
    if (!state.keys.maps) {
      showMapMessage("חסר המפתח למפה, ולכן המפה עדיין לא מוצגת.", "הוספת מפתח למפה", openSetupFromButton);
      return;
    }

    showMapMessage("המפה נטענת…");
    const timer = setTimeout(showMapLoadError, MAP_TIMEOUT);

    // Google קוראת לפונקציה הזו כשהמפתח נדחה
    window.gm_authFailure = () => {
      clearTimeout(timer);
      state.mapRejected = true;
      state.map = null;
      state.infoWindow = null;
      state.routeLine = null;
      state.markers.clear();
      paintSelection();
      showMapMessage("המפתח למפה נדחה, ולכן המפה לא מוצגת.", "החלפת מפתח למפה", openSetupFromButton);
      rejectKey("maps", TEXT.mapsRejected);
    };

    window.initTelAvivMap = async () => {
      try {
        await createMap();
        clearTimeout(timer);
      } catch (error) {
        console.error(error);
        clearTimeout(timer);
        if (!state.mapRejected) showMapLoadError();
      }
    };

    const params = new URLSearchParams({
      key: state.keys.maps,
      v: "weekly",
      loading: "async",
      libraries: "marker",
      language: "he",
      region: "IL",
      callback: "initTelAvivMap"
    });
    const script = document.createElement("script");
    script.src = "https://maps.googleapis.com/maps/api/js?" + params;
    script.async = true;
    script.onerror = () => {
      clearTimeout(timer);
      showMapLoadError();
    };
    document.head.append(script);
  }

  async function createMap() {
    const [{ Map: GoogleMap, InfoWindow, Polyline }, { AdvancedMarkerElement }] = await Promise.all([
      google.maps.importLibrary("maps"),
      google.maps.importLibrary("marker")
    ]);
    if (state.mapRejected) return;

    const map = new GoogleMap($("map"), {
      center: TEL_AVIV,
      zoom: 13,
      mapId: "DEMO_MAP_ID",
      restriction: { latLngBounds: CITY_BOUNDS, strictBounds: false },
      minZoom: $("map").clientHeight >= 500 ? 13 : 12,
      clickableIcons: false,
      gestureHandling: "greedy",
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false
    });
    state.map = map;
    state.infoWindow = new InfoWindow({ maxWidth: 280 });
    state.routeLine = new Polyline({
      map: map,
      path: [],
      clickable: false,
      strokeColor: "#14305c",
      strokeOpacity: 0.85,
      strokeWeight: 4
    });

    for (const place of PLACES) {
      const position = { lat: place.lat, lng: place.lng };
      const sign = createElement("div", "sign " + place.category);
      const number = createElement("span", "sign-number");
      number.hidden = true;
      sign.append(number, place.short);
      sign.dir = "rtl";
      const marker = new AdvancedMarkerElement({
        map: map,
        position: position,
        title: place.name,
        gmpClickable: true
      });
      marker.append(sign);
      marker.addEventListener("gmp-click", () => {
        selectPlace(place.id);
        const row = state.planOpen
          ? $("stops").querySelector('[data-place="' + place.id + '"]')
          : state.listItems.get(place.id).button;
        row.scrollIntoView({ block: "nearest" });
      });
      state.markers.set(place.id, { marker, sign, number });
    }

    $("mapMessage").hidden = true;
    refreshPlaces();
    if (state.planOpen) fitPlaces(currentStops().map((stop) => findPlace(stop.placeId)));
    else showOverview();
    if (state.selectedId) selectPlace(state.selectedId);
  }

  /* ---------- הצ'אט עם Gemini ---------- */

  function chatError(type) {
    const error = new Error(type);
    error.type = type;
    return error;
  }

  function describePlaces() {
    return JSON.stringify(PLACES.map((place) => ({
      placeId: place.id,
      name: place.name,
      english: place.english,
      category: CATEGORY_NAMES[place.category],
      description: place.description,
      goodForKids: place.kids,
      lat: place.lat,
      lng: place.lng
    })));
  }

  function buildInstructions() {
    const planLines = state.plan
      ? ["המסלול שכבר נבנה למשתמש. אפשר להתייחס אליו, אבל כדי לשנות אותו המשתמש צריך ללחוץ על \"תכנון טיול\":", JSON.stringify(state.plan)]
      : [];
    return [
      "אתה מדריך טיולים ידידותי בתל אביב.",
      "בכל תשובה בחר מקום אחד בלבד מהרשימה שלמטה, המתאים ביותר לשאלה ולמה שנאמר קודם בשיחה.",
      "אל תמליץ על מקום שאינו ברשימה. אם אין התאמה מלאה, בחר את המקום הקרוב ביותר לבקשה ואמור זאת.",
      "אין לך מידע חי. אל תמציא מזג אוויר, מחירים, אירועים או שעות פתיחה.",
      "החזר רק JSON, בלי טקסט לפניו או אחריו, במבנה:",
      '{"placeId": "מזהה מהרשימה", "answer": "תשובה בעברית, עד שלושה משפטים קצרים, בלי עיצוב"}',
      "רשימת המקומות:",
      describePlaces(),
      ...planLines
    ].join("\n");
  }

  async function requestGemini(model, timeout, instructions, contents) {
    const generationConfig = { responseMimeType: "application/json" };
    if (model.thinking) generationConfig.thinkingConfig = model.thinking;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(GEMINI_URL + model.name + ":generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": state.keys.gemini },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: instructions }] },
          contents: contents,
          generationConfig: generationConfig
        }),
        signal: controller.signal
      });
      return { status: response.status, ok: response.ok, body: await response.text() };
    } catch (error) {
      throw chatError(error.name === "AbortError" ? "timeout" : "offline");
    } finally {
      clearTimeout(timer);
    }
  }

  // שולח בקשה, עובר לגיבוי אם צריך, ומחזיר את הטקסט של התשובה
  async function callGemini(instructions, contents, timeouts) {
    const isBusy = (response) => response.status === 429 || response.status === 503;

    let response = await requestGemini(MAIN_MODEL, timeouts.main, instructions, contents).catch((error) => {
      if (error.type !== "timeout") throw error;
      return null;
    });
    if (!response || isBusy(response)) {
      response = await requestGemini(BACKUP_MODEL, timeouts.backup, instructions, contents);
    }
    if (isBusy(response)) throw chatError("busy");

    if (response.status === 401 || response.status === 403 ||
        (response.status === 400 && response.body.includes("API_KEY_INVALID"))) {
      throw chatError("rejected");
    }
    if (!response.ok) {
      console.error("Gemini", response.status, response.body);
      const error = chatError("server");
      error.status = response.status;
      throw error;
    }

    try {
      return JSON.parse(response.body).candidates[0].content.parts
        .filter((part) => part.text && !part.thought)
        .map((part) => part.text)
        .join("");
    } catch (error) {
      return ""; // תשובה ריקה או חסומה
    }
  }

  async function askGemini(question) {
    const userTurn = { role: "user", parts: [{ text: question }] };
    const text = await callGemini(buildInstructions(), state.history.concat(userTurn), CHAT_TIMEOUTS);
    const reply = parseReply(text);
    if (!reply) throw chatError("unclear");

    state.history.push(userTurn, { role: "model", parts: [{ text: JSON.stringify(reply) }] });
    state.history = state.history.slice(-MAX_HISTORY);
    return reply;
  }

  function cleanText(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function parseReply(text) {
    for (const value of extractObjects(text)) {
      const placeId = cleanText(value.placeId);
      const answer = cleanText(value.answer);
      if (answer && findPlace(placeId)) return { placeId, answer };
    }
    return null;
  }

  // מוצא כל אובייקט JSON תקין בתוך הטקסט, גם אם יש סביבו מילים
  function extractObjects(text) {
    const found = [];
    for (let start = text.indexOf("{"); start !== -1; start = text.indexOf("{", start + 1)) {
      let depth = 0;
      let inString = false;
      for (let i = start; i < text.length; i++) {
        const char = text[i];
        if (inString) {
          if (char === "\\") i++;
          else if (char === '"') inString = false;
        } else if (char === '"') {
          inString = true;
        } else if (char === "{") {
          depth++;
        } else if (char === "}" && --depth === 0) {
          try {
            found.push(JSON.parse(text.slice(start, i + 1)));
          } catch (error) {
            // לא JSON תקין, ממשיכים לחפש
          }
          break;
        }
      }
    }
    return found;
  }

  function showAnswer(question, text, loading) {
    $("answerQuestion").textContent = question;
    $("answerQuestion").hidden = !question;
    $("answerText").textContent = text;
    $("answer").classList.toggle("is-loading", loading);
    $("answer").classList.toggle("is-welcome", !question); // משפט הפתיחה, לפני השאלה הראשונה
  }

  async function submitQuestion(event) {
    event.preventDefault();
    if (state.busy) return;

    const input = $("question");
    const question = input.value.trim();
    showError($("chatError"), "");
    if (!question) {
      showError($("chatError"), TEXT.emptyQuestion);
      input.focus();
      return;
    }

    const previous = { question: $("answerQuestion").textContent, text: $("answerText").textContent };
    setBusy(true);
    showAnswer(question, "המדריך חושב…", true);

    try {
      const reply = await askGemini(question);
      showAnswer(question, reply.answer, false);
      if (input.value.trim() === question) input.value = "";
      selectPlace(reply.placeId);
      $("answer").scrollIntoView({ block: "nearest" });
    } catch (error) {
      showAnswer(previous.question, previous.text, false);
      reportGeminiError(error, $("chatError"));
    } finally {
      setBusy(false);
    }
  }

  function setBusy(busy) {
    state.busy = busy;
    for (const id of ["askButton", "planSubmit", "planToggle"]) $(id).disabled = busy;
  }

  function reportGeminiError(error, element) {
    if (error.type === "rejected") {
      showError(element, TEXT.geminiRejected);
      rejectKey("gemini", TEXT.geminiRejected);
    } else if (error.type === "server") {
      showError(element, "משהו השתבש אצל המדריך (שגיאה " + error.status + "). נסו שוב בעוד רגע.");
    } else {
      if (!error.type) console.error(error);
      showError(element, TEXT[error.type] || "משהו השתבש. נסו שוב.");
    }
  }

  /* ---------- תכנון טיול ---------- */

  function togglePlanForm(open) {
    $("planForm").hidden = !open;
    $("planToggle").setAttribute("aria-expanded", String(open));
    if (open) {
      showError($("planError"), "");
      $("planForm").scrollIntoView({ block: "nearest" });
      $("planForm").querySelector("input:checked").focus({ preventScroll: true });
    }
  }

  function buildPlanInstructions(days) {
    return [
      "אתה מתכנן טיולים בתל אביב. בנה לוח זמנים לפי שעות, רק מהמקומות שברשימה שלמטה.",
      "מספר הימים: בדיוק " + days + ". בכל יום 3 או 4 עצירות.",
      "כל מקום מופיע פעם אחת לכל היותר בכל הטיול.",
      "סדר את העצירות לפי השעה ולפי קרבה על המפה, כדי שלא יצטרכו ללכת הלוך ושוב. השאר זמן מעבר בין עצירות.",
      "התאם את הבחירה לתקציב, למי שמגיע ולמה שחשוב לו. מקומות אוכל מתאימים לשעות של ארוחה.",
      "אין לך מידע חי. אל תמציא מחירים, אירועים, מזג אוויר או שעות פתיחה.",
      "בכל עצירה כתוב ב-reason משפט אחד קצר בעברית שמסביר למה היא מתאימה דווקא למטיילים האלה.",
      "החזר רק JSON, בלי טקסט לפניו או אחריו, במבנה:",
      '{"days": [{"title": "כותרת קצרה ליום", "stops": [{"placeId": "מזהה מהרשימה", "start": "09:30", "end": "11:00", "reason": "משפט אחד"}]}]}',
      "רשימת המקומות:",
      describePlaces()
    ].join("\n");
  }

  // מחזיר "09:30", או מחרוזת ריקה אם זו לא שעה
  function cleanTime(value) {
    const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(cleanText(value));
    return match ? match[1].padStart(2, "0") + ":" + match[2] : "";
  }

  // מקבל רק מסלול שלם: מספר הימים שביקשו, ולפחות שתי עצירות מהרשימה בכל יום
  function parsePlan(text, dayCount) {
    for (const value of extractObjects(text)) {
      if (!Array.isArray(value.days) || value.days.length !== dayCount) continue;
      const used = new Set();
      const days = value.days.map((day) => {
        const stops = [];
        for (const stop of (day && Array.isArray(day.stops) ? day.stops : [])) {
          if (!stop) continue;
          const placeId = cleanText(stop.placeId);
          const start = cleanTime(stop.start);
          const end = cleanTime(stop.end);
          const reason = cleanText(stop.reason);
          if (!findPlace(placeId) || used.has(placeId) || !start || !reason) continue;
          used.add(placeId);
          stops.push({ placeId, start, end: end > start ? end : "", reason });
        }
        stops.sort((a, b) => a.start.localeCompare(b.start));
        return { title: cleanText(day && day.title), stops };
      });
      if (days.every((day) => day.stops.length >= 2)) return days;
    }
    return null;
  }

  async function submitPlan(event) {
    event.preventDefault();
    if (state.busy) return;

    const form = $("planForm");
    const days = Number(form.elements.days.value);
    const request = [
      "ימים: " + days,
      "תקציב: " + form.elements.budget.value,
      "מי מגיע: " + ($("planWho").value.trim() || "לא צוין"),
      "מה חשוב: " + ($("planWishes").value.trim() || "לא צוין")
    ].join("\n");

    showError($("planError"), "");
    setBusy(true);
    $("planSubmit").textContent = "בונים לכם מסלול…";
    try {
      const contents = [{ role: "user", parts: [{ text: request }] }];
      const plan = parsePlan(await callGemini(buildPlanInstructions(days), contents, PLAN_TIMEOUTS), days);
      if (!plan) throw chatError("planUnclear");
      state.plan = plan;
      togglePlanForm(false);
      openPlan(0);
    } catch (error) {
      reportGeminiError(error, $("planError"));
    } finally {
      setBusy(false);
      $("planSubmit").textContent = "בנו לי מסלול";
    }
  }

  function setPlanOpen(open) {
    state.planOpen = open;
    $("plan").hidden = !open;
    $("filters").hidden = open;
    $("places").hidden = open;
    $("planReopen").hidden = open || !state.plan;
  }

  function openPlan(day) {
    setPlanOpen(true);
    $("planDays").replaceChildren(...state.plan.map((unused, index) => {
      const button = createElement("button", "", "יום " + (index + 1));
      button.type = "button";
      button.addEventListener("click", () => showPlanDay(index));
      return button;
    }));
    showPlanDay(day);
    $("planTitle").focus({ preventScroll: true });
    $("plan").scrollIntoView({ block: "start" });
  }

  function closePlan() {
    setPlanOpen(false);
    clearSelection();
    refreshPlaces();
    showOverview();
  }

  const PLAN_FILE_STYLE = [
    "body{max-width:640px;margin:0 auto;padding:24px 20px;color:#1d2a3f;font:16px/1.5 'Segoe UI','Arial Hebrew',Arial,sans-serif}",
    "h1,h2,h3{color:#14305c;line-height:1.25}h1{margin:0 0 8px;font-size:28px}h2{margin:28px 0 8px;padding-top:16px;border-top:3px solid #ffc928;font-size:21px}h3{margin:0;font-size:17px}",
    "ol{margin:0;padding:0;list-style:none}li{padding:12px 0;border-bottom:1px solid #d5dde8;break-inside:avoid}p{margin:2px 0}",
    ".time,.note{color:#56647a}a{color:#2563c9}"
  ].join("");

  // בונה עמוד אחד עם כל הימים, שנפתח בכל דפדפן ואפשר להדפיס
  function buildPlanFile() {
    const file = document.implementation.createHTMLDocument("המסלול שלנו בתל אביב");
    file.documentElement.lang = "he";
    file.documentElement.dir = "rtl";
    const charset = file.createElement("meta");
    charset.setAttribute("charset", "utf-8");
    const viewport = file.createElement("meta");
    viewport.name = "viewport";
    viewport.content = "width=device-width, initial-scale=1";
    const style = file.createElement("style");
    style.textContent = PLAN_FILE_STYLE;
    file.head.prepend(charset, viewport);
    file.head.append(style);
    file.body.append(createElement("h1", "", "המסלול שלנו בתל אביב"));

    state.plan.forEach(({ title, stops }, dayIndex) => {
      const list = document.createElement("ol");
      stops.forEach((stop, index) => {
        const place = findPlace(stop.placeId);
        const time = createElement("p", "time");
        const range = createElement("bdi", "", formatTime(stop));
        range.dir = "ltr";
        time.append(range);
        const link = createElement("a", "", "פתיחה ב-Google Maps");
        link.href = "https://www.google.com/maps/search/?api=1&query=" + place.lat + "," + place.lng;
        const item = document.createElement("li");
        item.append(
          time,
          createElement("h3", "", (index + 1) + ". " + place.name),
          createElement("p", "", stop.reason),
          createElement("p", "", kidsText(place)),
          link
        );
        list.append(item);
      });
      file.body.append(createElement("h2", "", "יום " + (dayIndex + 1) + (title ? ": " + title : "")), list);
    });
    file.body.append(createElement("p", "note", "כדאי לבדוק שעות פתיחה לפני שיוצאים."));
    return "<!DOCTYPE html>\n" + file.documentElement.outerHTML;
  }

  function savePlan() {
    showError($("planSaveError"), "");
    try {
      const url = URL.createObjectURL(new Blob([buildPlanFile()], { type: "text/html;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "מסלול-תל-אביב.html";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (error) {
      console.error(error);
      showError($("planSaveError"), TEXT.saveFailed);
    }
  }

  function formatTime(stop) {
    return stop.end ? stop.start + "–" + stop.end : stop.start;
  }

  function showPlanDay(day) {
    state.planDay = day;
    clearSelection();
    [...$("planDays").children].forEach((button, index) => {
      button.setAttribute("aria-pressed", String(index === day));
    });
    const { title, stops } = state.plan[day];
    $("planDayTitle").textContent = title;
    $("planDayTitle").hidden = !title;
    $("stops").replaceChildren(...stops.map((stop, index) => {
      const place = findPlace(stop.placeId);
      const button = createElement("button", "stop " + place.category);
      button.type = "button";
      button.dataset.place = place.id;
      const time = createElement("span", "stop-time");
      const range = createElement("bdi", "", formatTime(stop));
      range.dir = "ltr";
      time.append(range);
      button.append(
        createElement("span", "stop-number", String(index + 1)),
        time,
        createElement("span", "stop-name", place.name),
        createElement("span", "stop-reason", stop.reason)
      );
      button.addEventListener("click", () => selectPlace(place.id));
      const item = document.createElement("li");
      item.append(button);
      return item;
    }));
    refreshPlaces();
    fitPlaces(stops.map((stop) => findPlace(stop.placeId)));
  }

  /* ---------- הפעלה ---------- */

  buildList();
  paintSelection();

  $("filters").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) setFilter(button.dataset.filter);
  });
  $("askForm").addEventListener("submit", submitQuestion);
  $("planToggle").addEventListener("click", () => togglePlanForm($("planForm").hidden));
  $("planForm").addEventListener("submit", submitPlan);
  $("planSave").addEventListener("click", savePlan);
  $("planClose").addEventListener("click", () => {
    closePlan();
    $("planReopen").focus();
  });
  $("planReopen").addEventListener("click", () => openPlan(state.planDay));
  $("setupForm").addEventListener("submit", submitSetup);
  $("setupClose").addEventListener("click", closeSetup);
  $("setup").addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSetup();
  });
  document.querySelectorAll("[data-open-setup]").forEach((button) => {
    button.addEventListener("click", openSetupFromButton);
  });

  $("chat").hidden = !state.keys.gemini;
  $("chatMissing").hidden = Boolean(state.keys.gemini);

  if (state.keys.maps || state.keys.gemini) {
    loadMap();
  } else {
    openSetup();
  }
})();
