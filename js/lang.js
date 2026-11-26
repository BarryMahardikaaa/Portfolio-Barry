/* =========================================================
   LANGUAGE SWITCH - English (default) and Indonesian
   How it works: the HTML is written in English. This file maps each
   English text to its Indonesian version. When you edit text in the
   HTML, update the matching line below too (the English text on the
   left must be identical to the HTML).
   ========================================================= */
(function () {
  const ID = {
    /* navigation + shared */
    About: "Tentang",
    Skills: "Keahlian",
    Work: "Karya",
    Contact: "Kontak",
    Theme: "Tema",
    "Back to home": "Kembali ke beranda",
    Scroll: "Gulir",

    /* hero */
    "Open for projects, collaboration & internships":
      "Terbuka untuk proyek, kolaborasi & magang",
    "Graphic designer who creates social media content, posters, and banners that are clean, characterful, and eye-catching.":
      "Saya suka mencoba hal-hal baru dalam membuat konten media sosial, poster, dan banner yang bersih, karakteristik, dan menarik perhatian.",
    "View Work": "Lihat Karya",
    "Contact Me": "Hubungi Saya",
    "What I design": "Yang saya desain",
    "Social Media": "Media Sosial",
    "+ Custom requests": "+ Permintaan khusus",
    "Based in": "Berbasis di",

    /* about */
    "I am a graphic designer focused on social media content, posters, and banners. I work with Canva, Figma, and Affinity to turn ideas into clean, eye-catching visuals.":
      "Saya seorang desainer grafis yang berfokus pada konten media sosial, poster, dan banner. Saya bekerja dengan Canva, Figma, dan Affinity untuk mengubah ide menjadi visual yang rapi dan menarik.",
    "My approach is simple: clear composition, strong hierarchy, and details like gradients, light, and fine lines that bring a design to life. As an Informatics student at Universitas Muhammadiyah Malang, I am used to working neatly and in a structured way.":
      "Pendekatan saya sederhana: komposisi yang jelas, hierarki yang kuat, dan detail seperti gradien, cahaya, dan garis halus yang membuat desain terasa hidup. Sebagai mahasiswa Informatika di Universitas Muhammadiyah Malang, saya terbiasa bekerja rapi dan terstruktur.",
    "Content & feed": "Konten & feed",
    "Event & promotion": "Acara & promosi",
    "Print & digital": "Cetak & digital",
    Composition: "Komposisi",
    "Layout & hierarchy": "Tata letak & hierarki",

    /* skills */
    "Skills & tools": "Keahlian & tools",
    "Design fields": "Bidang desain",
    "Social Media Content": "Konten Media Sosial",
    "Visual Composition": "Komposisi Visual",
    "Soft skills": "Soft skill",
    Teamwork: "Kerja Sama Tim",
    Communication: "Komunikasi",
    "Problem Solving": "Pemecahan Masalah",
    Adaptability: "Adaptif",
    Discipline: "Disiplin",

    /* work folder */
    "Selected work": "Karya pilihan",
    "Open the folder to see everything in my archive.":
      "Buka folder untuk melihat semua arsip karyaku.",
    Archive: "Arsip",

    /* contact */
    "Get in Touch": "Hubungi Saya",
    "Open to project discussions, collaboration, or internship opportunities in graphic design.":
      "Terbuka untuk diskusi proyek, kolaborasi, atau kesempatan magang di bidang desain grafis.",
    "Contact Information": "Informasi Kontak",
    "\u25cf Available": "\u25cf Tersedia",
    "Open to opportunities": "Terbuka untuk peluang",
    "Currently open to design projects, collaboration, and internship opportunities. Let us create something great together!":
      "Sedang terbuka untuk proyek desain, kolaborasi, dan kesempatan magang. Yuk, buat sesuatu yang keren bersama!",
    "Send Message": "Kirim Pesan",
    Name: "Nama",
    Subject: "Subjek",
    Message: "Pesan",
    "Or reach out directly": "Atau hubungi langsung",

    /* footer */
    "Graphic designer and Informatics student who loves making clean, characterful, easy-to-understand visuals.":
      "Desainer grafis dan mahasiswa Informatika yang suka membuat visual rapi, berkarakter, dan mudah dipahami.",
    Links: "Tautan",
    "Back to top": "Kembali ke atas",
    "\u00a9 2026 Ahmad Barry Mahardika. All rights reserved.":
      "\u00a9 2026 Ahmad Barry Mahardika. Hak cipta dilindungi.",

    /* work page */
    "\u2190 Back": "\u2190 Kembali",
    "Work archive": "Arsip karya",
    "Social media content, posters, and banners.":
      "Konten media sosial, poster, dan banner.",
    All: "Semua",
    "LinkedIn cover": "Sampul LinkedIn",
    "Edited with Figma": "Diedit dengan Figma",
    "Edited with Canva": "Diedit dengan Canva",
    "Edited with Affinity": "Diedit dengan Affinity",
    "Coming soon": "Segera hadir",
    "Feed series": "Seri feed",
    "Social media": "Media sosial",
    "Event poster": "Poster acara",
    "Promo banner": "Banner promo",
    "Story set": "Set story",
    "Promo poster": "Poster promo",
    "Event banner": "Banner acara",

    /* page titles */
    "Work Archive | Ahmad Barry Mahardika":
      "Arsip Karya | Ahmad Barry Mahardika",
  };

  /* collect every text node that has a translation */
  const items = [];
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function (n) {
        const p = n.parentNode.nodeName;
        return p === "SCRIPT" || p === "STYLE" || !n.nodeValue.trim()
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT;
      },
    },
  );
  let node;
  while ((node = walker.nextNode())) {
    const key = node.nodeValue.trim().replace(/\s+/g, " "); // line breaks inside a paragraph count as spaces
    if (ID[key])
      items.push({
        n: node,
        en: node.nodeValue,
        id:
          node.nodeValue.match(/^\s*/)[0] +
          ID[key] +
          node.nodeValue.match(/\s*$/)[0],
      });
  }
  const titleEn = document.title;

  function apply(lang) {
    items.forEach(function (o) {
      o.n.nodeValue = lang === "id" ? o.id : o.en;
    });
    if (ID[titleEn]) document.title = lang === "id" ? ID[titleEn] : titleEn;
    document.documentElement.lang = lang;
    const btn = document.getElementById("lt");
    if (btn) btn.textContent = lang === "id" ? "EN" : "ID"; // shows the language you can switch to
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {}
  }

  let current = "en"; // main language is English
  try {
    if (localStorage.getItem("lang") === "id") current = "id";
  } catch (e) {}
  apply(current);

  const btn = document.getElementById("lt");
  if (btn)
    btn.addEventListener("click", function () {
      current = current === "en" ? "id" : "en";
      apply(current);
    });
})();
