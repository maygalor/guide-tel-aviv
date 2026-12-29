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
  const TEL_AVIV = { lat: 32.0802, lng: 34.7760 };
  const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/";
  // המודל הראשי מתבקש לחשוב בקצרה. אם הוא לא עונה בזמן, עוברים לגיבוי
  const MAIN_MODEL = { name: "gemini-3.8-flash", timeout: 15000, thinking: { thinkingLevel: "LOW" } };
  const BACKUP_MODEL = { name: "gemini-3.5-flash-lite", timeout: 30000 };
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
    emptyQuestion: "כתבו קודם שאלה למדריך."
  };

  const $ = (id) => document.getElementById(id);

  const state = {
    keys: readKeys(),
    filter: "all",
    selectedId: null,
    map: null,
    infoWindow: null,
    mapRejected: false,
    markers: new Map(),   // placeId -> { marker, sign }
    listItems: new Map(), // placeId -> { item, button, details }
    history: [],
    asking: false,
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

  function isVisible(place) {
    return state.filter === "all" || place.category === state.filter;
  }

  function setFilter(filter) {
    state.filter = filter;
    for (const button of $("filters").children) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    }
    for (const place of PLACES) {
      const visible = isVisible(place);
      state.listItems.get(place.id).item.hidden = !visible;
      const entry = state.markers.get(place.id);
      if (entry) entry.marker.map = visible ? state.map : null;
      if (!visible && place.id === state.selectedId) {
        state.selectedId = null;
        if (state.infoWindow) state.infoWindow.close();
      }
    }
    paintSelection();
  }

  function paintSelection() {
    for (const place of PLACES) {
      const selected = place.id === state.selectedId;
      const { button, details } = state.listItems.get(place.id);
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      details.hidden = !selected || Boolean(state.map);

      const entry = state.markers.get(place.id);
      if (entry) {
        entry.sign.classList.toggle("is-selected", selected);
        entry.marker.zIndex = selected ? 1000 : null;
      }
    }
  }

  function selectPlace(placeId) {
    const place = PLACES.find((candidate) => candidate.id === placeId);
    if (!place) return;
    if (!isVisible(place)) setFilter("all");
    state.selectedId = placeId;
    paintSelection();
    showOnMap(place);
  }

  function showOnMap(place) {
    if (!state.map) return; // אם המפה עוד נטענת, המקום ייפתח כשתהיה מוכנה
    if (state.map.getZoom() < 15) state.map.setZoom(15);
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
    const [{ Map: GoogleMap, InfoWindow }, { AdvancedMarkerElement }] = await Promise.all([
      google.maps.importLibrary("maps"),
      google.maps.importLibrary("marker")
    ]);
    if (state.mapRejected) return;

    const map = new GoogleMap($("map"), {
      center: TEL_AVIV,
      zoom: $("map").clientHeight >= 720 ? 14 : 13, // כל 12 המקומות נכנסים למסך
      mapId: "DEMO_MAP_ID",
      clickableIcons: false,
      gestureHandling: "greedy",
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false
    });
    state.map = map;
    state.infoWindow = new InfoWindow({ maxWidth: 280 });

    for (const place of PLACES) {
      const position = { lat: place.lat, lng: place.lng };
      const sign = createElement("div", "sign " + place.category, place.short);
      sign.dir = "rtl";
      const marker = new AdvancedMarkerElement({
        map: isVisible(place) ? map : null,
        position: position,
        title: place.name,
        gmpClickable: true
      });
      marker.append(sign);
      marker.addEventListener("gmp-click", () => {
        selectPlace(place.id);
        state.listItems.get(place.id).button.scrollIntoView({ block: "nearest" });
      });
      state.markers.set(place.id, { marker, sign });
    }

    $("mapMessage").hidden = true;
    paintSelection();
    if (state.selectedId) selectPlace(state.selectedId);
  }

  /* ---------- הצ'אט עם Gemini ---------- */

  function chatError(type) {
    const error = new Error(type);
    error.type = type;
    return error;
  }

  function buildInstructions() {
    const places = PLACES.map((place) => ({
      placeId: place.id,
      name: place.name,
      english: place.english,
      category: CATEGORY_NAMES[place.category],
      description: place.description,
      goodForKids: place.kids,
      lat: place.lat,
      lng: place.lng
    }));
    return [
      "אתה מדריך טיולים ידידותי בתל אביב.",
      "בכל תשובה בחר מקום אחד בלבד מהרשימה שלמטה, המתאים ביותר לשאלה ולמה שנאמר קודם בשיחה.",
      "אל תמליץ על מקום שאינו ברשימה. אם אין התאמה מלאה, בחר את המקום הקרוב ביותר לבקשה ואמור זאת.",
      "אין לך מידע חי. אל תמציא מזג אוויר, מחירים, אירועים או שעות פתיחה.",
      "החזר רק JSON, בלי טקסט לפניו או אחריו, במבנה:",
      '{"placeId": "מזהה מהרשימה", "answer": "תשובה בעברית, עד שלושה משפטים קצרים, בלי עיצוב"}',
      "רשימת המקומות:",
      JSON.stringify(places)
    ].join("\n");
  }

  async function requestGemini(model, contents) {
    const generationConfig = { responseMimeType: "application/json" };
    if (model.thinking) generationConfig.thinkingConfig = model.thinking;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), model.timeout);
    try {
      const response = await fetch(GEMINI_URL + model.name + ":generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": state.keys.gemini },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: buildInstructions() }] },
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

  async function askGemini(question) {
    const contents = state.history.concat({ role: "user", parts: [{ text: question }] });
    const isBusy = (response) => response.status === 429 || response.status === 503;

    let response = await requestGemini(MAIN_MODEL, contents).catch((error) => {
      if (error.type !== "timeout") throw error;
      return null;
    });
    if (!response || isBusy(response)) response = await requestGemini(BACKUP_MODEL, contents);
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

    const reply = parseReply(response.body);
    if (!reply) throw chatError("unclear");

    state.history.push(
      { role: "user", parts: [{ text: question }] },
      { role: "model", parts: [{ text: JSON.stringify(reply) }] }
    );
    state.history = state.history.slice(-MAX_HISTORY);
    return reply;
  }

  function parseReply(body) {
    let text;
    try {
      const candidate = (JSON.parse(body).candidates || [])[0];
      text = candidate.content.parts
        .filter((part) => part.text && !part.thought)
        .map((part) => part.text)
        .join("");
    } catch (error) {
      return null;
    }

    for (const value of extractObjects(text)) {
      const placeId = typeof value.placeId === "string" ? value.placeId.trim() : "";
      const answer = typeof value.answer === "string" ? value.answer.trim() : "";
      if (answer && PLACES.some((place) => place.id === placeId)) return { placeId, answer };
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
  }

  async function submitQuestion(event) {
    event.preventDefault();
    if (state.asking) return;

    const input = $("question");
    const question = input.value.trim();
    showError($("chatError"), "");
    if (!question) {
      showError($("chatError"), TEXT.emptyQuestion);
      input.focus();
      return;
    }

    const previous = { question: $("answerQuestion").textContent, text: $("answerText").textContent };
    state.asking = true;
    $("askButton").disabled = true;
    showAnswer(question, "המדריך חושב…", true);

    try {
      const reply = await askGemini(question);
      showAnswer(question, reply.answer, false);
      if (input.value.trim() === question) input.value = "";
      selectPlace(reply.placeId);
      $("answer").scrollIntoView({ block: "nearest" });
    } catch (error) {
      showAnswer(previous.question, previous.text, false);
      if (error.type === "rejected") {
        showError($("chatError"), TEXT.geminiRejected);
        rejectKey("gemini", TEXT.geminiRejected);
      } else if (error.type === "server") {
        showError($("chatError"), "משהו השתבש אצל המדריך (שגיאה " + error.status + "). נסו שוב בעוד רגע.");
      } else {
        if (!error.type) console.error(error);
        showError($("chatError"), TEXT[error.type] || "משהו השתבש. נסו שוב.");
      }
    } finally {
      state.asking = false;
      $("askButton").disabled = false;
    }
  }

  /* ---------- הפעלה ---------- */

  buildList();
  paintSelection();

  $("filters").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) setFilter(button.dataset.filter);
  });
  $("askForm").addEventListener("submit", submitQuestion);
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
