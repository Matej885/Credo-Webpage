
async function loadSiteContent() {
    try {
        const response = await fetch("./content/site.json")

        if (!response.ok) {
            throw new Error("Nepodarilo sa načítať obsah webu.");
        }

        const data = await response.json();

        function setText(selector, value) {
            const element = document.querySelector(selector);

            if (element && value !== undefined) {
                element.textContent = value;
            }
        }

        function createElement(tag, className, value) {
            const element = document.createElement(tag);

            if (className) {
                element.className = className;
            }

            if (value !== undefined) {
                element.textContent = value;
            }

            return element;
        }

        // ÚVOD
        setText(".hero-eyebrow", data.hero.eyebrow);
        setText(".hero h1", data.hero.title);
        setText(".hero-description", data.hero.description);
        setText(".hero-values", data.hero.values);
        setText(".experience-number", data.hero.experienceNumber);
        setText(".experience-text strong", data.hero.experienceTitle);
        setText(".experience-text span", data.hero.experienceDescription);

        // KLIENTI
        setText(".partners-eyebrow", data.partners.eyebrow);
        setText(".partners-heading h2", data.partners.title);
        setText(".partners-heading p", data.partners.description);

        const partnerImages = [
            "Images/galea.png",
            "Images/sck.png",
            "Images/SCPP(2).png",
            "Images/CVI.png",
            "Images/CVI.png"
        ];

        const partnerContainer = document.querySelector(".partner-logos");

        if (partnerContainer) {
            partnerContainer.replaceChildren();

            data.partners.items.forEach((item, index) => {
                const card = createElement(
                    "div",
                    index === 4 ? "partner-card partner-card-cvi" : "partner-card"
                );

                const logoContainer = createElement("div", "partner-logo");
                const image = document.createElement("img");

                image.src = partnerImages[index] || "";
                image.alt = item.name;
                logoContainer.appendChild(image);

                const info = createElement("div", "partner-info");

                if (index === 4) {
                    info.appendChild(
                        createElement("span", "partner-category", "PORADŇA CVI")
                    );
                }

                info.appendChild(createElement("h3", null, item.name));
                info.appendChild(createElement("p", null, item.description));

                if (item.url) {
                    const link = createElement("a", "partner-button");
                    link.href = item.url;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    link.appendChild(document.createTextNode("Navštíviť web "));

                    link.appendChild(createElement("span", null, "→"));
                    info.appendChild(link);
                }

                card.appendChild(logoContainer);
                card.appendChild(info);
                partnerContainer.appendChild(card);
            });
        }

        // SLUŽBY
        setText(".services-eyebrow", data.services.eyebrow);
        setText(".services-heading h2", data.services.title);
        setText(".services-heading p", data.services.description);

        const serviceImages = [
            "Images/accounting.svg",
            "Images/payroll.svg",
            "Images/tax.svg",
            "Images/advisory.svg"
        ];

        const serviceContainer = document.querySelector(".service-cards");

        if (serviceContainer) {
            serviceContainer.replaceChildren();

            data.services.items.forEach((item, index) => {
                const card = createElement("div", "service-card");
                const image = document.createElement("img");

                image.src = serviceImages[index] || "";
                image.alt = item.title;

                card.appendChild(image);
                card.appendChild(createElement("h3", null, item.title));
                card.appendChild(createElement("p", null, item.description));

                serviceContainer.appendChild(card);
            });
        }

        // POUŽÍVANÉ NÁSTROJE
        setText(".software-eyebrow", data.software.eyebrow);
        setText(".software-heading h2", data.software.title);
        setText(".software-heading p", data.software.description);

        const softwareImages = [
            "Images/mrp_ks.png",
            "Images/kros_omega.png",
            "Images/mrp_ks.png"
        ];

        const softwareContainer = document.querySelector(".software-grid");

        if (softwareContainer) {
            softwareContainer.replaceChildren();

            data.software.items.forEach((item, index) => {
                const card = createElement("div", "software-card");
                const logoContainer = createElement("div", "software-logo");
                const image = document.createElement("img");

                image.src = softwareImages[index] || "";
                image.alt = item.title;

                logoContainer.appendChild(image);
                card.appendChild(logoContainer);
                card.appendChild(createElement("h3", null, item.title));
                card.appendChild(createElement("span", "software-tag", item.tag));
                card.appendChild(createElement("p", null, item.description));

                softwareContainer.appendChild(card);
            });
        }

        // Poznámka pod nástrojmi
        const note = document.querySelector(".software-note p");

        if (note) {
            note.replaceChildren();

            const noteText = data.software.note || "";
            const keyword = "eFaktúru";
            const position = noteText.indexOf(keyword);

            if (position !== -1) {
                note.appendChild(
                    document.createTextNode(noteText.substring(0, position))
                );

                note.appendChild(createElement("strong", null, keyword));

                note.appendChild(
                    document.createTextNode(noteText.substring(position + keyword.length))
                );
            } else {
                note.textContent = noteText;
            }
        }

        // KONTAKT
        setText(".contact-eyebrow", data.contact.eyebrow);
        setText(".contact-heading h2", data.contact.title);
        setText(".contact-heading p", data.contact.description);

        console.log("CREDO: Obsah webu bol úspešne načítaný.");

    } catch (error) {
        console.error("CREDO: Chyba pri načítaní obsahu:", error);
    }
}

loadSiteContent();
