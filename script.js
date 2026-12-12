    const team = [
      { name: "Aisha Khan", role: "Lead Designer", dept: "design", initial: "A", bio: "Turns messy ideas into clean, human-friendly interfaces." },
      { name: "Rohan Mehta", role: "Frontend Engineer", dept: "engineering", initial: "R", bio: "Obsessed with smooth animations and accessible components." },
      { name: "Sara Lopez", role: "Product Manager", dept: "product", initial: "S", bio: "Makes sure we build the right thing, at the right time." },
      { name: "Kenji Sato", role: "Backend Engineer", dept: "engineering", initial: "K", bio: "Loves fast APIs, clean schemas and quiet on-call weeks." },
      { name: "Priya Nair", role: "UX Researcher", dept: "design", initial: "P", bio: "Listens to users so the team doesn't have to guess." },
      { name: "Liam Brown", role: "Growth Lead", dept: "product", initial: "L", bio: "Turns data into experiments and experiments into growth." },
    ];

    const grid = document.getElementById("grid");
    const modal = document.getElementById("modal");

    function render(filter = "all") {
      grid.innerHTML = team.map((m, i) => `
        <article class="member" data-dept="${m.dept}" style="--d:${i * 0.08}s">
          <div class="avatar"><span>${m.initial}</span></div>
          <div class="name">${m.name}</div>
          <div class="role">${m.role}</div>
          <p class="bio">${m.bio}</p>
          <div class="socials">
            <a href="#" title="LinkedIn" data-social="in">in</a>
            <a href="#" title="GitHub" data-social="gh">gh</a>
            <a href="#" title="Email" data-social="mail">@</a>
          </div>
        </article>`).join("");
      applyFilter(filter);
    }

    function applyFilter(filter) {
      grid.querySelectorAll(".member").forEach(card => {
        const show = filter === "all" || card.dataset.dept === filter;
        card.classList.toggle("hide", !show);
        if (show) { card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; }
      });
    }

    document.getElementById("filters").addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
      applyFilter(b.dataset.f);
    });

    grid.addEventListener("click", e => {
      const social = e.target.closest("[data-social]");
      if (social) { e.preventDefault(); return; }
      const card = e.target.closest(".member");
      if (!card) return;
      const m = team.find(t => t.name === card.querySelector(".name").textContent);
      document.getElementById("m-name").textContent = m.name;
      document.getElementById("m-text").textContent = `${m.role}. ${m.bio}`;
      modal.classList.add("open");
    });

    document.getElementById("m-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });

    render();
  
