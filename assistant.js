
/* =========================================
   PUR EN LONYO - FAQ ASSISTANT
   Future upgrade: connect to Flask AI API
========================================= */

(function () {
    const whatsapp = "https://wa.me/256778763337";

    const faqs = [
        {
            keywords: ["join", "become a member", "register", "apply for membership", "membership application"],
            answer: "You can join Pur En Lonyo Cooperative by expressing your interest through our Membership page. Complete the application form or contact our team on WhatsApp for guidance.",
            link: "membership.html",
            linkText: "Visit Membership"
        },
        {
            keywords: ["fee", "fees", "registration", "cost", "how much"],
            answer: "The annual membership registration fee is UGX 10,000. Each cooperative share costs UGX 120,000. Members must take at least one share, with a maximum of 10 shares. The minimum initial contribution is UGX 130,000."
        },
        {
            keywords: ["share", "shares", "share capital"],
            answer: "Each cooperative share costs UGX 120,000. Members can take between 1 and 10 shares."
        },
        {
            keywords: ["product", "products", "produce", "sell", "buy"],
            answer: "Pur En Lonyo Cooperative supports oil seed growers and agricultural produce activities. For current product availability, quantities and buying arrangements, please contact the cooperative directly.",
            link: "products.html",
            linkText: "Explore Products"
        },
        {
            keywords: ["training", "farmer training", "learn"],
            answer: "The cooperative supports farmers through agricultural training and improved farming practices. Visit our About page to learn more.",
            link: "about.html",
            linkText: "About the Cooperative"
        },
        {
            keywords: ["location", "where", "address", "office", "find you"],
            answer: "Pur En Lonyo Cooperative is located in Agulutwoo Village, Itek Sub-County, Lira District, Uganda."
        },
        {
            keywords: ["phone", "telephone", "contact", "call", "whatsapp"],
            answer: "You can reach the cooperative on +256 788 852 311 through WhatsApp.",
            link: whatsapp,
            linkText: "Chat on WhatsApp"
        },
        {
            keywords: ["email", "mail"],
            answer: "You can email the contact address listed on our Contact page: alyaoronad6@gmail.com.",
            link: "contact.html",
            linkText: "Contact Us"
        },
        {
            keywords: ["payment", "pay", "mobile money", "mtn"],
            answer: "The Membership page contains the cooperative's payment instructions. Please confirm payment details with the cooperative before sending money.",
            link: "membership.html",
            linkText: "View Payment Information"
        },
        {
            keywords: ["event", "events", "news", "activities"],
            answer: "You can explore cooperative news, announcements and activities on our News & Updates page.",
            link: "news.html",
            linkText: "View News & Updates"
        },
        {
            keywords: ["gallery", "photos", "pictures", "images"],
            answer: "Visit our Gallery to explore photographs of cooperative activities, farmer training and events.",
            link: "gallery.html",
            linkText: "Open Gallery"
        }
    ];

    const root = document.createElement("div");
    root.id = "pel-assistant";

    root.innerHTML = `
        <button class="pel-chat-toggle"
                type="button"
                aria-label="Open Pur En Lonyo assistant"
                aria-expanded="false">
            <i class="fa-solid fa-comments"></i>
            <span class="pel-chat-label">Ask us</span>
        </button>

        <section class="pel-chat-window"
                 aria-label="Pur En Lonyo FAQ assistant"
                 hidden>

            <div class="pel-chat-header">
                <div class="pel-chat-avatar">
                    <i class="fa-solid fa-leaf"></i>
                </div>

                <div class="pel-chat-heading">
                    <strong>Pur En Lonyo Assistant</strong>
                    <span><span class="pel-online-dot"></span> FAQ Support</span>
                </div>

                <button class="pel-chat-close"
                        type="button"
                        aria-label="Close assistant">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <div class="pel-chat-messages"
                 aria-live="polite"
                 aria-label="Conversation">

                <div class="pel-message pel-bot-message">
                    Hello! Welcome to Pur En Lonyo Cooperative.
                    How can I help you today?
                </div>

                <div class="pel-quick-title">Frequently asked questions</div>

                <div class="pel-quick-questions">
                    <button type="button" data-question="How do I become a member?">How do I join?</button>
                    <button type="button" data-question="What are the membership fees?">Membership fees</button>
                    <button type="button" data-question="Where are you located?">Your location</button>
                    <button type="button" data-question="How can I contact you?">Contact details</button>
                </div>
            </div>

            <form class="pel-chat-form">
                <input type="text"
                       class="pel-chat-input"
                       placeholder="Type your question..."
                       aria-label="Type your question"
                       autocomplete="off"
                       required>

                <button type="submit" aria-label="Send message">
                    <i class="fa-solid fa-paper-plane"></i>
                </button>
            </form>

            <div class="pel-chat-footer">
                Automated FAQ support ·
                <a href="${whatsapp}" target="_blank" rel="noopener">Talk to our team</a>
            </div>
        </section>
    `;

    document.body.appendChild(root);

    const toggle = root.querySelector(".pel-chat-toggle");
    const close = root.querySelector(".pel-chat-close");
    const windowPanel = root.querySelector(".pel-chat-window");
    const messages = root.querySelector(".pel-chat-messages");
    const form = root.querySelector(".pel-chat-form");
    const input = root.querySelector(".pel-chat-input");

    function openChat() {
        windowPanel.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        toggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        input.focus();
    }

    function closeChat() {
        windowPanel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = '<i class="fa-solid fa-comments"></i><span class="pel-chat-label">Ask us</span>';
    }

    toggle.addEventListener("click", function () {
        if (windowPanel.hidden) {
            openChat();
        } else {
            closeChat();
        }
    });

    close.addEventListener("click", closeChat);

    function addMessage(text, sender, link, linkText) {
        const message = document.createElement("div");
        message.className = "pel-message " +
            (sender === "user" ? "pel-user-message" : "pel-bot-message");

        message.textContent = text;
        messages.appendChild(message);

        if (link) {
            const linkElement = document.createElement("a");
            linkElement.className = "pel-answer-link";
            linkElement.href = link;
            linkElement.textContent = linkText || "Learn more";

            if (link.startsWith("http")) {
                linkElement.target = "_blank";
                linkElement.rel = "noopener";
            }

            messages.appendChild(linkElement);
        }

        messages.scrollTop = messages.scrollHeight;
    }

    function getAnswer(question) {
        const normalized = question.toLowerCase().trim();

        if (/^(hi|hello|hey|good morning|good afternoon|good evening)[!. ]*$/.test(normalized)) {
            return {
                answer: "Hello! Welcome to Pur En Lonyo Cooperative. You can ask me about membership, fees, products, payments, activities or how to contact us."
            };
        }

        const match = faqs.find(function (faq) {
            return faq.keywords.some(function (keyword) {
                return normalized.includes(keyword);
            });
        });

        if (match) {
            return match;
        }

        return {
            answer: "I'm sorry, I don't have an answer for that question yet. Please contact our cooperative team directly on WhatsApp and they will assist you.",
            link: whatsapp,
            linkText: "Chat with our team"
        };
    }

    function askQuestion(question) {
        const cleanQuestion = question.trim();

        if (!cleanQuestion) return;

        addMessage(cleanQuestion, "user");

        const result = getAnswer(cleanQuestion);

        addMessage(
            result.answer,
            "bot",
            result.link,
            result.linkText
        );
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const question = input.value;
        if (!question.trim()) return;

        input.value = "";
        askQuestion(question);
    });

    root.querySelectorAll("[data-question]").forEach(function (button) {
        button.addEventListener("click", function () {
            askQuestion(button.dataset.question);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !windowPanel.hidden) {
            closeChat();
        }
    });
})();
