const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");
const year = document.getElementById("year");
const publicationList = document.getElementById("publicationList");
const newsList = document.getElementById("newsList");
const showAllPublicationsButton = document.getElementById("showAllPublications");

const publications = [
  {
    title: "Human-to-mouse prion-like propagation of mutant huntingtin protein",
    authors:
      "Jeon I., Cicchetti F., Cisbani G., Lee N., Li E., Lee S., Choi W., Li L., Im W., Kim M., Kim H. S., Oh S. H., Ko J. J., Kim T. A., Aub, Oueslati A., Kim Y. J. and Song J.",
    venue: "Acta Neuropathologica",
    year: "2016",
    type: "Huntington’s Disease",
  },
  {
    title:
      "Neural properties, in vivo effects and pathology of a Huntington’s disease patient-derived induced pluripotent stem cells",
    authors:
      "Jeon I., Lee N., Li J. Y., Park I. H., Park S., Moon J., Shim S. H., Choi C., Chang D. J., Kwon J., Oh S. H., Shin D. A., Kim H. S., Do J. T., Lee D. R., Lee H., Moon H., Hong K. S., Daley G. Q., Brundin P. and Song J.",
    venue: "Stem Cells",
    year: "2012",
    type: "iPSC / Huntington’s Disease",
  },
  {
    title:
      "Quantitative proteomic analysis of induced pluripotent stem cells derived from a human Huntington’s disease patient",
    authors:
      "Chae J. I., Kim D. W., Lee N., Jeon Y. J., Jeon I., Kwon J., Kim J., Soh Y., Lee D. S., Seo K. S., Park B. C., Ryu J., Oh S. H., Shin D. A., Lee D. R., Do J. T., Park I. H., Daley G. Q. and Song J.",
    venue: "Biochemical Journal",
    year: "2012",
    type: "iPSC / Proteomics",
  },
  {
    title: "Therapeutic potential of human induced pluripotent stem cells in experimental stroke",
    authors:
      "Chang D. J., Lee N., Park I. H., Choi C., Jeon I., Kwon J., Oh S. H., Shin D. A., Do J. T., Lee D. R., Lee H., Moon H., Hong K. S., Daley G. Q. and Song J.",
    venue: "Cell Transplantation",
    year: "2013",
    type: "iPSC / Cell Therapy",
  },
  {
    title:
      "Contralaterally transplanted human embryonic stem cell-derived neural precursor cells migrate and improve brain functions in stroke-damaged rats",
    authors:
      "Chang D. J., Oh S. H., Lee N., Choi C., Jeon I., Kim H. S., Shin D. A., Lee S. E., Kim D. and Song J.",
    venue: "Experimental & Molecular Medicine",
    year: "2013",
    type: "Neural Precursor Cells",
  },
  {
    title:
      "Monitoring the differentiation and migration patterns of neural cells derived from human embryonic stem cells using microfluidic culture system",
    authors:
      "Lee N., Park J. W., Kim H. J., Yeon J. H., Kwon J., Ko J. J., Oh S. H., Kim H. S., Kim A., Han B. S., Lee S. C., Jeon N. L. and Song J.",
    venue: "Molecules and Cells",
    year: "2014",
    type: "Neural Differentiation",
  },
];

const news = [
  {
    date: "2026.07",
    title: "대학원생 및 학부연구생 모집 안내",
    description:
      "줄기세포, iPSC, 신경퇴행성질환, 재생의학 연구에 관심 있는 학생들의 지원을 환영합니다.",
  },
];

function renderPublications(showAll = false) {
  publicationList.innerHTML = "";

  publications.forEach((publication, index) => {
    const item = document.createElement("article");
    item.className = "publication-item";

    if (!showAll && index > 2) {
      item.classList.add("hidden");
    }

    item.innerHTML = `
      <h3>${publication.title}</h3>
      <p><strong>Authors:</strong> ${publication.authors}</p>
      <p><strong>Venue:</strong> ${publication.venue}</p>
      <div class="publication-meta">
        <span>${publication.year}</span>
        <span>${publication.type}</span>
      </div>
    `;

    publicationList.appendChild(item);
  });
}

function renderNews() {
  newsList.innerHTML = "";

  news.forEach((item) => {
    const article = document.createElement("article");
    article.className = "news-item";

    article.innerHTML = `
      <div class="news-date">${item.date}</div>
      <div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    `;

    newsList.appendChild(article);
  });
}

function closeMobileMenuWhenClickLink() {
  const navLinks = nav.querySelectorAll("a");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

function init() {
  year.textContent = new Date().getFullYear();

  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  renderPublications(false);
  renderNews();
  closeMobileMenuWhenClickLink();

  let isShowingAll = false;

  showAllPublicationsButton.addEventListener("click", () => {
    isShowingAll = !isShowingAll;
    renderPublications(isShowingAll);
    showAllPublicationsButton.textContent = isShowingAll ? "접기" : "전체 보기";
  });
}

init();