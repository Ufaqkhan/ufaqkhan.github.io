/* =====================================================================
   SITE CONTENT — edit this file to update news and publications.
   Layout and BibTeX are generated from it.

   The site shows only main papers. The full list lives in the CV
   (assets/docs/Ufaq_Khan_CV.pdf) and on Google Scholar.

   Publication fields
     id        short unique key (also used for BibTeX)
     title     paper title
     authors   array of names; "Ufaq Khan" is highlighted automatically.
               Append "*" for equal contribution, use "…" to elide.
     venue     short venue label shown on the badge, e.g. "CVPR 2026"
     venueFull longer venue name
     year      number
     type      "conference" | "journal" | "workshop" | "preprint"
     award     optional highlight badge, e.g. "Highlight"
     featured  true → large card with image and summary
               false → one line in "More recent papers"
     thumb     optional image in assets/thumbs/
     tile      label for a generated thumbnail when there is no image
     tldr      one-line plain-language summary (featured papers)
     links     { paper, arxiv, code, project, page }
   ===================================================================== */

window.SITE = {
  name: "Ufaq Khan",
  updated: "November 2026"
};

/* News: newest first. "date" is shown as-is.
   Months are approximate where the CV gives only the year. */
window.NEWS = [
  { date: "Sep 2026", html: "<b>MedCache</b> accepted at <b>NeurIPS 2026</b>. It brings training-free caching to fast medical video generation. <a href=\"https://ufaqkhan.github.io/MedCache-Website/\">Project page</a>" },
  { date: "Aug 2026", html: "<b>MVC-Bench</b>, a benchmark for the calibration of medical VLMs, accepted at <b>EMNLP 2026</b> (Findings)." },
  { date: "Jul 2026", html: "<b>WorldCache</b> accepted at <b>ECCV 2026</b>. <a href=\"https://umair1221.github.io/World-Cache/\">Project page</a>" },
  { date: "Jun 2026", html: "<b>Two papers</b> accepted at <b>MICCAI 2026</b>." },
  { date: "Jun 2026", html: "<b>Keep It Frozen (DCRM-ViT)</b> presented as a <b>Highlight</b> at <b>CVPR 2026</b>, and featured by MBZUAI in <a href=\"https://mbzuai.ac.ae/news-events/news/the-world-we-see-the-scans-doctors-read\">“From the world we see to the scans doctors read”</a>. A second paper, <i>Seeing the Journey</i>, appeared at the CV4Clinic workshop." },
  { date: "May 2026", html: "<b>MMClima</b> accepted at <b>ICML 2026</b>." },
  { date: "Apr 2026", html: "<b>AURORA</b> received the <b>Best Presentation Award</b> at the FMC-UIA Challenge, <b>ISBI 2026</b>." },
  { date: "Apr 2026", html: "Calibration-aware semi-supervised fetal head segmentation accepted at <b>MIDL 2026</b>." },
  { date: "Mar 2026", html: "Lead organizer of the <b>MI4MedFM</b> workshop on mechanistic interpretability for medical foundation models at <b>MICCAI 2026</b>. <a href=\"https://mi4medfm.github.io/2026/\">Workshop site</a>" },
  { date: "Jan 2026", html: "<b>DAMASHA</b> accepted at <b>EACL 2026</b> (Findings)." },
  { date: "Dec 2025", html: "Teaching Assistant for <i>Deep Learning for Visual Computing</i> at MBZUAI (through May 2026)." },
  { date: "Aug 2025", html: "Started my <b>PhD in Computer Vision</b> at MBZUAI on a fully funded scholarship." },
  { date: "Oct 2024", html: "<b>Best Paper Award</b> at the CaPTion workshop, MICCAI 2024." }
];

window.PUBS = [
  /* ---------------------------- featured ---------------------------- */
  {
    id: "khan2026medcache", year: 2026, type: "conference", featured: true,
    title: "MedCache: Training-Free Spatially Aware Caching for Accelerated Medical Video Generation",
    authors: ["Ufaq Khan", "Umair Nawaz", "Sathira Silva", "Numan Saeed", "Muhammad Umer Sheikh", "Muhammad Bilal", "Junaid Qadir", "Lena Maier-Hein", "Yutong Xie", "Muhammad Haris Khan"],
    venue: "NeurIPS 2026", venueFull: "Conference on Neural Information Processing Systems",
    thumb: "medcache-method.jpg",
    tldr: "Video generators waste most of their compute re-deriving content that has not changed. MedCache decides, region by region, where cached features are safe to reuse, reaching up to 3.8× faster generation with no retraining.",
    links: { paper: "https://openreview.net/pdf?id=nJdSfl9uaK", project: "https://ufaqkhan.github.io/MedCache-Website/", page: "https://neurips.cc/virtual/2026/loc/sydney/poster/149788" }
  },
  {
    id: "nawaz2026worldcache", year: 2026, type: "conference", featured: true,
    title: "WorldCache: Content-Aware Caching for Accelerated Video World Models",
    authors: ["Umair Nawaz", "Ahmed Heakl", "Ufaq Khan", "Abdelrahman Shaker", "Salman Khan", "Fahad Shahbaz Khan"],
    venue: "ECCV 2026", venueFull: "European Conference on Computer Vision",
    thumb: "worldcache.jpg",
    tldr: "Video world models are too slow for interactive use. WorldCache skips recomputation only when motion and salient content allow it, and blends what it skips, giving about 2.3× speed-ups while preserving motion and layout.",
    links: { arxiv: "https://arxiv.org/abs/2603.22286", project: "https://umair1221.github.io/World-Cache/", code: "https://github.com/umair1221/WorldCache" }
  },
  {
    id: "khan2026keepitfrozen", year: 2026, type: "conference", featured: true,
    title: "Keep It Frozen: Domain-Routed Conditional Residual Modulation for Multi-Domain Vision Transformers",
    authors: ["Ufaq Khan", "Umair Nawaz", "Massimo Caputo", "Muhammad Bilal", "Junaid Qadir", "Muhammad Haris Khan"],
    venue: "CVPR 2026", venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
    award: "Highlight", thumb: "dcrm.jpg",
    tldr: "Fine-tuning a ViT for ultrasound or X-ray erodes what it knew about natural images. DCRM-ViT keeps the backbone frozen and routes each input to small generated residuals, serving every domain with 3.3M trainable parameters.",
    links: { page: "https://cvpr.thecvf.com/virtual/2026/poster/38145", project: "https://ufaqkhan.github.io/DCRM-Website/", code: "https://github.com/Ufaqkhan/DCRM-ViT", press: "https://mbzuai.ac.ae/news-events/news/the-world-we-see-the-scans-doctors-read" }
  },
  {
    id: "khan2026medobvious", year: 2026, type: "conference", featured: true,
    title: "MedObvious: Exposing the Medical Moravec's Paradox in VLMs via Clinical Triage",
    authors: ["Ufaq Khan", "Umair Nawaz", "L. D. M. S. Sai Teja", "Numan Saeed", "Muhammad Bilal", "Yutong Xie", "Mohammad Yaqub", "Muhammad Haris Khan"],
    venue: "MICCAI 2026", venueFull: "Medical Image Computing and Computer Assisted Intervention",
    thumb: "medobvious.jpg",
    tldr: "Before a clinician reads a scan, they check that it is the right scan. MedObvious tests this sanity check in 1,880 tasks and finds that 17 VLMs, including strong diagnostic models, often fail it.",
    links: { arxiv: "https://arxiv.org/abs/2603.23501", project: "https://ufaqkhan.github.io/MedObvious-Website/", code: "https://github.com/Ufaqkhan/MedObvious" }
  },
  {
    id: "khan2026fetalhead", year: 2026, type: "conference", featured: true,
    title: "Calibration-Aware Semi-Supervised Fetal Head Segmentation with Boundary-Positive Contrast",
    authors: ["Ufaq Khan", "Umair Nawaz", "Tajamul Ashraf", "…", "Muhammad Haris Khan"],
    venue: "MIDL 2026", venueFull: "Medical Imaging with Deep Learning (PMLR 315)",
    thumb: "fetalhead.jpg",
    tldr: "Most fetal-ultrasound segmentation errors sit on a 2-pixel boundary band where speckle hides the edge. Boundary-positive contrast and a calibrated pseudo-label gate learn through it from few labels.",
    links: { paper: "https://proceedings.mlr.press/v315/khan26a.html", project: "https://ufaqkhan.github.io/UltraSemiNet-page/" }
  },
  {
    id: "khan2026aurora", year: 2026, type: "workshop", featured: true,
    title: "AURORA: Adaptive Unified Representation for Robust Ultrasound Analysis",
    authors: ["Ufaq Khan", "L. D. M. S. Sai Teja", "Ayuba Shakiru", "Mai A. Shaaban", "Yutong Xie", "Muhammad Bilal", "Muhammad Haris Khan"],
    venue: "ISBI 2026", venueFull: "FMC-UIA Challenge, IEEE International Symposium on Biomedical Imaging",
    award: "Best Presentation Award", thumb: "aurora.jpg",
    tldr: "Ultrasound images vary widely across scanners, operators and anatomy. AURORA builds one adaptive, unified representation for robust ultrasound analysis, developed for the FMC-UIA challenge at ISBI 2026, where it received the Best Presentation Award.",
    links: { arxiv: "https://arxiv.org/abs/2603.19364" }
  },
  {
    id: "khan2026surgicalreview", year: 2026, type: "journal", featured: true,
    title: "Surgical Scene Understanding in the Era of Foundation AI Models: A Comprehensive Review",
    authors: ["Ufaq Khan", "Umair Nawaz", "Adnan Qayyum", "Insha Baig", "Mahmood Alam", "Shazad Q. Ashraf", "Yutong Xie", "Muhammad Haris Khan", "Muhammad Bilal", "Junaid Qadir"],
    venue: "IEEE Access", venueFull: "IEEE Access",
    thumb: "surgical-review.jpg",
    tldr: "A map of how foundation models are changing surgical scene understanding, from tool and phase recognition to vision-language reasoning, and of what still blocks their use in the operating room.",
    links: { paper: "https://doi.org/10.1109/ACCESS.2026.3729436", arxiv: "https://arxiv.org/abs/2502.14886", project: "https://ufaqkhan.github.io/Awesome-Surgical-Scene-Understanding/" }
  },

  /* ------------------------ more recent papers ----------------------- */
  {
    id: "sheikh2026mmclima", year: 2026, type: "conference",
    title: "MMClima: A Framework for Multimodal Climate Science Data and Evaluation",
    authors: ["Muhammad Umer Sheikh", "Hassan Abid", "Khawar Shehzad", "Ufaq Khan", "Muhammad Haris Khan"],
    venue: "ICML 2026", venueFull: "International Conference on Machine Learning",
    links: { page: "https://icml.cc/virtual/2026/poster/60992", arxiv: "https://arxiv.org/abs/2606.10194" }
  },
  {
    id: "sharifdeen2026mvcbench", year: 2026, type: "conference",
    title: "MVC-Bench: Benchmarking Calibration of Medical Vision-Language Models",
    authors: ["Ashshak Sharifdeen", "Shihab Aaqil Ahamed", "Ufaq Khan", "Muhammad Akhtar Munir", "Sujair Ibrahim", "Mohamed Rafeek Mareer Ahamed", "Yutong Xie", "Imran Razzak", "Muhammad Haris Khan"],
    venue: "EMNLP 2026", venueFull: "Findings of Empirical Methods in Natural Language Processing",
    links: { arxiv: "https://arxiv.org/abs/2608.27004", demo: "https://ufaqkhan.github.io/MVC-Demo/" }
  },
  {
    id: "rashid2026temporalvlm", year: 2026, type: "conference",
    title: "On the Robustness of Temporal Vision-Language Models for Surgical Endoscopy Videos",
    authors: ["Darakshan Rashid", "Raza Imam", "Ufaq Khan", "…", "Yutong Xie"],
    venue: "MICCAI 2026", venueFull: "Medical Image Computing and Computer Assisted Intervention",
    links: { arxiv: "https://arxiv.org/abs/2608.14262" }
  },
  {
    id: "dunbayeva2026crosscenter", year: 2026, type: "workshop",
    title: "Cross-Center Prototype Learning for Generalizable Multimodal Head-and-Neck Cancer Prognosis",
    authors: ["Nazira Dunbayeva", "Ufaq Khan", "Muhammad Haris Khan", "Min Xu", "Imran Razzak", "Yutong Xie"],
    venue: "MICCAI-W 2026", venueFull: "MICCAI 2026 Workshop",
    links: {}
  },
  {
    id: "shaaban2026continual", year: 2026, type: "workshop",
    title: "Towards Task-Incremental Continual Learning in Medical Visual Question Answering",
    authors: ["Mai A. Shaaban", "Tausifa Jan Saleem", "Alaa Mohamed", "Dilnaz Utemissova", "Ufaq Khan", "Mohammad Yaqub"],
    venue: "MICCAI-W 2026", venueFull: "MICCAI 2026 Workshop",
    links: {}
  },
  {
    id: "dunbayeva2026journey", year: 2026, type: "workshop",
    title: "Seeing the Journey: Progressive Multi-modal Fusion Across the Clinical Timeline for Head-and-neck Cancer Prognosis",
    authors: ["Nazira Dunbayeva", "Ufaq Khan", "Yutong Xie"],
    venue: "CVPR-W 2026", venueFull: "CV4Clinic Workshop, CVPR 2026",
    links: {}
  },
  {
    id: "teja2026damasha", year: 2026, type: "conference",
    title: "DAMASHA: Detecting AI in Mixed Adversarial Texts via Segmentation with Human-interpretable Attribution",
    authors: ["L. D. M. S. Sai Teja", "N. Siva Gopala Krishna", "Ufaq Khan", "Muhammad Haris Khan", "Atul Mishra"],
    venue: "EACL 2026", venueFull: "Findings of the European Chapter of the ACL",
    links: { paper: "https://aclanthology.org/2026.findings-eacl.326/" }
  },
  {
    id: "ding2026modalities", year: 2026, type: "preprint",
    title: "Not All Modalities Are Equal: Instruction-Aware Gating for Multimodal Videos",
    authors: ["Bonan Ding", "Umair Nawaz", "Ufaq Khan", "Abdelrahman M. Shaker", "Muhammad Haris Khan", "Jiale Cao", "Jin Xie", "Fahad Shahbaz Khan"],
    venue: "arXiv 2026", venueFull: "arXiv preprint 2605.26232",
    links: { arxiv: "https://arxiv.org/abs/2605.26232" }
  }
];
