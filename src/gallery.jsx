import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./gallery.css";

const categoryLabels = {
  anime: "Anime",
  chibi: "Chibi",
  srealistic: "Semi Realistic",
  graphic: "Graphic Design",
};

const artworks = [
  ["img/anime/IMG_20260909_211746.webp", "anime"],
  ["img/anime/IMG_20261022_220615.webp", "anime"],
  ["img/anime/Untitled494_20250424232527.webp", "anime"],
  ["img/anime/Untitled630_20260210220720.webp", "anime"],
  ["img/anime/Untitled655_20260124165842.webp", "anime"],
  ["img/anime/Untitled684_20260411135110.webp", "anime"],
  ["img/anime/Untitled693_20260430094813.webp", "anime"],
  ["img/anime/Untitled744.webp", "anime"],
  ["img/anime/Untitled746_20260711194156.webp", "anime"],
  ["img/anime/Untitled521.webp", "anime"],
  ["img/anime/Untitled521_20250610211356.webp", "anime"],
  ["img/anime/Untitled523_20250610202651.webp", "anime"],
  ["img/anime/82075956-748e-4bf5-b8f4-1cea64e748c7.webp", "anime"],
  ["img/anime/bcb43bcd-33d7-466d-b8ff-8dbcbfa38273.webp", "anime"],
  ["img/anime/Untitled58.webp", "anime"],
  ["img/anime/Untitled134_20240409112059.webp", "anime"],
  ["img/anime/Untitled263_20240703111243.webp", "anime"],
  ["img/anime/Untitled265_20240706210344.webp", "anime"],
  ["img/anime/Untitled529_20250617164647.webp", "anime"],
  ["img/anime/Untitled532_20250619125732.webp", "anime"],
  ["img/chibi/Untitled480.webp", "chibi"],
  ["img/chibi/bcf4ff58-a7ea-40b5-82c3-4e8bf483d553.webp", "chibi"],
  ["img/chibi/Untitled177_20240511203136.webp", "chibi"],
  ["img/chibi/Untitled184_20240519202856.webp", "chibi"],
  ["img/chibi/Untitled209_20240602172008.webp", "chibi"],
  ["img/chibi/Untitled213_20240603231001.webp", "chibi"],
  ["img/chibi/Untitled286_20240721104205.webp", "chibi"],
  ["img/chibi/Untitled288_20240725185032.webp", "chibi"],
  ["img/chibi/Untitled296_20250810000913.webp", "chibi"],
  ["img/chibi/Untitled455_20250315204617.webp", "chibi"],
  ["img/chibi/Untitled572_20250802231354.webp", "chibi"],
  ["img/chibi/Untitled792_20261226094701.webp", "chibi"],
  ["img/semi_realistic_anime/cbc69bdf-908f-4f9a-8c75-b484668d95db.webp", "srealistic"],
  ["img/semi_realistic_anime/received_372656622153915.webp", "srealistic"],
  ["img/semi_realistic_anime/received_862418685572099.webp", "srealistic"],
  ["img/semi_realistic_anime/received_1437846850100503.webp", "srealistic"],
  ["img/semi_realistic_anime/ROYALTY_20250509011601.webp", "srealistic"],
  ["img/semi_realistic_anime/Untitled7.webp", "srealistic"],
  ["img/semi_realistic_anime/Untitled8.webp", "srealistic"],
  ["img/semi_realistic_anime/Untitled72_20240222180914.webp", "srealistic"],
  ["img/semi_realistic_anime/Untitled257_Restored.webp", "srealistic"],
  ["img/semi_realistic_anime/Untitled275_20240823095354.webp", "srealistic"],
  ["img/semi_realistic_anime/Untitled440_20250222121000.webp", "srealistic"],
  ["img/semi_realistic_anime/Untitled469_20250416161519.webp", "srealistic"],
  ["img/semi_realistic_anime/Untitled666_20260213184300.webp", "srealistic"],
  ["img/Graphic_design/f7ebd924-dc43-42df-8cbd-79aa66880dba.webp", "graphic"],
  ["img/Graphic_design/8850269f-b8f1-4538-a147-87c4a7ffa480.webp", "graphic"],
  ["img/Graphic_design/75be4646-3aaf-4296-a7ed-2e99379c0100.webp", "graphic"],
  ["img/Graphic_design/5b9acf8d-e283-43fe-bc3a-5680ba67f261.webp", "graphic"],
  ["img/Graphic_design/3e5e2e67-20ed-4c78-9198-a43e975d6dd8.webp", "graphic"],
  ["img/Graphic_design/26578759-75a6-46f9-8c61-4707d689370b.webp", "graphic"],
  ["img/Graphic_design/24e636ba-ecda-47f8-842a-14acf15aaca5.webp", "graphic"],
  ["img/Graphic_design/1ff18b87-7e83-492e-bd58-08fa2bf8a854.webp", "graphic"],
].map(([src, category], index) => ({
  src,
  category,
  title: `${categoryLabels[category]} Artwork ${index + 1}`,
}));

const categoryArtworkCounts = {};
artworks.forEach((artwork) => {
  categoryArtworkCounts[artwork.category] = (categoryArtworkCounts[artwork.category] || 0) + 1;
  artwork.title = categoryLabels[artwork.category] + " Artwork " + categoryArtworkCounts[artwork.category];
});

function Gallery() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [preview, setPreview] = useState(null);
  const closeButton = useRef(null);
  const lastTrigger = useRef(null);

  const visibleArtworks = artworks.filter((artwork) => {
    const matchesCategory = filter === "all" || artwork.category === filter;
    const searchText = `${artwork.title} ${categoryLabels[artwork.category]} ${artwork.category}`.toLowerCase();
    return matchesCategory && searchText.includes(search.trim().toLowerCase());
  });

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    if (!preview) return undefined;
    closeButton.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setPreview(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      lastTrigger.current?.focus();
    };
  }, [preview]);

  return (
    <>
      <header className="topbar">
        <a className="icon-btn" href="index.html" aria-label="Back to home"><i className="fas fa-arrow-left"></i></a>
        <div className="top-actions">
          <button className="toggle-mode" type="button" aria-label="Toggle dark mode" onClick={() => setDark(!dark)}>
            <i className={`fas ${dark ? "fa-sun" : "fa-moon"}`}></i><span>{dark ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </header>
      <main>
        <section className="gallery-hero">
          <div><h1>Artwork Gallery</h1><p>Browse Cherlyn A. Angcap's anime, chibi, semi-realistic, and graphic design pieces from the Graphic_design collection. Use the filters or search by style to narrow the collection.</p></div>
          <div className="count-pill" aria-live="polite"><strong>{visibleArtworks.length}</strong><span>shown</span></div>
        </section>
        <section className="controls" aria-label="Gallery controls">
          <div className="search-wrap"><i className="fas fa-search" aria-hidden="true"></i><label className="sr-only" htmlFor="gallery-search">Search artwork</label><input id="gallery-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title or style..." autoComplete="off" /></div>
          <div className="filter-buttons">
            {[["all", "All"], ["anime", "Anime"], ["chibi", "Chibi"], ["srealistic", "Semi Realistic"], ["graphic", "Graphic Design"]].map(([value, label]) => (
              <button key={value} className={filter === value ? "active" : ""} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
            ))}
          </div>
        </section>
        <section className="gallery-grid" aria-label="Artwork gallery">
          {visibleArtworks.map((artwork) => (
            <article className={`gallery-card ${artwork.category}`} key={artwork.src}>
              <button className="gallery-img" type="button" aria-label={`Preview ${artwork.title}`} onClick={(event) => { lastTrigger.current = event.currentTarget; setPreview(artwork); }}>
                <img src={artwork.src} alt={artwork.title} loading="lazy" decoding="async" />
              </button>
              <div className="gallery-info"><h3>{artwork.title}</h3><span>{categoryLabels[artwork.category]}</span></div>
            </article>
          ))}
        </section>
        {visibleArtworks.length === 0 && <p className="empty-state show">No artworks match that search yet.</p>}
      </main>
      {preview && <div className="modal show" role="dialog" aria-modal="true" aria-label="Artwork preview" onClick={(event) => { if (event.target === event.currentTarget) setPreview(null); }}>
        <button className="modal-close" ref={closeButton} type="button" aria-label="Close preview" onClick={() => setPreview(null)}>&times;</button>
        <img src={preview.src} alt={preview.title} />
      </div>}
    </>
  );
}

createRoot(document.getElementById("root")).render(<Gallery />);
