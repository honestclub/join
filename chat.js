/* Homepage chat pop up. The markup lives in index.html ([data-chat-pop]) and
   the styles in styles.css. It's scripted, not AI: each answer below gets a
   set reply, then an invitation to book. Nothing typed is stored or sent
   anywhere. It only travels to Cal.com, as the booking note, if the visitor
   taps "Pick a time with me". */
(function () {
    var root = document.querySelector("[data-chat-pop]");
    if (!root || !("IntersectionObserver" in window)) return;

    // Edit the replies here. The keys match data-answer in index.html.
    var REPLIES = {
        stuck: "oof. I've been there. stuck is worth listening to.",
        changing: "in-between is a tender place to be. you don't have to rush it.",
        unsure: "that's an honest answer, and a really good place to start.",
        everything: "that's a lot to carry. we can start with just one piece.",
    };
    var OWN_WORDS = "thank you for telling me. I'd love to hear more.";
    var HIDDEN_KEY = "honest-club-chat-hidden";

    function part(name) {
        return root.querySelector("[data-chat-" + name + "]");
    }
    var nudge = part("nudge");
    var face = part("face");
    var panel = part("panel");
    var log = part("log");
    var question = part("question");
    var answered = part("answered");
    var reply = part("reply");
    var invite = part("invite");
    var typing = part("typing");
    var ask = part("ask");
    var form = part("form");
    var book = part("book");
    var link = part("link");
    var bookingUrl = link.getAttribute("href");

    var view = "off"; // off, nudge, face, panel, gone
    var atEnd = false;
    var asked = false;
    var timers = [];

    function remembered() {
        try {
            return window.localStorage.getItem(HIDDEN_KEY) === "1";
        } catch (e) {
            return false;
        }
    }
    if (remembered()) return;

    function show(next) {
        view = next;
        root.hidden = false;
        nudge.hidden = view !== "nudge" || atEnd;
        face.hidden = view !== "face" || atEnd;
        panel.hidden = view !== "panel";
    }

    function later(fn, ms) {
        timers.push(setTimeout(fn, ms));
    }

    // Keep the newest message in view when the panel has to scroll
    function settle() {
        panel.scrollTop = panel.scrollHeight;
    }

    function open() {
        show("panel");
        panel.focus({ preventScroll: true });
        if (asked) return;
        asked = true;
        typing.hidden = false;
        later(function () {
            typing.hidden = true;
            question.hidden = false;
            ask.hidden = false;
            settle();
        }, 1300);
    }

    function close() {
        show("face");
        if (!face.hidden) face.focus({ preventScroll: true });
    }

    function answer(words, response) {
        answered.querySelector("[data-chat-text]").textContent = words;
        reply.querySelector("[data-chat-text]").textContent = response;
        link.href = bookingUrl + "?notes=" + encodeURIComponent(words);
        ask.hidden = true;
        answered.hidden = false;
        typing.hidden = false;
        panel.focus({ preventScroll: true });
        settle();
        later(function () {
            reply.hidden = false;
            settle();
        }, 1300);
        later(function () {
            typing.hidden = true;
            invite.hidden = false;
            book.hidden = false;
            settle();
        }, 2500);
    }

    function restart() {
        timers.forEach(clearTimeout);
        timers = [];
        [answered, reply, invite, typing, book].forEach(function (el) {
            el.hidden = true;
        });
        link.href = bookingUrl;
        form.reset();
        ask.hidden = false;
        panel.focus({ preventScroll: true });
        settle();
    }

    part("open").addEventListener("click", open);
    face.addEventListener("click", open);
    part("close").addEventListener("click", close);
    part("restart").addEventListener("click", restart);
    part("dismiss").addEventListener("click", function () {
        show("gone");
        try {
            window.localStorage.setItem(HIDDEN_KEY, "1");
        } catch (e) {}
    });
    panel.addEventListener("keydown", function (event) {
        if (event.key === "Escape") close();
    });
    root.querySelectorAll("[data-answer]").forEach(function (button) {
        button.addEventListener("click", function () {
            answer(
                button.textContent.trim(),
                REPLIES[button.getAttribute("data-answer")]
            );
        });
    });
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var words = form.elements.words.value.trim();
        if (words) answer(words, OWN_WORDS);
    });

    // Slides in at the "My people" cards, and steps aside for the closing
    // call to action so the two never compete.
    var start = document.querySelector(".grid-3");
    var end = document.querySelector(".final-cta");
    if (!start) return;
    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.target === end) {
                    atEnd = entry.isIntersecting;
                    if (view !== "off") show(view);
                } else if (entry.isIntersecting && view === "off") {
                    show("nudge");
                }
            });
        },
        { threshold: 0.1 }
    );
    observer.observe(start);
    if (end) observer.observe(end);
})();
