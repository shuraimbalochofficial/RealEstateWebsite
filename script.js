const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.classList.toggle("flex");
});

// Card section

const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".card");
const count = document.getElementById("count");

function showType(type) {
  let shown = 0;

  cards.forEach(function (card) {
    if (card.dataset.type === type) {
      card.classList.remove("hidden");
      shown++;
    } else {
      card.classList.add("hidden");
    }
  });
  count.textContent = shown + " properties";
}

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    tabs.forEach(function (t) {
      t.classList.remove("tab-active");
      t.classList.add("bg-neutral-200", "text-neutral-500");
    });

    tab.classList.add("tab-active");
    tab.classList.remove("bg-neutral-200", "text-neutral-500");

    showType(tab.dataset.type);
  });
});

document.getElementById("clearBtn").addEventListener("click", function () {
  document.querySelectorAll("select").forEach(function (s) {
    s.selectedIndex = 0;
  });

  tabs[0].click();
});

// contact form
document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const msg = document.getElementById("formMsg");

    msg.textContent = `Thank you, ${name}, for your message! We will get back to you soon.`;
    msg.classList.remove("hidden");
    this.reset();
  });

//   Website completed, Just JS not working so use AI and debug it,
// Write readme and ship it
