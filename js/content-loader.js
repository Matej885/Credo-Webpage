
async function loadSiteContent() {
    try {
        const response = await fetch("./content/site.json");

        if (!response.ok) {
            throw new Error("Nepodarilo sa načítať obsah webu.");
        }

        const data = await response.json();

        // Bezpečná zmena textu
        function setText(selector, value) {
            const element = document.querySelector(selector);

            if (element && value !== undefined && value !== null && value !== "") {
                element.textContent = value;
            }
        }

        // ÚVOD
        if (data.hero) {
            setText(".hero-eyebrow", data.hero.eyebrow);
            setText(".hero h1", data.hero.title);
            setText(".hero-description", data.hero.description);
            setText(".hero-values", data.hero.values);
            setText(".experience-number", data.hero.experienceNumber);
            setText(".experience-text strong", data.hero.experienceTitle);
            setText(".experience-text span", data.hero.experienceDescription);
        }

        // KLIENTI
        if (data.partners) {
            setText(".partners-eyebrow", data.partners.eyebrow);
            setText(".partners-heading h2", data.partners.title);
            setText(".partners-heading p", data.partners.description);

            const cards = document.querySelectorAll(".partner-logos .partner-card");
            const items = data.partners.items || [];

            items.forEach((item, index) => {
                const card = cards[index];

                if (!card) return;

                setText(".partner-info h3", item.name);
                setText(".partner-info p", item.description);

                const link = card.querySelector(".partner-button");

                if (link && item.url) {
                    link.href = item.url;
                }
            });
        }

        // SLUŽBY
        if (data.services) {
            setText(".services-eyebrow", data.services.eyebrow);
            setText(".services-heading h2", data.services.title);
            setText(".services-heading p", data.services.description);

            const cards = document.querySelectorAll(".service-cards .service-card");
            const items = data.services.items || [];

            items.forEach((item, index) => {
                const card = cards[index];

                if (!card) return;

                setText(".service-card h3", item.title);
                setText(".service-card p", item.description);
            });
        }

        // POUŽÍVANÉ NÁSTROJE
        if (data.software) {
            setText(".software-eyebrow", data.software.eyebrow);
            setText(".software-heading h2", data.software.title);
            setText(".software-heading p", data.software.description);

            const cards = document.querySelectorAll(".software-grid .software-card");
            const items = data.software.items || [];

            items.forEach((item, index) => {
                const card = cards[index];

                if (!card) return;

                setText(".software-card h3", item.title);
                setText(".software-card .software-tag", item.tag);
                setText(".software-card p", item.description);
            });

            // Poznámka pod nástrojmi
            const note = document.querySelector(".software-note p");

            if (note && data.software.note) {
                note.replaceChildren();

                const noteText = data.software.note;
                const keyword = "eFaktúru";
                const position = noteText.indexOf(keyword);

                if (position !== -1) {
                    note.appendChild(
                        document.createTextNode(noteText.substring(0, position))
                    );

                    const strong = document.createElement("strong");
                    strong.textContent = keyword;
                    note.appendChild(strong);

                    note.appendChild(
                        document.createTextNode(
                            noteText.substring(position + keyword.length)
                        )
                    );
                } else {
                    note.textContent = noteText;
                }
            }
        }

        // KONTAKT
        if (data.contact) {
            setText(".contact-eyebrow", data.contact.eyebrow);
            setText(".contact-heading h2", data.contact.title);
            setText(".contact-heading p", data.contact.description);
        }

        console.log("CREDO: Obsah webu bol úspešne načítaný.");

    } catch (error) {
        console.error("CREDO: Chyba pri načítaní obsahu:", error);
    }
}

loadSiteContent();
