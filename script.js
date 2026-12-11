document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Auto-fill Candidate & Role when clicking a Talent Story CTA
  const candidateInput = document.getElementById("candidateInterest");
  const roleSelect = document.getElementById("roleType");

  document.querySelectorAll("[data-candidate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const candidate = btn.getAttribute("data-candidate");
      const role = btn.getAttribute("data-role");

      if (candidateInput && candidate) {
        candidateInput.value = candidate;
      }
      if (roleSelect && role) {
        for (const option of roleSelect.options) {
          if (option.value === role) {
            roleSelect.value = role;
            break;
          }
        }
      }
    });
  });

  // 3. FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const answer = item.querySelector(".faq-answer");
      const isOpen = item.classList.contains("open");

      document.querySelectorAll(".faq-item.open").forEach((openItem) => {
        openItem.classList.remove("open");
        openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        openItem.querySelector(".faq-answer").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        button.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // 4. Hire Form Handling (Formspree ready + mailto fallback)
  const hireForm = document.getElementById("hireForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (hireForm) {
    hireForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const endpoint = (hireForm.getAttribute("data-formspree") || "").trim();
      const formData = new FormData(hireForm);

      if (endpoint) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        formStatus.textContent = "";
        formStatus.className = "form-note";

        try {
          const res = await fetch(endpoint, {
            method: "POST",
            body: formData,
            headers: { Accept: "application/json" }
          });

          if (res.ok) {
            formStatus.textContent = "Thank you! We received your inquiry and will share vetted profiles and rates within 24–48 hours.";
            formStatus.classList.add("success");
            hireForm.reset();
          } else {
            throw new Error("Submission failed");
          }
        } catch (err) {
          formStatus.textContent = "Something went wrong. Please email hello@parvaztalent.com directly.";
          formStatus.classList.add("error");
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Request Profiles & Rates";
        }
      } else {
        // Fallback: open pre-filled email to hello@parvaztalent.com
        const name = formData.get("name") || "";
        const business = formData.get("business") || "N/A";
        const email = formData.get("email") || "";
        const phone = formData.get("phone") || "";
        const role = formData.get("role") || "";
        const engagement = formData.get("engagement") || "";
        const candidate = formData.get("candidate") || "Best available match";
        const details = formData.get("details") || "";

        const subject = encodeURIComponent(`Talent Inquiry: ${role} (${business})`);
        const body = encodeURIComponent(
          `Name: ${name}
Business: ${business}
Email: ${email}
WhatsApp/Phone: ${phone}
Role Needed: ${role}
Engagement: ${engagement}
Candidate of Interest: ${candidate}

Details:
${details}`
        );

        window.location.href = `mailto:hello@parvaztalent.com?subject=${subject}&body=${body}`;
        formStatus.textContent = "Opening your email app to send your request to hello@parvaztalent.com...";
        formStatus.className = "form-note success";
      }
    });
  }

  // 5. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
