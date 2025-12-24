let booksRow = document.querySelector(".booksRow");
let arr = booksData;
let form = document.querySelector(".filters");
let modal = document.querySelector(".library-modal__list");
let search = form.search;
let sort = form.filter;
let language_filter = form.language_filter;
let country_filter = form.country_filter;
let from_year = form.from_year;
let to_year = form.to_year;

// search
search.addEventListener("input", () => {
  let newarr = booksData.filter((item) =>
    item.title.toLowerCase().includes(search.value.toLowerCase())
  );
  render(newarr);
});

// filter
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let filtered = booksData.filter(
    (item) =>
      (item.country === country_filter.value ||
        country_filter.value === "All") &&
      (item.language === language_filter.value ||
        language_filter.value === "All") &&
      (item.year > from_year.value || from_year.value == "") &&
      (item.year < to_year.value || to_year.value == "")
  );

  if (sort.value === "a-z") {
    filtered = filtered.sort((a, b) => a.title.localeCompare(b.title));
    render(filtered);
  } else if (sort.value === "pages_count") {
    filtered = filtered.sort((a, b) => a.pages - b.pages);
    render(filtered);
  } else if (sort.value === "year") {
    filtered = filtered.sort((a, b) => a.year - b.year);
    render(filtered);
  } else {
    render(filtered);
  }
  render(filtered);
});
// localStorage
let mode = true;
function myFunction(bookName) {
  console.log(bookName);
  let bookMarkData = JSON.parse(localStorage.getItem("data"))
    ? JSON.parse(localStorage.getItem("data"))
    : [];
  if (bookMarkData.includes(bookName)) {
    bookMarkData = bookMarkData.filter((item) => item != bookName);
  } else {
    bookMarkData.push(bookName);
  }
  localStorage.setItem("data", JSON.stringify(bookMarkData));
  renderBookMarks(bookMarkData);
  render(booksData);
}

function renderBookMarks(arr) {
  modal.innerHTML = null;

  for (let i = 0; i < arr.length; i++) {
    let li = document.createElement("li");
    let p = document.createElement("p");
    let removeBtn = document.createElement("button");
    li.setAttribute(
      "class",
      "list-group-item d-flex justify-content-between align-items-center"
    );
    removeBtn.setAttribute("class", "btn btn-outline border-0");
    p.setAttribute("class", "p-0 m-0");

    p.textContent = arr[i];
    removeBtn.innerHTML = `<lord-icon
    src="https://cdn.lordicon.com/jzinekkv.json"
    trigger="hover"
    colors="primary:#121331,secondary:#16c79e"
    style="width:30px;height:30px">
</lord-icon> `;



    removeBtn.addEventListener("click", () => {
      let bookMarks = JSON.parse(localStorage.getItem("data"));
      bookMarks = bookMarks.filter((item) => item != p.textContent);
      console.log(bookMarks);
      localStorage.setItem("data", JSON.stringify(bookMarks));
      renderBookMarks(bookMarks);
      render(booksData);
    });
    li.append(p, removeBtn);
    modal.append(li);
  }
}

// card
function render(arr) {
  booksRow.innerHTML = null;
  let localData = JSON.parse(localStorage.getItem("data"))
    ? JSON.parse(localStorage.getItem("data"))
    : [];
  for (let i = 0; i < arr.length; i++) {
    let card = document.createElement("div");
    card.setAttribute("class", "books__item col-md-6 col-lg-4 mb-3");
    card.innerHTML = `
     <div class="book card h-100">
          <img class="book__poster card-img-top" src="${
            arr[i].imageLink
          }" alt="Poster of Things Fall Apart">
          <div class="card-body d-flex flex-column">
            <h3 class="book__title card-title mb-1 text-truncate">${
              arr[i].title
            }</h3>
            <h4 class="book__author h6 card-subtitle text-muted mb-3">${
              arr[i].author
            }</h4>
            <ul class="book__info-list list-unstyled">
              <li class="book__info-item book__info-year d-flex mb-1">${
                arr[i].year
              }</li>
              <li class="book__info-item book__info-language d-flex mb-1">${
                arr[i].language
              }</li>
              <li class="book__info-item book__info-country d-flex mb-1">${
                arr[i].country
              }</li>
              <li class="book__info-item book__info-pages d-flex mb-1">${
                arr[i].pages
              }</li>
            </ul>
            <div class="book__bottom d-flex flex-wrap gap-2">
              <a class="book__more-link btn btn-primary d-inline-flex align-items-center" target="_blank"
                href="${arr[i].link}">
                <img class="me-1" src="./img/icon-info.svg" alt="">
                <span>More info</span>
              </a>
              <button onclick="myFunction('${
                arr[i].uniqueId
              }')" class="book__add-library btn btn-primary d-inline-flex align-items-center" type="button"
                data-unique-id="${arr[i].uniqueId}">
                <img class="me-1" style="pointer-events: none;" src="./img/icon-bookmark-add.svg" width="24" height="24"
                  alt="" aria-hidden="true">
                <span style="pointer-events: none;">${
                  localData.includes(arr[i].uniqueId)
                    ? "Remove From library"
                    : "Add To Library"
                }</span>
              </button>
            </div>
          </div>
        </div>`;
    booksRow.append(card);
  }
}
render(arr);
