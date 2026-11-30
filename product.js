const products = [
  {
    id: 1,
    category: "قهوه",
    price: 1195000,
    img: "./imges/b1.webp",
    isAvalible: false,
    name: "قهوه ترک لایت   250گرمی",
  },
  {
    id: 2,
    category: "قهوه",
    price: 1175000,
    img: "./imges/b3.webp",
    isAvalible: true,
    name: "قهوه ترک مدیوم   250گرمی",
  },
  {
    id: 3,
    category: "قهوه",
    price: 1150000,
    img: "./imges/b4.webp",
    isAvalible: true,
    name: "قهوه ترک دارک   250گرمی",
  },
  {
    id: 4,
    category: "ابزار",

    img: "./imges/picher.avif",
    isAvalible: false,
    name: "پیچر 350 میل بدون درجه استیل دسته دار دماغه رنگ مشکی مات",
    price: 1134000,
  },
  {
    id: 5,
    category: "ابزار",

    img: "./imges/phsion.avif",
    isAvalible: true,
    name: "سایفون بلغاری 3 نفره",
    price: 1946000,
  },
  {
    id: 6,
    category: "ابزار",

    img: "./imges/porta.avif",
    isAvalible: true,
    name: "پرتا",
    price: 1134000,
  },
];

const sellsColDiv = document.querySelector("#sells-col");
const categoryAll = document.querySelector("#category-all");
const categoryCoffee = document.querySelector("#category-coffee");
const categoryTools = document.querySelector("#category-tools");
const categoryAvalible = document.querySelector("#category-avalible");
const resultCount = document.querySelector("#result-count");
const resultText = document.querySelector("#result-text");
const maxPrice = document.querySelector("#maxPrice");
const sortProduct = document.querySelector("#sort");
const btnClear = document.querySelector("#btn-clear");
const darkmodeBtn = document.querySelector("#darkmode");
function renderProduct(array) {
  sellsColDiv.innerHTML = "";
  array.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("sells-col-card");
    div.innerHTML = `

     
              <div class="sells-col-card-header">
                <span class="shop-svg">
                  <svg
                    width="15"
                    hight="15"
                    fill=""
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8 22C8.55228 22 9 21.5523 9 21C9 20.4477 8.55228 20 8 20C7.44772 20 7 20.4477 7 21C7 21.5523 7.44772 22 8 22Z"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    ></path>
                    <path
                      d="M19 22C19.5523 22 20 21.5523 20 21C20 20.4477 19.5523 20 19 20C18.4477 20 18 20.4477 18 21C18 21.5523 18.4477 22 19 22Z"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    ></path>
                    <path
                      d="M2.05029 2.05005H4.05029L6.71029 14.4701C6.80787 14.9249 7.06096 15.3316 7.426 15.6199C7.79104 15.9083 8.24519 16.0604 8.71029 16.0501H18.4902C18.9454 16.0494 19.3867 15.8934 19.7413 15.6079C20.0958 15.3225 20.3424 14.9246 20.4403 14.4801L22.0902 7.05005H21"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    ></path>
                    <path
                      d="M9 7H17M13 3V11"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    ></path></svg
                ></span>
                <picture>
                  <img src=${product.img} alt="" class="cells-card-img"
                /></picture>
              </div>

              <h4 class="cells-col-card-lit">${product.name}</h4>
                        <span class="product-avalible"><span class="product-circle"></span>${product.isAvalible ? "موجود" : "ناموجود"}</span>
        

              <div class="cells-col-header-price">
                <span class="cells-col-card-tittle">${product.price.toLocaleString("fa-IR")}</span>
                <p class="cells-col-card-tittle-esprso">تومان</p>
              </div>
            




    `;

    div.setAttribute("data-id", product.id);

    sellsColDiv.appendChild(div);
  });
  resultCount.textContent = array.length;
  if (array.length === 0) {
    resultText.textContent = "محصولی پیدا نشد";
  } else {
    resultText.textContent == "";
  }
}

categoryAll.addEventListener("change", apllyFilter);
categoryCoffee.addEventListener("change", apllyFilter);
categoryTools.addEventListener("change", apllyFilter);
categoryAvalible.addEventListener("change", apllyFilter);
maxPrice.addEventListener("input", apllyFilter);
sortProduct.addEventListener("change", apllyFilter);

btnClear.addEventListener("click", () => {
  categoryAll.checked = false;
  categoryCoffee.checked = false;
  categoryTools.checked = false;
  categoryAvalible.checked = false;
  maxPrice.value = "";
  sortProduct.value = "all";
  renderProduct(products);
});

function apllyFilter() {
  const maxPriceValue = maxPrice.value;
  let machedProducts = products;

  if (categoryCoffee.checked) {
    machedProducts = products.filter((product) => product.category === "قهوه");
  }
  if (categoryTools.checked) {
    machedProducts = products.filter((product) => product.category === "ابزار");
  }
  if (categoryAvalible.checked) {
    machedProducts = machedProducts.filter(
      (product) => product.isAvalible === true,
    );
  }
  if (maxPriceValue !== "") {
   machedProducts =machedProducts.filter((product) => product.price <= Number(maxPriceValue));
  }
  if (sortProduct.value === "price-asc") {
    machedProducts.sort((a, b) => a.price - b.price);
  } else if (sortProduct.value === "price-desc") {
    machedProducts.sort((a, b) => b.price - a.price);
  }

  renderProduct(machedProducts);
}
renderProduct(products);

function saveDarkMode(isDarkMode) {
  localStorage.setItem("darkMode", isDarkMode ? "enable" : "disable");
}

function LoadDarkMode() {
  const darkMode = localStorage.getItem("darkMode");
  if (darkMode === "enable") {
    document.body.classList.add("darkmode");
  } else {
    document.body.classList.remove("darkmode");
  }
}
darkmodeBtn.addEventListener("click", (e) => {
  e.preventDefault()
  document.body.classList.toggle("darkmode");
  const darkMode = document.body.classList.contains("darkmode");
  if(darkMode){
    darkmodeBtn.innerHTML=`<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>`
  }
  else{
darkmodeBtn.innerHTML=`<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path>`
  }
  saveDarkMode(darkMode);
});
window.addEventListener("DOMContentLoaded", () => {
  LoadDarkMode();
});
