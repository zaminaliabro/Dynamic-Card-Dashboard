const localButtons = document.querySelectorAll(".main .card .btn");
const localCounts = {};
const refreshBtn = document.getElementById("refresh-btn");

refreshBtn.addEventListener("click", () => {
  location.reload();
});

localButtons.forEach((btn, index) => {
  localCounts[index] = 0;

  btn.addEventListener("click", () => {
    localCounts[index]++;
    const card = btn.closest(".card");
    const para = card.querySelector("p");
    para.textContent = localCounts[index];
    card.style.backgroundColor = "#d1f0ff";
  });
});

const container = document.getElementById("cards-container");
const apiCounts = {};

fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item, index) => {
      const card = document.createElement("div");
      card.classList.add("card");

      const imgURL = `https://picsum.photos/200/150?random=${index}`;

      card.innerHTML = `
        <img src="${imgURL}" alt="API Image ${index + 1}" />
        <h2>${item.title}</h2>
        <p>0</p>
        <button class="btn">Click Me</button>
      `;

      container.appendChild(card);
      apiCounts[index] = 0;

      const btn = card.querySelector(".btn");
      const para = card.querySelector("p");

      btn.addEventListener("click", () => {
        apiCounts[index]++;
        para.textContent = apiCounts[index];
        card.style.backgroundColor = "#d1f0ff";
      });
    });
  })
  .catch((err) => {
    container.innerHTML = `<p style="color:red; text-align:center;">Error fetching API: ${err}</p>`;
  });
