document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. PRE-LOADER BOOTING SEQUENCE
  // ==========================================
  const preloader = document.getElementById("preloader");
  const loaderText = document.getElementById("loader-text");
  // Pesan-pesan ala sistem operasi
  const bootSequence = [
    "Initializing tonyOS kernel...",
    "Loading logic modules...",
    "Mounting digital assets...",
    "System Ready.",
  ];
  let bootIndex = 0;

  if (preloader && loaderText) {
    const bootInterval = setInterval(() => {
      loaderText.innerHTML += `> ${bootSequence[bootIndex]}<br>`;
      bootIndex++;

      if (bootIndex === bootSequence.length) {
        clearInterval(bootInterval);
        setTimeout(() => {
          preloader.style.opacity = "0";
          setTimeout(() => {
            preloader.style.display = "none";
            startTypingEffect(); // Panggil efek ngetik setelah loader hilang
          }, 500);
        }, 800);
      }
    }, 350); // Kecepatan muncul teks booting
  } else {
    startTypingEffect();
  }

  // ==========================================
  // 2. TYPING EFFECT (Dipanggil setelah loader)
  // ==========================================
  function startTypingEffect() {
    const typedTextElement = document.getElementById("typed-text");
    if (typedTextElement) {
      const text = "Hi, I'm Yanuar Arga Sulthony.";
      let i = 0;
      function typeWriter() {
        if (i < text.length) {
          typedTextElement.innerHTML += text.charAt(i);
          i++;
          setTimeout(typeWriter, 100);
        }
      }
      setTimeout(typeWriter, 300);
    }
  }

  // ==========================================
  // 3. CUSTOM CURSOR LOGIC
  // ==========================================
  const cursor = document.querySelector(".custom-cursor");
  // Cek apakah bukan di mobile (layar > 768px)
  if (cursor && window.innerWidth > 768) {
    document.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });

    // Membesar saat hover di tombol, link, atau project card
    const hoverElements = document.querySelectorAll(
      "a, button, .project-card, .hamburger",
    );
    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
    });
  }

  // ==========================================
  // 4. THEME SWITCHER (One Dark -> Matrix)
  // ==========================================
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", (e) => {
      e.preventDefault();
      document.body.classList.toggle("matrix-mode");

      // Ubah teks tombol berdasarkan tema aktif
      if (document.body.classList.contains("matrix-mode")) {
        themeToggle.innerText = "[1] One Dark Mode";
      } else {
        themeToggle.innerText = "[0] Matrix Mode";
      }
    });
  }

  // ==========================================
  // 5. SCROLL REVEAL ANIMATION
  // ==========================================
  const reveals = document.querySelectorAll(".reveal");
  const revealOptions = {
    threshold: 0.15, // Elemen muncul saat 15% bagiannya masuk layar
    rootMargin: "0px 0px -50px 0px",
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Stop observe kalau udah muncul
      }
    });
  }, revealOptions);

  reveals.forEach((reveal) => {
    revealObserver.observe(reveal);
  });

  // ==========================================
  // 6. GITHUB LIVE STATS FETCHER (LOGIKA)
  // ==========================================
  const ghRepos = document.getElementById("gh-repos");
  const ghFollowers = document.getElementById("gh-followers");
  const ghFollowing = document.getElementById("gh-following");

  if (ghRepos && ghFollowers && ghFollowing) {
    // Mengambil data dari API publik GitHub milikmu
    fetch("https://api.github.com/users/tonydelouvre")
      .then((response) => {
        if (!response.ok) throw new Error("Gagal mengambil data");
        return response.json();
      })
      .then((data) => {
        // Memberikan efek ngetik angka
        ghRepos.innerText =
          data.public_repos !== undefined ? data.public_repos : 0;
        ghFollowers.innerText =
          data.followers !== undefined ? data.followers : 0;
        ghFollowing.innerText =
          data.following !== undefined ? data.following : 0;
      })
      .catch((error) => {
        console.error("Error fetching GitHub stats:", error);
        ghRepos.innerText = "Err";
        ghFollowers.innerText = "Err";
        ghFollowing.innerText = "Err";
      });
  }

  // ==========================================
  // 7. HAMBURGER MENU (Dari sebelumnya)
  // ==========================================
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });

    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
      });
    });
  }
});

// ==========================================
// 8. EASTER EGG LOGIC (Ketik "void" di keyboard)
// ==========================================
let secretCode = "void";
let inputBuffer = "";
const eggModal = document.getElementById("easter-egg-modal");
const closeEgg = document.getElementById("close-egg");
const eggTerminal = document.getElementById("egg-terminal");
const eggIframe = document.getElementById("egg-iframe");

if (eggModal) {
  // Deteksi tombol yang diketik
  document.addEventListener("keydown", (e) => {
    // Abaikan jika user sedang mengetik di dalam form/input
    if (
      e.target.tagName.toLowerCase() === "input" ||
      e.target.tagName.toLowerCase() === "textarea"
    )
      return;

    inputBuffer += e.key.toLowerCase();

    // Batasi panjang buffer sesuai kata sandi
    if (inputBuffer.length > secretCode.length) {
      inputBuffer = inputBuffer.substring(1);
    }

    // Jika kata sandi cocok, jalankan!
    if (inputBuffer === secretCode) {
      triggerEasterEgg();
      inputBuffer = ""; // Reset
    }
  });

  // Tombol Close
  closeEgg.addEventListener("click", () => {
    eggModal.classList.remove("show");
    setTimeout(() => {
      eggIframe.classList.remove("show");
      eggIframe.src = ""; // Matikan game agar audionya berhenti
      eggTerminal.innerHTML = "";
      eggTerminal.style.display = "block";
    }, 300);
  });
}

function triggerEasterEgg() {
  eggModal.classList.add("show");
  eggTerminal.innerHTML = "";
  eggTerminal.style.display = "block";
  eggIframe.classList.remove("show");

  const hackText = [
    ">_ ACCESS GRANTED.",
    ">_ BYPASSING MAINFRAME...",
    ">_ INITIATING VOIDBREAKER.EXE...",
    ">_ ENJOY!",
  ];

  let lineIndex = 0;

  function typeHack() {
    if (lineIndex < hackText.length) {
      eggTerminal.innerHTML += hackText[lineIndex] + "<br>";
      lineIndex++;
      setTimeout(typeHack, 500);
    } else {
      setTimeout(() => {
        eggTerminal.style.display = "none";
        // Memuat game dari GitHub kamu
        eggIframe.src = "https://tonydelouvre.github.io/voidbreaker";
        eggIframe.classList.add("show");
      }, 800);
    }
  }

  setTimeout(typeHack, 500);
}
