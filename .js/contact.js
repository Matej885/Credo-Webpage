
const CONTACT_API_URL = "https://credo-ai.matej-sustek999.workers.dev/";

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const button = form.querySelector("button[type='submit']");
        const originalText = button.textContent;

        const formData = new FormData(form);
        const token = formData.get("cf-turnstile-response");

        if (!token) {
            alert("Prosím, najskôr potvrďte bezpečnostnú kontrolu.");
            return;
        }

        formData.delete("cf-turnstile-response");

        const formFields = Object.fromEntries(formData.entries());

        button.disabled = true;
        button.textContent = "Odosielam...";

        try {
            const response = await fetch(CONTACT_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    mode: "contact",
                    token: token,
                    form: formFields
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Odoslanie zlyhalo.");
            }

            window.location.href = "../flashscreens/thank-you.html";

        } catch (error) {
            console.error("Contact form error:", error);

            window.location.href = "../flashscreens/error.html";

            button.disabled = false;
            button.textContent = originalText;

            if (window.turnstile) {
                window.turnstile.reset();
            }
        }
    });
}
    