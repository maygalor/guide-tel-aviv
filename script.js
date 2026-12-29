(function () {
  "use strict";

  /* ---------- נתונים והגדרות ---------- */

  const PLACES = [
    { id: "tel-aviv-port", name: "נמל תל אביב", english: "Tel Aviv Port", short: "הנמל", category: "food", lat: 32.0965, lng: 34.7733, kids: true, description: "טיילת עץ רחבה על הים, עם מסעדות, בתי קפה וחנויות." },
    { id: "sarona-market", name: "שרונה מרקט", english: "Sarona Market", short: "שרונה", category: "food", lat: 32.0715, lng: 34.7868, kids: true, description: "שוק אוכל מקורה וממוזג, ליד בתי המושבה הטמפלרית המשופצים." },
    { id: "carmel-market", closedOnShabbat: true, name: "שוק הכרמל", english: "Carmel Market", short: "שוק הכרמל", category: "food", lat: 32.0687, lng: 34.7690, kids: true, description: "השוק הגדול והצבעוני של העיר, עם פירות, מאפים ואוכל רחוב." },
    { id: "levinsky-market", closedOnShabbat: true, name: "שוק לוינסקי", english: "Levinsky Market", short: "לוינסקי", category: "food", lat: 32.0602, lng: 34.7726, kids: false, description: "רחוב של תבלינים, פיצוחים ומעדניות ותיקות ליד שכונת פלורנטין." },
    { id: "metzitzim-beach", name: "חוף מציצים", english: "Metzitzim Beach", short: "מציצים", category: "beach", lat: 32.0936, lng: 34.7710, kids: true, description: "חוף משפחתי ונעים, כמה צעדים מנמל תל אביב." },
    { id: "gordon-beach", name: "חוף גורדון", english: "Gordon Beach", short: "גורדון", category: "beach", lat: 32.0828, lng: 34.7675, kids: true, description: "חוף מרכזי ותוסס, מוכר במגרשי הכדורעף שעל החול." },
    { id: "frishman-beach", name: "חוף פרישמן", english: "Frishman Beach", short: "פרישמן", category: "beach", lat: 32.0803, lng: 34.7669, kids: true, description: "חוף רחב במרכז הטיילת, קרוב לבתי מלון ולבתי קפה." },
    { id: "jerusalem-beach", name: "חוף ירושלים", english: "Jerusalem Beach", short: "ירושלים", category: "beach", lat: 32.0739, lng: 34.7642, kids: true, description: "חוף פתוח ורגוע יחסית, קרוב לרחוב אלנבי ולשוק הכרמל." },
    { id: "tel-aviv-museum", name: "מוזיאון תל אביב לאמנות", english: "Tel Aviv Museum of Art", short: "מוזיאון תל אביב", category: "culture", lat: 32.0773, lng: 34.7869, kids: true, description: "אמנות ישראלית ובינלאומית, מודרנית ועכשווית, במבנה מרשים." },
    { id: "habima-theatre", name: "תיאטרון הבימה", english: "Habima Theatre", short: "הבימה", category: "culture", lat: 32.0725, lng: 34.7793, kids: false, description: "התיאטרון הלאומי של ישראל, בכיכר רחבה עם גינה שקועה." },
    { id: "eretz-israel-museum", name: "מוזיאון ארץ ישראל", english: "Eretz Israel Museum", short: "ארץ ישראל", category: "culture", lat: 32.1028, lng: 34.7956, kids: true, description: "ארכאולוגיה, היסטוריה ותרבות מקומית בביתנים סביב תל קסילה." },
    { id: "jaffa-clock-tower", name: "מגדל השעון ביפו", english: "Jaffa Clock Tower", short: "מגדל השעון", category: "culture", lat: 32.0556, lng: 34.7566, kids: true, description: "מגדל מהתקופה העות'מאנית, נקודת פתיחה טובה לסיור ביפו." }
  ];

  // האיורים שעל הבולים, בגודל 40 על 52. צבע הרקע מגיע מהקטגוריה
  const STAMP_ART = {
    "tel-aviv-port": '<path d="M20 8v26" stroke="#fff" stroke-width="2"/><path d="M22 10l11 20H22z" fill="#fff"/><path d="M18 15L9 30h9z" fill="#ffc928"/><path d="M6 33h28l-5 8H11z" fill="#14305c"/><path d="M0 42q5-3 10 0t10 0 10 0 10 0v10H0z" fill="#fff"/>',
    "sarona-market": '<path d="M0 43h40v9H0z" fill="#14305c"/><path d="M8 26h21v17H8z" fill="#fff"/><path d="M4 27l14.500-14L33 27z" fill="#14305c"/><path d="M15.500 43v-8a3 3 0 0 1 6 0v8zM10.500 31h3v4h-3zM23.500 31h3v4h-3z" fill="#14305c"/><path d="M34 36v7" stroke="#fff" stroke-width="2"/><circle cx="34" cy="32" r="5" fill="#ffc928"/>',
    "carmel-market": '<path d="M4 7h32v7a4 4 0 0 1-8 0 4 4 0 0 1-8 0 4 4 0 0 1-8 0 4 4 0 0 1-8 0z" fill="#fff"/><path d="M12 7h8v7a4 4 0 0 1-8 0zM28 7h8v7a4 4 0 0 1-8 0z" fill="#14305c"/><circle cx="13" cy="29" r="5" fill="#ffc928"/><circle cx="21" cy="26" r="5.500" fill="#fff"/><circle cx="28.500" cy="29" r="4.500" fill="#ffc928"/><path d="M6 31h28v14H6z" fill="#fff"/><path d="M6 35.500h28M6 40.500h28" stroke="#14305c" stroke-width="1.500"/>',
    "levinsky-market": '<path d="M20 8v11M14.500 13.500h11M16 9.500l8 8M24 9.500l-8 8" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><circle cx="20" cy="13.500" r="2.200" fill="#14305c"/><path d="M4 33q7.500-17 15 0z" fill="#ffc928"/><path d="M21 33q7.500-17 15 0z" fill="#fff"/><path d="M3 33h17l-2 12H5zM20 33h17l-2 12H22z" fill="#14305c"/>',
    "metzitzim-beach": '<path d="M0 42q20-5 40 0v10H0z" fill="#ffc928"/><path d="M19 12v30" stroke="#fff" stroke-width="2"/><path d="M4 26a15 15 0 0 1 30 0z" fill="#fff"/><path d="M14 26q0-11 5-15 5 4 5 15z" fill="#ffc928"/><path d="M27 36h8l-1.500 7h-5z" fill="#14305c"/>',
    "gordon-beach": '<path d="M0 43q20-4 40 0v9H0z" fill="#ffc928"/><circle cx="26" cy="14" r="7.500" fill="#fff"/><path d="M19 12q8 0 9.500 9M24 7q0 7.500 9.300 8" fill="none" stroke="#14305c" stroke-width="1.400"/><path d="M5 27h30M5 32h30M5 37h30M11 27v10M17 27v10M23 27v10M29 27v10" stroke="#fff" stroke-width="1.200"/><path d="M5 24v20M35 24v20" stroke="#14305c" stroke-width="2.500"/>',
    "frishman-beach": '<path d="M0 42q20-5 40 0v10H0z" fill="#ffc928"/><path d="M14 7c6 9 6 27 3 37h-6C8 34 8 16 14 7z" fill="#fff"/><path d="M14 11v32" stroke="#c8372d" stroke-width="2"/><path d="M28 13c5 8 5 22 2.500 31h-5C23 35 23 21 28 13z" fill="#14305c"/><path d="M24.500 27h7" stroke="#ffc928" stroke-width="2.500"/>',
    "jerusalem-beach": '<path d="M9 30a11 11 0 0 1 22 0z" fill="#ffc928"/><path d="M20 9v6M7 15l4 4M33 15l-4 4M2.500 27h4M37.500 27h-4" stroke="#ffc928" stroke-width="2.500" stroke-linecap="round"/><path d="M4 34h32M9 39.500h22M14 45h12" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>',
    "tel-aviv-museum": '<path d="M4 43V23l13-11 19 7v24z" fill="#fff"/><path d="M21 30l15-11v13z" fill="#ffc928"/><path d="M4 23l17 7 15-11M17 12l4 18-4 13M21 30l15 13M4 43l17-13" fill="none" stroke="#14305c" stroke-width="1.500"/><path d="M0 43h40v9H0z" fill="#14305c"/>',
    "habima-theatre": '<path d="M6 23h28v20H6z" fill="#fff"/><path d="M4 23q16-13 32 0z" fill="#ffc928"/><path d="M11 26v17M16.500 26v17M23.500 26v17M29 26v17" stroke="#14305c" stroke-width="2.200"/><path d="M3 43h34v3H3zM0 46h40v6H0z" fill="#14305c"/>',
    "eretz-israel-museum": '<path d="M15 13Q6 13 7 24M25 13q9 0 8 11" fill="none" stroke="#fff" stroke-width="2.200"/><path d="M15 8h10v3h-2v4q9 5 9 14 0 9-8 15h-8q-8-6-8-15 0-9 9-14v-4h-2z" fill="#fff"/><path d="M8.300 26h23.400l.3 5.500H8z" fill="#ffc928"/><path d="M9.500 37l3.500-3 3.500 3 3.500-3 3.500 3 3.500-3 3.500 3" fill="none" stroke="#14305c" stroke-width="1.500"/>',
    "jaffa-clock-tower": '<path d="M20 4l7 7H13z" fill="#ffc928"/><path d="M15 11h10v8H15zM12 21h16v22H12z" fill="#fff"/><path d="M9.500 18.500h21v3h-21zM17.500 43v-4a2.500 2.500 0 0 1 5 0v4zM0 43h40v9H0zM18.500 13h3v4h-3z" fill="#14305c"/><circle cx="20" cy="29" r="5.500" fill="#14305c"/><path d="M20 25.500V29h3" fill="none" stroke="#ffc928" stroke-width="1.500"/>'
  };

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
  const PHOTO_TIMEOUTS = { main: 30000, backup: 40000 };
  const PHOTO_MAX_SIZE = 1280;     // מקטינים תמונות גדולות לפני השליחה
  const PHOTO_MIN_CONFIDENCE = 60; // מתחת לזה מעדיפים להגיד שלא זיהינו
  const SPEECH_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
  const SPEECH_MODELS = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"];
  const SPEECH_TIMEOUT = 20000;
  const PLAN_TIMEOUTS = { main: 30000, backup: 40000 }; // מסלול ארוך יותר לכתיבה
  const MAP_TIMEOUT = 20000;
  const PHOTO_ID = "photo"; // מסמן שהמקום הנבחר הגיע מתמונה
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
    photoUnreadable: "לא הצלחנו לפתוח את הקובץ. בחרו תמונה מסוג JPG או PNG.",
    photoUnclear: "הזיהוי לא הצליח הפעם. נסו שוב או בחרו תמונה אחרת.",
    photoUnknown: "אני מעדיף לא לנחש. נסו תמונה עם שלט, מבנה בולט או זווית רחבה יותר.",
    micUnsupported: "הדפדפן הזה לא תומך בשאלה בקול. נסו ב-Chrome או ב-Edge, או כתבו את השאלה.",
    micBlocked: "אין אישור להשתמש במיקרופון. לחצו על הסמל שליד כתובת האתר, אשרו את המיקרופון ונסו שוב.",
    micMissing: "לא מצאנו מיקרופון. בדקו שהוא מחובר ונסו שוב.",
    micSilent: "לא שמעתי שאלה. לחצו על המיקרופון ונסו שוב.",
    micFailed: "ההקשבה לא הצליחה. בדקו את החיבור לאינטרנט ונסו שוב, או כתבו את השאלה.",
    speechFailed: "התשובה כתובה למעלה, אבל לא הצלחנו להקריא אותה הפעם.",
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
    routeFrame: 0,
    mapRejected: false,
    markers: new Map(),   // placeId -> { marker, sign, number }
    listItems: new Map(), // placeId -> { item, button, details }
    history: [],
    busy: false,          // בקשה אחת ל-Gemini בכל פעם
    plan: null,           // [{ title, stops: [{ placeId, start, end, reason }] }]
    planDay: 0,
    planOpen: false,
    photo: null,          // { placeId, name, description, confidence, position }
    photoMarker: null,    // סמן למקום שזוהה בתמונה ואינו ברשימה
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
    stopVoice();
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

  // בול עם איור של המקום. העטיפה מחזיקה את הצל, כי הבול עצמו חתוך בקצוות
  function createStamp(place) {
    const wrap = createElement("span", "stamp-wrap " + place.category);
    const stamp = createElement("span", "stamp");
    stamp.innerHTML = '<svg viewBox="0 0 40 52" aria-hidden="true">' + STAMP_ART[place.id] + "</svg>";
    wrap.setAttribute("aria-hidden", "true");
    wrap.append(stamp);
    return wrap;
  }

  // חותמת דואר עם התאריך של היום. overStamp: העיגול ליד הבול, ורק הגלים עוברים עליו
  function createPostmark(overStamp) {
    const today = new Date();
    const date = today.getDate() + "." + (today.getMonth() + 1);
    const [center, waves] = overStamp ? [68, 0] : [24, 46];
    const mark = createElement("span", "postmark");
    mark.setAttribute("aria-hidden", "true");
    mark.innerHTML =
      '<svg viewBox="0 0 92 48" fill="none" stroke="currentColor" stroke-width="1.600">' +
      '<circle cx="' + center + '" cy="24" r="21.500"/><circle cx="' + center + '" cy="24" r="18" stroke-width=".8"/>' +
      '<path transform="translate(' + waves + ')" d="M1 14q5.500-4 11 0t11 0 11 0 11 0M1 21q5.500-4 11 0t11 0 11 0 10 0M1 28q5.500-4 11 0t11 0 11 0 10 0M1 35q5.500-4 11 0t11 0 11 0 11 0"/>' +
      '<g fill="currentColor" stroke="none" font-family="Arial, sans-serif" font-weight="700" text-anchor="middle">' +
      '<text x="' + center + '" y="22" font-size="8.500">תל אביב</text><text x="' + center + '" y="33" font-size="9.500">' + date + "</text></g></svg>";
    return mark;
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

      button.append(
        createStamp(place),
        createElement("span", "place-name", place.name),
        english,
        details,
        createPostmark()
      );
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
    if (state.photoMarker) state.photoMarker.marker.map = state.planOpen ? null : state.map;
    cancelAnimationFrame(state.routeFrame);
    if (state.routeLine) state.routeLine.setPath(routePoints());
    paintSelection();
  }

  function routePoints() {
    return (currentStops() || []).map((stop) => {
      const place = findPlace(stop.placeId);
      return { lat: place.lat, lng: place.lng };
    });
  }

  // מצייר את הקו בהדרגה, מעצירה לעצירה
  function drawRoute() {
    if (!state.routeLine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const points = routePoints();
    const legs = points.length - 1;
    const line = state.routeLine;
    let start = 0;
    const step = (now) => {
      start = start || now;
      const progress = Math.min((now - start) / (legs * 450), 1) * legs;
      const done = Math.floor(progress);
      const path = points.slice(0, done + 1);
      if (done < legs) {
        const [from, to] = [points[done], points[done + 1]];
        const part = progress - done;
        path.push({ lat: from.lat + (to.lat - from.lat) * part, lng: from.lng + (to.lng - from.lng) * part });
        state.routeFrame = requestAnimationFrame(step);
      }
      line.setPath(path);
    };
    cancelAnimationFrame(state.routeFrame);
    line.setPath(points.slice(0, 1));
    state.routeFrame = requestAnimationFrame(step);
  }

  function clearSelection() {
    state.selectedId = null;
    if (state.infoWindow) state.infoWindow.close();
  }

  function paintSelection() {
    if (state.photoMarker) {
      const selected = state.selectedId === PHOTO_ID;
      state.photoMarker.sign.classList.toggle("is-selected", selected);
      state.photoMarker.marker.zIndex = selected ? 1000 : null;
    }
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
    const marker = state.markers.get(place.id).marker;
    openInfo({ lat: place.lat, lng: place.lng }, marker, place.name, place.description, kidsText(place));
  }

  function openInfo(position, marker, name, description, extra) {
    // במסלול לא מתקרבים, כדי שהקו והעצירות האחרות יישארו על המסך
    if (!state.planOpen && state.map.getZoom() < 15) state.map.setZoom(15);
    state.map.panTo(position);

    const title = createElement("div", "info-title", name);
    title.dir = "rtl";
    const content = createElement("div", "info");
    content.dir = "rtl";
    content.append(createElement("p", "", description), createElement("p", "info-kids", extra));
    state.infoWindow.setOptions({ headerContent: title, content: content, ariaLabel: name });
    state.infoWindow.open({ map: state.map, anchor: marker, shouldFocus: false });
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
      cancelAnimationFrame(state.routeFrame);
      state.routeLine = null;
      state.markers.clear();
      state.photoMarker = null;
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
    if (state.selectedId === PHOTO_ID) showPhotoPlace();
    else if (state.selectedId) selectPlace(state.selectedId);
  }

  /* ---------- מזג אוויר, ים, שבת וחגים ---------- */

  const FORECAST_URL = "https://api.open-meteo.com/v1/forecast?latitude=32.08&longitude=34.77&timezone=Asia%2FJerusalem&forecast_days=16" +
    "&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunset";
  const SEA_URL = "https://marine-api.open-meteo.com/v1/marine?latitude=32.08&longitude=34.74&timezone=Asia%2FJerusalem&forecast_days=8" +
    "&current=sea_surface_temperature&daily=wave_height_max";
  const HOLIDAYS_URL = "https://www.hebcal.com/hebcal?v=1&cfg=json&maj=on&min=off&mod=off&nx=off&c=on&M=on&i=on&lg=he&geo=geonameid&geonameid=293397";
  const WEEKDAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
  const calendar = { weather: {}, waves: {}, holy: {}, now: null, seaTemperature: null };

  // תאריך ושעה לפי שעון ישראל, גם אם המכשיר במדינה אחרת
  function israelNow() {
    const text = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Jerusalem" });
    return { date: text.slice(0, 10), time: text.slice(11, 16) };
  }

  function addDays(date, count) {
    const day = new Date(date + "T12:00:00Z");
    day.setUTCDate(day.getUTCDate() + count);
    return day.toISOString().slice(0, 10);
  }

  function weekday(date) {
    return new Date(date + "T12:00:00Z").getUTCDay();
  }

  function dateText(date) {
    const day = weekday(date);
    return (day === 6 ? "שבת" : "יום " + WEEKDAYS[day]) + ", " + Number(date.slice(8)) + "." + Number(date.slice(5, 7));
  }

  function skyText(code) {
    if (code === 0) return "בהיר";
    if (code <= 2) return "מעונן חלקית";
    if (code === 3) return "מעונן";
    if (code <= 48) return "ערפל";
    if (code <= 57) return "טפטוף";
    if (code <= 67) return "גשם";
    if (code <= 77) return "שלג";
    if (code <= 82) return "ממטרים";
    if (code <= 86) return "שלג";
    return "סופת רעמים";
  }

  async function getJson(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(url.split("?")[0] + " " + response.status);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadForecast() {
    const { current, daily } = await getJson(FORECAST_URL);
    calendar.now = { temperature: Math.round(current.temperature_2m), sky: skyText(current.weather_code) };
    daily.time.forEach((date, i) => {
      if (daily.temperature_2m_max[i] === null) return;
      calendar.weather[date] = {
        sky: skyText(daily.weather_code[i]),
        max: Math.round(daily.temperature_2m_max[i]),
        min: Math.round(daily.temperature_2m_min[i]),
        rain: daily.precipitation_probability_max[i],
        sunset: daily.sunset[i].slice(11, 16)
      };
    });
  }

  async function loadSea() {
    const { current, daily } = await getJson(SEA_URL);
    calendar.seaTemperature = Math.round(current.sea_surface_temperature);
    daily.time.forEach((date, i) => {
      if (daily.wave_height_max[i] !== null) calendar.waves[date] = daily.wave_height_max[i].toFixed(1);
    });
  }

  async function loadHolidays(start, end) {
    const { items } = await getJson(HOLIDAYS_URL + "&start=" + start + "&end=" + end);
    for (const item of items) {
      const date = item.date.slice(0, 10);
      const day = calendar.holy[date] = calendar.holy[date] || {};
      if (item.category === "candles") day.starts = item.date.slice(11, 16);
      if (item.category === "havdalah") day.ends = item.date.slice(11, 16);
      if (item.category === "holiday" && item.yomtov) day.name = item.hebrew;
    }
  }

  // כל שירות עומד בפני עצמו: אם אחד לא עונה, השאר ממשיכים
  async function settle(...jobs) {
    for (const result of await Promise.allSettled(jobs)) {
      if (result.status === "rejected") console.warn(result.reason);
    }
  }

  // שבת וערב שבת ידועים גם בלי השירות. השעות מגיעות ממנו
  function holyDay(date) {
    const day = calendar.holy[date] || {};
    const name = day.name || (weekday(date) === 6 ? "שבת" : "");
    return { name, eve: !name && (Boolean(day.starts) || weekday(date) === 5), starts: day.starts || "", ends: day.ends || "" };
  }

  function weatherText(date) {
    const day = calendar.weather[date];
    if (!day) return "";
    const parts = [day.sky, day.min + "° עד " + day.max + "°"];
    if (day.rain !== null) parts.push("סיכוי לגשם " + day.rain + "%");
    if (calendar.waves[date]) parts.push("גלים עד " + calendar.waves[date] + " מ׳");
    parts.push("שקיעה " + day.sunset);
    return parts.join(" · ");
  }

  function holyText(date) {
    const { name, eve, starts, ends } = holyDay(date);
    if (name) return name + (ends ? (name === "שבת" ? ", יוצאת ב-" : ", יוצא ב-") + ends : "");
    if (eve) return (weekday(date) === 5 ? "ערב שבת" : "ערב חג") + (starts ? ", כניסה ב-" + starts : "");
    return "";
  }

  function holyWarning(date) {
    const { name, eve } = holyDay(date);
    if (/כיפור|כפור/.test(name)) return name + ": כמעט הכול סגור, ואין תחבורה ציבורית.";
    if (name) return holyText(date) + ". שוק הכרמל ושוק לוינסקי סגורים, וגם מקומות אחרים עשויים להיות סגורים.";
    if (eve) return holyText(date) + ". מקומות רבים נסגרים מוקדם.";
    return "";
  }

  function describeDay(date) {
    return dateText(date) + " (" + date + "): " + (weatherText(date) || "אין עדיין תחזית לתאריך הזה") +
      (holyText(date) ? ". " + holyText(date) : "");
  }

  // האם המקום סגור בגלל שבת או חג, לפי שעת הסיום של הביקור
  function isClosed(place, date, time) {
    if (!place.closedOnShabbat) return false;
    const { name, eve, starts } = holyDay(date);
    return Boolean(name) || (eve && time > (starts || "15:00"));
  }

  function showToday() {
    const { date } = israelNow();
    const weather = calendar.weather[date];
    const parts = [];
    if (calendar.now) parts.push("עכשיו " + calendar.now.temperature + "°, " + calendar.now.sky);
    if (calendar.seaTemperature !== null) parts.push("הים " + calendar.seaTemperature + "°");
    if (calendar.waves[date]) parts.push("גלים עד " + calendar.waves[date] + " מ׳");
    if (weather) parts.push("שקיעה " + weather.sunset);
    $("todayWeather").textContent = parts.join(" · ");
    $("todayHoly").textContent = holyText(date);
    $("today").hidden = !parts.length && !holyText(date);
  }

  let calendarReady = null;
  function loadCalendar() {
    const { date, time } = israelNow();
    $("planDate").min = date;
    $("planDate").max = addDays(date, 365);
    $("planDate").value = time < "15:00" ? date : addDays(date, 1);
    calendarReady = settle(loadForecast(), loadSea(), loadHolidays(date, addDays(date, 15))).then(showToday);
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
      closedOnShabbatAndHolidays: Boolean(place.closedOnShabbat),
      lat: place.lat,
      lng: place.lng
    })));
  }

  function buildInstructions() {
    const now = israelNow();
    const planLines = state.plan
      ? ["המסלול שכבר נבנה למשתמש. אפשר להתייחס אליו, אבל כדי לשנות אותו המשתמש צריך ללחוץ על \"תכנון טיול\":", JSON.stringify(state.plan)]
      : [];
    const photoLines = state.photo
      ? ["המשתמש העלה תמונה, והמקום שזוהה בה הוא: " + state.photo.name + ". " + state.photo.description]
      : [];
    return [
      "אתה מדריך טיולים ידידותי בתל אביב.",
      "בכל תשובה בחר מקום אחד בלבד מהרשימה שלמטה, המתאים ביותר לשאלה ולמה שנאמר קודם בשיחה.",
      "אל תמליץ על מקום שאינו ברשימה. אם אין התאמה מלאה, בחר את המקום הקרוב ביותר לבקשה ואמור זאת.",
      "אל תמציא מחירים, אירועים או שעות פתיחה. על מזג אוויר, ים, שבת וחגים ענה רק לפי הנתונים האלה:",
      "עכשיו: " + dateText(now.date) + ", " + now.time + (calendar.now ? ", " + calendar.now.temperature + "°, " + calendar.now.sky : ""),
      ...[0, 1, 2, 3, 4, 5, 6].map((count) => describeDay(addDays(now.date, count))),
      "אם יורד גשם או הים גבוה, אל תשלח לחוף. אל תשלח למקום שסגור בשבת בזמן שבת או חג.",
      "החזר רק JSON, בלי טקסט לפניו או אחריו, במבנה:",
      '{"placeId": "מזהה מהרשימה", "answer": "תשובה בעברית, עד שלושה משפטים קצרים, בלי עיצוב"}',
      "רשימת המקומות:",
      describePlaces(),
      ...planLines,
      ...photoLines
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

  function submitQuestion(event) {
    event.preventDefault();
    if (state.busy) return;
    stopVoice();

    const question = $("question").value.trim();
    if (!question) {
      showError($("chatError"), TEXT.emptyQuestion);
      $("question").focus();
      return;
    }
    ask(question, false);
  }

  async function ask(question, aloud) {
    const input = $("question");
    const previous = { question: $("answerQuestion").textContent, text: $("answerText").textContent };
    showError($("chatError"), "");
    setBusy(true);
    if (aloud) setVoice("thinking");
    showAnswer(question, "המדריך חושב…", true);

    let reply = null;
    try {
      reply = await askGemini(question);
      showAnswer(question, reply.answer, false);
      if (input.value.trim() === question) input.value = "";
      selectPlace(reply.placeId);
      $("answer").scrollIntoView({ block: "nearest" });
    } catch (error) {
      showAnswer(previous.question, previous.text, false);
      reportGeminiError(error, $("chatError"));
    } finally {
      setBusy(false);
      if (aloud) setVoice("idle");
    }
    if (aloud && reply) speak(reply.answer);
  }

  function setBusy(busy) {
    if (busy) stopVoice();
    state.busy = busy;
    for (const id of ["askButton", "micButton", "planSubmit", "planToggle", "photoButton"]) $(id).disabled = busy;
  }

  /* ---------- שאלה ותשובה בקול ---------- */

  const VOICE_STATES = {
    idle: { status: "", button: "שאלה בקול" },
    listening: { status: "מקשיב… דברו עכשיו", button: "סיום ושליחת השאלה" },
    thinking: { status: "חושב…", button: "המדריך חושב" },
    preparing: { status: "מכין את הקול…", button: "ביטול ההקראה" },
    speaking: { status: "מדבר… לחצו שוב כדי להפסיק", button: "הפסקת הדיבור" }
  };
  // נגן אחד קבוע: בטלפון מותר להשמיע רק בנגן שהופעל בזמן לחיצה
  const player = new Audio();
  const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
  const voice = { state: "idle", recognition: null, run: 0, request: null };

  function setVoice(name) {
    voice.state = name;
    $("micButton").dataset.voice = name;
    $("micButton").setAttribute("aria-label", VOICE_STATES[name].button);
    $("voiceStatus").dataset.voice = name;
    $("voiceStatus").textContent = VOICE_STATES[name].status;
    $("voiceStatus").hidden = name === "idle";
  }

  // עוצר הקשבה, הכנה של קול או דיבור
  function stopVoice() {
    voice.run++;
    if (voice.recognition) voice.recognition.abort();
    if (voice.request) voice.request.abort();
    voice.recognition = null;
    voice.request = null;
    player.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
    setVoice("idle");
  }

  function pressMic() {
    if (state.busy) return;
    if (voice.state === "listening") voice.recognition.stop(); // שולח את מה שנאמר עד עכשיו
    else if (voice.state === "idle") listen();
    else stopVoice();
  }

  function listen() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    showError($("chatError"), "");
    if (!Recognition) {
      showError($("chatError"), TEXT.micUnsupported);
      return;
    }
    player.src = SILENCE;
    player.play().catch(() => {});

    const run = ++voice.run;
    const recognition = new Recognition();
    let heard = "";
    let problem = "";
    recognition.lang = "he-IL";
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      if (run !== voice.run) return;
      heard = [...event.results].map((result) => result[0].transcript).join(" ").replace(/\s+/g, " ").trim();
      $("question").value = heard;
    };
    recognition.onerror = (event) => {
      problem = {
        "not-allowed": "micBlocked",
        "service-not-allowed": "micBlocked",
        "audio-capture": "micMissing",
        "no-speech": "micSilent"
      }[event.error] || "micFailed";
    };
    recognition.onend = () => {
      if (run !== voice.run) return;
      voice.recognition = null;
      setVoice("idle");
      if (heard) ask(heard, true);
      else showError($("chatError"), TEXT[problem || "micSilent"]);
    };
    voice.recognition = recognition;
    $("question").value = "";
    setVoice("listening");
    try {
      recognition.start();
    } catch (error) {
      stopVoice();
      showError($("chatError"), TEXT.micFailed);
    }
  }

  function hebrewVoice() {
    return window.speechSynthesis && speechSynthesis.getVoices().find((item) => /^(he|iw)\b/i.test(item.lang));
  }

  // מקריא בקול של המכשיר אם יש בו עברית, ואם לא, בקול של Gemini
  async function speak(text) {
    const run = ++voice.run;
    const finish = (failed) => {
      if (run !== voice.run) return;
      setVoice("idle");
      if (failed) showError($("chatError"), TEXT.speechFailed);
    };

    const localVoice = hebrewVoice();
    if (localVoice) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = localVoice;
      utterance.lang = "he-IL";
      utterance.onend = () => finish(false);
      utterance.onerror = () => finish(true);
      setVoice("speaking");
      speechSynthesis.speak(utterance);
      return;
    }

    setVoice("preparing");
    try {
      const audio = await requestSpeech(text, run);
      if (run !== voice.run) return;
      player.onended = () => finish(false);
      player.onerror = () => finish(true);
      player.src = audio;
      setVoice("speaking");
      await player.play();
    } catch (error) {
      if (run === voice.run) console.error(error);
      finish(true);
    }
  }

  async function requestSpeech(text, run) {
    for (const model of SPEECH_MODELS) {
      if (run !== voice.run) break;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), SPEECH_TIMEOUT);
      voice.request = controller;
      try {
        const response = await fetch(SPEECH_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": state.keys.gemini },
          body: JSON.stringify({
            model: model,
            store: false, // לא לשמור את הטקסט אצל Google
            input: [{ type: "user_input", content: [{ type: "text", text: text }] }],
            response_format: { type: "audio" },
            generation_config: { speech_config: [{ voice: "Kore" }] }
          }),
          signal: controller.signal
        });
        if (!response.ok) throw new Error("speech " + response.status);
        const { steps } = await response.json();
        const audio = steps.flatMap((step) => step.content || []).filter((part) => part.type === "audio" && part.data).pop();
        if (audio) return "data:audio/wav;base64," + audio.data;
      } catch (error) {
        if (run === voice.run) console.warn(model, error);
      } finally {
        clearTimeout(timer);
      }
    }
    throw new Error("no speech");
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

  /* ---------- זיהוי מתמונה ---------- */

  // מקטין את התמונה והופך אותה ל-JPEG. כך גם פרטים נסתרים, כמו מיקום הצילום, לא נשלחים
  async function preparePhoto(file) {
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const scale = Math.min(1, PHOTO_MAX_SIZE / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/jpeg", 0.85);
    } catch (error) {
      throw chatError("photoUnreadable");
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function buildPhotoInstructions() {
    return [
      "אתה מזהה מקומות בתל אביב-יפו לפי תמונה.",
      "קבע recognized: true רק אם יש בתמונה פרטים שמזהים מקום מסוים, כמו שלט, מבנה מוכר או נוף ייחודי.",
      "אל תנחש. אם זה חוף, רחוב או בניין שיכול להיות בכמה מקומות, אם המקום אינו בתל אביב-יפו, או אם אין בתמונה מקום, קבע recognized: false.",
      "אל תזהה אנשים ואל תתאר אותם.",
      "confidence הוא מספר שלם מ-0 עד 100: כמה אתה בטוח בזיהוי. היה זהיר ואל תגזים.",
      "אם המקום נמצא ברשימה שלמטה, החזר את ה-placeId שלו. אחרת החזר placeId ריק, ואת הקואורדינטות של המקום ב-lat וב-lng. אם אינך יודע אותן, החזר null.",
      "description: בדיוק שני משפטים קצרים בעברית על המקום, רק עובדות שאתה בטוח בהן.",
      "אם לא זיהית, כתוב ב-reason משפט קצר בעברית שמסביר למה.",
      "החזר רק JSON, בלי טקסט לפניו או אחריו, במבנה:",
      '{"recognized": true, "placeId": "", "name": "שם המקום בעברית", "lat": 32.08, "lng": 34.77, "confidence": 85, "description": "שני משפטים", "reason": ""}',
      "רשימת המקומות:",
      describePlaces()
    ].join("\n");
  }

  function parsePhoto(text) {
    for (const value of extractObjects(text)) {
      if (typeof value.recognized !== "boolean") continue;
      const confidence = typeof value.confidence === "number" ? Math.round(value.confidence) : 0;
      if (!value.recognized || confidence < PHOTO_MIN_CONFIDENCE) {
        return { recognized: false, reason: value.recognized ? "" : cleanText(value.reason) };
      }
      const place = findPlace(cleanText(value.placeId));
      const name = place ? place.name : cleanText(value.name);
      const description = cleanText(value.description);
      if (!name || !description) continue;

      const { lat, lng } = place || value;
      const inCity = typeof lat === "number" && typeof lng === "number" &&
        lat >= CITY_BOUNDS.south && lat <= CITY_BOUNDS.north &&
        lng >= CITY_BOUNDS.west && lng <= CITY_BOUNDS.east;
      return {
        recognized: true,
        placeId: place ? place.id : "",
        name,
        description,
        confidence: Math.min(confidence, 100),
        position: inCity ? { lat, lng } : null
      };
    }
    return null;
  }

  function forgetPhotoPlace() {
    if (state.selectedId === PHOTO_ID) clearSelection();
    if (state.photoMarker) state.photoMarker.marker.map = null;
    state.photoMarker = null;
    state.photo = null;
  }

  function removePhoto() {
    forgetPhotoPlace();
    $("photoCard").hidden = true;
    $("photoPreview").removeAttribute("src");
    showError($("photoError"), "");
    $("photoButton").focus();
  }

  function showPhotoCard(title, text, confidence) {
    $("photoTitle").textContent = title;
    $("photoText").textContent = text;
    $("photoConfidence").textContent = confidence || "";
    $("photoConfidence").hidden = !confidence;
    $("photoCard").hidden = false;
    $("photoCard").scrollIntoView({ block: "nearest" });
  }

  // מקום שאינו ברשימה מקבל סמן משלו
  function showPhotoPlace() {
    const { name, description, position } = state.photo;
    if (state.planOpen) closePlan();
    state.selectedId = PHOTO_ID;
    if (state.map && !state.photoMarker) {
      const sign = createElement("div", "sign photo");
      sign.dir = "rtl";
      sign.append(createElement("span", "sign-label", name));
      const marker = new google.maps.marker.AdvancedMarkerElement({
        map: state.map,
        position: position,
        title: name,
        gmpClickable: true
      });
      marker.append(sign);
      marker.addEventListener("gmp-click", showPhotoPlace);
      state.photoMarker = { marker, sign };
    }
    paintSelection();
    if (state.map) openInfo(position, state.photoMarker.marker, name, description, "המיקום משוער");
  }

  async function identifyPhoto() {
    const file = $("photoInput").files[0];
    $("photoInput").value = ""; // כדי שאפשר יהיה לבחור שוב את אותה תמונה
    if (!file || state.busy) return;

    forgetPhotoPlace();
    clearSelection(); // שהמקום הקודם לא ייראה כמו התשובה
    paintSelection();
    $("photoCard").hidden = true;
    showError($("photoError"), "");
    setBusy(true);
    try {
      const photo = await preparePhoto(file);
      $("photoPreview").src = photo;
      showPhotoCard("מזהים את המקום…", "התמונה נשלחת ל-Gemini לזיהוי.");

      const contents = [{
        role: "user",
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: photo.split(",")[1] } },
          { text: "איפה זה בתל אביב?" }
        ]
      }];
      const result = parsePhoto(await callGemini(buildPhotoInstructions(), contents, PHOTO_TIMEOUTS));
      if (!result) throw chatError("photoUnclear");

      if (!result.recognized) {
        showPhotoCard("לא זיהיתי את המקום", [result.reason, TEXT.photoUnknown].filter(Boolean).join(" "));
        return;
      }
      state.photo = result;
      let confidence = "בטוח ב-" + result.confidence + "%";
      if (!result.placeId) confidence += result.position ? ". המיקום על המפה משוער." : ". אין לי מיקום מדויק למפה.";
      showPhotoCard(result.name, result.description, confidence);
      if (result.placeId) selectPlace(result.placeId);
      else if (result.position) showPhotoPlace();
    } catch (error) {
      if (error.type !== "photoUnreadable") showPhotoCard("הזיהוי לא הושלם", "אפשר לבחור את התמונה שוב.");
      reportGeminiError(error, $("photoError"));
    } finally {
      setBusy(false);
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

  function buildPlanInstructions(days, dates) {
    return [
      "אתה מתכנן טיולים בתל אביב. בנה לוח זמנים לפי שעות, רק מהמקומות שברשימה שלמטה.",
      "מספר הימים: בדיוק " + days + ". בכל יום 3 או 4 עצירות.",
      "כל מקום מופיע פעם אחת לכל היותר בכל הטיול.",
      "סדר את העצירות לפי השעה ולפי קרבה על המפה, כדי שלא יצטרכו ללכת הלוך ושוב. השאר זמן מעבר בין עצירות.",
      "התאם את הבחירה לתקציב, למי שמגיע ולמה שחשוב לו. מקומות אוכל מתאימים לשעות של ארוחה.",
      "אל תמציא מחירים, אירועים או שעות פתיחה. אלה הנתונים על כל יום:",
      ...dates.map((date, index) => "יום " + (index + 1) + ": " + describeDay(date)),
      "ביום גשום העדף מוזיאונים ומקומות מקורים, ואל תשבץ חוף. כשיש גלים גבוהים אל תציע רחצה. ביום נעים כדאי לסיים בחוף סביב השקיעה.",
      "מקום עם closedOnShabbatAndHolidays לא ישובץ בשבת או בחג, ובערב שבת או חג רק עד הצהריים.",
      "אם מזג האוויר או השבת השפיעו על הבחירה, ציין זאת ב-reason.",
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
  function parsePlan(text, dates) {
    for (const value of extractObjects(text)) {
      if (!Array.isArray(value.days) || value.days.length !== dates.length) continue;
      const used = new Set();
      const days = value.days.map((day, index) => {
        const stops = [];
        for (const stop of (day && Array.isArray(day.stops) ? day.stops : [])) {
          if (!stop) continue;
          const placeId = cleanText(stop.placeId);
          const start = cleanTime(stop.start);
          const end = cleanTime(stop.end);
          const reason = cleanText(stop.reason);
          if (!findPlace(placeId) || used.has(placeId) || !start || !reason) continue;
          if (isClosed(findPlace(placeId), dates[index], end > start ? end : start)) continue;
          used.add(placeId);
          stops.push({ placeId, start, end: end > start ? end : "", reason });
        }
        stops.sort((a, b) => a.start.localeCompare(b.start));
        return {
          title: cleanText(day && day.title),
          info: dateText(dates[index]) + " · " + (weatherText(dates[index]) || "אין עדיין תחזית לתאריך הזה"),
          warning: holyWarning(dates[index]),
          stops
        };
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
    const dates = Array.from({ length: days }, (unused, index) => addDays($("planDate").value, index));
    const request = [
      "ימים: " + days,
      "מתאריך: " + dates[0],
      "תקציב: " + form.elements.budget.value,
      "מי מגיע: " + ($("planWho").value.trim() || "לא צוין"),
      "מה חשוב: " + ($("planWishes").value.trim() || "לא צוין")
    ].join("\n");

    showError($("planError"), "");
    setBusy(true);
    $("planSubmit").textContent = "בונים לכם מסלול…";
    try {
      await calendarReady;
      if (dates[days - 1] > addDays(israelNow().date, 15)) await settle(loadHolidays(dates[0], dates[days - 1]));
      const contents = [{ role: "user", parts: [{ text: request }] }];
      const plan = parsePlan(await callGemini(buildPlanInstructions(days, dates), contents, PLAN_TIMEOUTS), dates);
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
    "*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}",
    "body{max-width:680px;margin:0 auto;padding:24px 16px;color:#1d2a3f;background:#eef4f8;font:16px/1.5 'Segoe UI','Arial Hebrew',Arial,sans-serif}",
    "h1,h2{color:#14305c;font-family:'Suez One','Segoe UI',Arial,serif;font-weight:400;line-height:1.25;margin:0}h1{padding:14px 8px 8px;font-size:30px}h2{font-size:23px}h3{margin:0;color:#14305c;font-size:17px}p{margin:2px 0}",
    ".cover{padding:8px;background:#fff;border-radius:6px}.cover svg{display:block;width:100%;height:auto}",
    ".postcard{margin:22px 0;padding:18px 18px 6px;border:8px solid transparent;border-radius:6px;background:linear-gradient(#fff 0 0) padding-box,repeating-linear-gradient(-45deg,#c8372d 0 9px,#fff 9px 18px,#2563c9 18px 27px,#fff 27px 36px) border-box}",
    ".top{display:flex;justify-content:space-between;gap:12px;min-height:72px}.corner{position:relative;flex:none;padding-right:54px}.corner .postmark{position:absolute;top:8px;right:0}",
    ".food{--tone:#c8372d}.beach{--tone:#0b7f85}.culture{--tone:#2563c9}",
    ".stamp-wrap,.stamp,.stamp svg,.postmark,.postmark svg{display:block}.stamp-wrap{width:48px}.stamp{width:48px;height:60px;padding:4px;background:#fff;outline:1.5px dashed #8593a8}.stamp svg{width:40px;height:52px;background:var(--tone)}.postmark{width:92px;height:48px;color:#14305c;transform:rotate(-9deg)}",
    "ol{margin:0;padding:0;list-style:none}li{display:grid;grid-template-columns:48px 1fr;gap:14px;padding:14px 0;border-top:1px solid #d5dde8;break-inside:avoid}",
    ".time,.note,.credit{color:#56647a}.note,.credit{text-align:center}.credit a{unicode-bidi:isolate}.warning{margin:8px 0;padding:6px 10px;background:#fff1c2;font-weight:600}a{color:#2563c9}",
    "@media print{body{padding:0;background:#fff}}"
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
    const font = file.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Suez+One&display=swap";
    file.head.append(font, style);
    const cover = createElement("header", "cover");
    cover.innerHTML = '<svg viewBox="0 0 480 150" aria-hidden="true">' + $("tlvArt").innerHTML + "</svg>";
    cover.append(createElement("h1", "", "המסלול שלנו בתל אביב"));
    file.body.append(cover);

    state.plan.forEach(({ title, info, warning, stops }, dayIndex) => {
      const list = document.createElement("ol");
      stops.forEach((stop, index) => {
        const place = findPlace(stop.placeId);
        const time = createElement("p", "time");
        const range = createElement("bdi", "", formatTime(stop));
        range.dir = "ltr";
        time.append(range);
        const link = createElement("a", "", "פתיחה ב-Google Maps");
        link.href = "https://www.google.com/maps/search/?api=1&query=" + place.lat + "," + place.lng;
        const text = document.createElement("div");
        text.append(
          time,
          createElement("h3", "", (index + 1) + ". " + place.name),
          createElement("p", "", stop.reason),
          createElement("p", "", kidsText(place)),
          link
        );
        const item = document.createElement("li");
        item.append(createStamp(place), text);
        list.append(item);
      });
      const top = createElement("div", "top");
      const corner = createElement("div", "corner");
      corner.append(createStamp(findPlace(stops[0].placeId)), createPostmark(true));
      top.append(createElement("h2", "", "יום " + (dayIndex + 1) + (title ? ": " + title : "")), corner);
      const card = createElement("section", "postcard");
      card.append(top, createElement("p", "time", info));
      if (warning) card.append(createElement("p", "warning", warning));
      card.append(list);
      file.body.append(card);
    });
    file.body.append(
      createElement("p", "note", "כדאי לבדוק שעות פתיחה ותחזית מעודכנת לפני שיוצאים."),
      $("today").querySelector(".credit").cloneNode(true)
    );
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
    const { title, info, warning, stops } = state.plan[day];
    $("planDayInfo").textContent = info;
    showError($("planDayWarning"), warning);
    $("planDayTitle").textContent = title || "יום " + (day + 1) + " בתל אביב";
    $("planStamp").replaceChildren(createStamp(findPlace(stops[0].placeId)), createPostmark(true));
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
    drawRoute();
  }

  /* ---------- הפעלה ---------- */

  buildList();
  paintSelection();
  loadCalendar();

  $("filters").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) setFilter(button.dataset.filter);
  });
  $("askForm").addEventListener("submit", submitQuestion);
  $("micButton").addEventListener("click", pressMic);
  window.addEventListener("pagehide", stopVoice);
  if (window.speechSynthesis) speechSynthesis.getVoices(); // הרשימה נטענת ברקע
  $("photoButton").addEventListener("click", () => $("photoInput").click());
  $("photoInput").addEventListener("change", identifyPhoto);
  $("photoRemove").addEventListener("click", removePhoto);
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
