/* ==========================================================================
   MELORA SWEETS & COFFEE — COMPLETE APPLICATION LOGIC
   - Matched images per dish/coffee name (10 coffees + 20 desserts)
   - 20 full recipes (ingredients, quantities, time, difficulty, steps, decor)
   - 2026 Trending + Sweet of the Day (auto daily + live countdown)
   - Gift Box Designer & Birthday Cake Designer (live preview + pricing)
   - Behind the Kitchen (7 processes, link to recipe view — no fake video)
   - Cart, Promo Codes (WELCOME10, MELORA15), Bonus Club, Delivery Demo
   - Search, Filter, Sort, Favorites, Reviews, FAQ, UZ/RU/EN, Light/Dark
   ========================================================================== */

const FALLBACK_IMAGES = {
  coffee: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  dessert: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
  gift: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
  cake: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
  cafe: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
};

window.handleImgFallback = function (imgEl, kind = "dessert") {
  if (!imgEl || imgEl.dataset.fbApplied) return;
  imgEl.dataset.fbApplied = "1";
  imgEl.src = FALLBACK_IMAGES[kind] || FALLBACK_IMAGES.dessert;
};

// 10 COFFEES
const COFFEES = [
  {
    id: "c1", type: "coffee", subcat: "coffee", tag: "POPULAR", isNew: false, popularity: 96,
    name: "Espresso", price: 22000, size: "35 ml", calories: "5 kcal",
    taste: "Intensiv, shokolad va yengil sitrus notalari bilan.",
    ingredients: "100% Arabika yangi maydalangan don, filtrlangan issiq suv",
    method: "9 bar bosimda 27 soniya davomida ekstraktsiya qilinadi.",
    img: "https://grosche.ca/cdn/shop/files/GR225_5.jpg?v=1736188548"
  },
  {
    id: "c2", type: "coffee", subcat: "coffee", tag: "", isNew: false, popularity: 84,
    name: "Americano", price: 24000, size: "220 ml", calories: "10 kcal",
    taste: "Yumshoq, toza va muvozanatli qora qahva.",
    ingredients: "Qo‘sh espresso shots, issiq yumshoq suv",
    method: "Issiq suv ustiga yangi espresso quyilib, tabiiy crema saqlanadi.",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c3", type: "coffee", subcat: "coffee", tag: "POPULAR", isNew: false, popularity: 97,
    name: "Cappuccino", price: 32000, size: "200 ml", calories: "110 kcal",
    taste: "Kremli sut ko‘pigi va boy qahva uyg‘unligi.",
    ingredients: "Espresso, bug‘langan sut, mikroko‘pik",
    method: "60°C haroratda ko‘piklantirilgan sut espresso bilan birlashtiriladi.",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c4", type: "coffee", subcat: "coffee", tag: "", isNew: false, popularity: 89,
    name: "Caffè Latte", price: 34000, size: "280 ml", calories: "155 kcal",
    taste: "Mayin, shirinroq sutli va nafis qahva ta'mi.",
    ingredients: "Espresso, ko‘p miqdorda bug‘langan sut, nozik latte-art",
    method: "Iliq sut va espresso qatlamlari latte-art bilan bezatiladi.",
    img: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c5", type: "coffee", subcat: "coffee", tag: "NEW", isNew: true, popularity: 91,
    name: "Flat White", price: 35000, size: "180 ml", calories: "105 kcal",
    taste: "Kuchliroq qahva ta'mi va baxmaldek yupqa mikroko‘pik.",
    ingredients: "Ristretto / Double espresso, yupqa mikroko‘pikli sut",
    method: "Qisqa ekstraktsiyali qahvaga silliq mikroko‘pik quyiladi.",
    img: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c6", type: "coffee", subcat: "coffee", tag: "POPULAR", isNew: false, popularity: 93,
    name: "Mocha", price: 38000, size: "280 ml", calories: "240 kcal",
    taste: "Tama-tama shokoladli va shirin qahva lazzati.",
    ingredients: "Espresso, tabiiy kakao/shokolad sousi, bug‘langan sut",
    method: "Eritilgan shokolad espresso va issiq sut bilan aralashtiriladi.",
    img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c7", type: "coffee", subcat: "coffee", tag: "TRENDING", isNew: false, popularity: 95,
    name: "Caramel Macchiato", price: 39000, size: "280 ml", calories: "215 kcal",
    taste: "Kuygan karamel, vanil va mayin qahva.",
    ingredients: "Vanil siropi, bug‘langan sut, espresso, karamel to‘r",
    method: "Sut va vanil ustiga espresso quyilib, karamel naqsh chiziladi.",
    img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c8", type: "coffee", subcat: "coffee", tag: "TRENDING", isNew: true, popularity: 99,
    name: "Spanish Latte", price: 42000, size: "300 ml", calories: "260 kcal",
    taste: "Qaymoqli, shirin quyultirilgan sutli va nihoyatda yoqimli.",
    ingredients: "Espresso, maxsus quyultirilgan sut aralashmasi, sovutilgan/issiq sut",
    method: "Shirin sut bazasi va espresso muvozanatli qilib birlashtiriladi.",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c9", type: "coffee", subcat: "coffee", tag: "NEW", isNew: true, popularity: 90,
    name: "Affogato", price: 40000, size: "150 ml", calories: "225 kcal",
    taste: "Issiq qahva va muzdek vanilli gelato kontrastligi.",
    ingredients: "Vanilli qaymoqli muzqaymoq, yangi qaynatilgan issiq espresso",
    method: "Sovuq muzqaymoq shariga issiq espresso quyib darhol tortiladi.",
    img: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c10", type: "coffee", subcat: "coffee", tag: "POPULAR", isNew: false, popularity: 94,
    name: "Iced Latte", price: 36000, size: "340 ml", calories: "130 kcal",
    taste: "Tetiklantiruvchi, sovuq va yumshoq sutli qahva.",
    ingredients: "Muz bo‘laklari, sovuq sut, espresso",
    method: "Muz va sovuq sut ustiga yangi espresso quyiladi.",
    img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80"
  }
];

// 20 DESSERTS WITH MATCHED IMAGES & FULL RECIPES
const DESSERTS = [
  {
    id: "d1", type: "dessert", subcat: "mousse", tag: "TRENDING", isNew: true, popularity: 99,
    name: "Strawberry Mousse", price: 46000, weight: "140 g", calories: "290 kcal", prepTime: "35 min (sovutish bilan 3 soat)",
    taste: "Yangi qulupnayning tabiiy nordon-shirin va mayin krem ta'mi.",
    ingredients: "Yangi qulupnay, qaymoq (33%), oq shokolad, jelatin/agar, vanil biskvit",
    method: "Qulupnay pyuresi issiq qaymoq va oq shokolad bilan birlashtirilib, ko‘pirtirilgan qaymoq qo‘shiladi va qolipda muzlatiladi.",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Qulupnay — 250 g", "Qaymoq 33% — 300 ml", "Oq shokolad — 80 g", "Shakar upasi — 60 g", "Jelatin — 8 g"],
      steps: ["Qulupnayni maydalab, shakar bilan 3 daqiqa qizdiring va pyure holiga keltiring.", "Ivigan jelatinni issiq pyurega qo‘shib eriting, so‘ng oq shokoladni aralashtiring.", "Sovutilgan qaymoqni ko‘pirtirib, qulupnayli asosga ehtiyotkorlik bilan qo‘shing.", "Qoliplarga solib, kamida 3 soat sovitkichda ushlang."],
      decor: "Yangi kesilgan qulupnay, oq shokolad parchalari va yalpiz bargi bilan bezaladi."
    }
  },
  {
    id: "d2", type: "dessert", subcat: "mousse", tag: "TRENDING", isNew: true, popularity: 96,
    name: "Mango Mousse", price: 48000, weight: "145 g", calories: "310 kcal", prepTime: "30 min (sovutish 3 soat)",
    taste: "Tropik pishgan mango va yengil qaymoqli muss.",
    ingredients: "Mango pyuresi, qaymoq, kokos/oq shokolad, bodomli asos",
    method: "Mango pyuresi, yumshoq muss va mayda bodomli asos qatlamlab quyiladi.",
    img: "https://www.sugarsaltmagic.com/wp-content/uploads/2022/11/Mango-Mousse-8FEAT.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Mango pyuresi — 240 g", "Qaymoq 33% — 260 ml", "Shakar — 50 g", "Jelatin — 7 g", "Bodom unidan korj — 90 g"],
      steps: ["Bodomli asosni pishirib, qolip tubiga joylang.", "Mango pyuresini isitib, erigan jelatin bilan aralashtiring.", "Ko‘pirtirilgan qaymoqni qo‘shib, qolipga quying va soviting."],
      decor: "Mango kubiklari va marakuya urug‘lari bilan bezatiladi."
    }
  },
  {
    id: "d3", type: "dessert", subcat: "mousse", tag: "NEW", isNew: true, popularity: 92,
    name: "Raspberry Mousse", price: 47000, weight: "140 g", calories: "285 kcal", prepTime: "35 min",
    taste: "Xushbo‘y malina va nozik shokoladli muss.",
    ingredients: "Malina, mascarpone / qaymoq, shakar, kakao biskvit",
    method: "Malina pyuresi qaymoqli muss bilan birlashtirilib, shokolad korj ustiga quyiladi.",
    img: "http://kitchenconfidante.com/wp-content/uploads/2014/02/Raspberry-Mousse-www.kitchenconfidante.com-3-2.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Malina — 220 g", "Qaymoq — 280 ml", "Shakar upasi — 65 g", "Jelatin — 8 g", "Kakao biskvit — 80 g"],
      steps: ["Malinani ezib, urug‘larini suzib oling.", "Qaymoqni ko‘pirtirib, malina va jelatin aralashmasi bilan qo‘shing.", "Sovitkichda 3 soat tindiring."],
      decor: "Butun malina rezavorlari va shakar kukuni bilan bezang."
    }
  },
  {
    id: "d4", type: "dessert", subcat: "mochi", tag: "TRENDING", isNew: false, popularity: 97,
    name: "Matcha Mochi", price: 34000, weight: "110 g (2 dona)", calories: "210 kcal", prepTime: "25 min",
    taste: "Yapon matcha choyining yengil achchiq-shirin va sovuq qaymoqli ta'mi.",
    ingredients: "Mochiko guruch uni, matcha kukuni, shakar, qaymoq/mascarpone, makkajo‘xori kraxmali",
    method: "Mochiko va matcha xamiri bug‘da pishirilib, sovutilgan qaymoqli ichlikka o‘raladi.",
    img: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?auto=format&fit=crop&w=800&q=80",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Mochiko uni — 120 g", "Matcha kukuni — 10 g", "Shakar — 45 g", "Suv — 160 ml", "Qaymoqli nachinka — 120 g"],
      steps: ["Mochiko, matcha, shakar va suvni silliq aralashtirib, bug‘da 12 daqiqa pishiring.", "Kraxmal sepilgan yuzaga yoyib, ozgina soviting.", "Markaziga sovutilgan kremni qo‘yib, tugun qilib yoping."],
      decor: "Yengil matcha kukuni sepib, nafis likopchada tortiladi."
    }
  },
  {
    id: "d5", type: "dessert", subcat: "mochi", tag: "POPULAR", isNew: false, popularity: 95,
    name: "Strawberry Mochi", price: 35000, weight: "115 g (2 dona)", calories: "220 kcal", prepTime: "25 min",
    taste: "Yangi qulupnay va yumshoq cho‘ziluvchan guruchli qobiq.",
    ingredients: "Mochiko uni, yangi qulupnay, shakar, qaymoqli krem, kraxmal",
    method: "Yumshoq guruch xamiri tayyorlanib, ichiga qaymoq va qulupnay joylashtiriladi.",
    img: "https://www.rainbownourishments.com/wp-content/uploads/2023/06/vegan-strawberry-mochi-ice-cream-1.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Mochiko uni — 120 g", "Suv — 160 ml", "Shakar — 40 g", "Qulupnay — 6 dona", "Krem — 100 g"],
      steps: ["Guruch xamirini bug‘lab pishiring va shaffof holga keltiring.", "Kraxmal yordamida yoyib, ichiga krem va qulupnay qo‘ying.", "Chetlarini chiroyli birlashtiring."],
      decor: "Pushti kokos kukuni yoki yengil krem chizig‘i bilan bezaladi."
    }
  },
  {
    id: "d6", type: "dessert", subcat: "mochi", tag: "POPULAR", isNew: false, popularity: 93,
    name: "Chocolate Mochi", price: 34000, weight: "110 g (2 dona)", calories: "235 kcal", prepTime: "25 min",
    taste: "Boy shokoladli ganache ichligi va elastik mochi qobig‘i.",
    ingredients: "Mochiko uni, kakao, qora shokolad, qaymoq, sariyog‘",
    method: "Shokoladli ganache tayyorlab sovutiladi, so‘ng kakao mochi xamiriga o‘raladi.",
    img: "https://zhangcatherine.com/wp-content/uploads/2023/02/P2120026.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Qora shokolad — 100 g", "Qaymoq — 70 ml", "Mochiko uni — 120 g", "Kakao — 15 g", "Shakar — 40 g"],
      steps: ["Shokolad va issiq qaymoqdan ganache tayyorlab soviting.", "Mochiko va kakaodan xamir qorib, bug‘da pishiring.", "Ganache sharlarini ichiga solib o‘rang."],
      decor: "Kakao kukuni va oltin kukun sepiladi."
    }
  },
  {
    id: "d7", type: "dessert", subcat: "cake", tag: "TRENDING", isNew: true, popularity: 100,
    name: "Dubai Chocolate", price: 78000, weight: "180 g", calories: "540 kcal", prepTime: "45 min",
    taste: "Qarsildoq qovurilgan kunafa, quyuq pista va sutli shokolad.",
    ingredients: "Belgiya sutli shokoladi, kunafa xamiri, tabiiy pista pastasi, tahini, sariyog‘",
    method: "Sariyog‘da qovurilgan kunafa pista pastasi bilan aralashtirilib, shokolad qolipga solinadi.",
    img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Sutli shokolad — 250 g", "Kunafa xamiri — 110 g", "Pista pastasi — 100 g", "Sariyog‘ — 30 g", "Maydalangan pista — 25 g"],
      steps: ["Qolipga eritilgan shokolad surtib, muzlatkichda qotiring.", "Kunafani sariyog‘da qovurib, pista pastasi bilan aralashtiring.", "Qatlamni solib, ustini shokolad bilan yoping."],
      decor: "Yashil pista bo‘laklari va shokolad chiziqlari bilan bezatiladi."
    }
  },
  {
    id: "d8", type: "dessert", subcat: "pastry", tag: "TRENDING", isNew: true, popularity: 98,
    name: "Pistachio Kunafa", price: 64000, weight: "165 g", calories: "480 kcal", prepTime: "40 min",
    taste: "Xushbo‘y pista, qaymoq va oltin rang qarsildoq kunafa.",
    ingredients: "Kunafa tolalari, pista, qaymoq, sariyog‘, asal/sharbat",
    method: "Kunafa tolalari sariyog‘ bilan yog‘lanib, pista qatlami bilan tilla rang bo‘lguncha pishiriladi.",
    img: "https://patissland.fr/cdn/shop/articles/20260615114007-kunafa-20pistache_3224b1f7-6285-4a8f-b0a2-25fbc3d7896f.png?v=1785591999",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Kunafa — 180 g", "Pista — 110 g", "Sariyog‘ — 60 g", "Qaymoqli krem — 120 g", "Yengil sharbat — 60 ml"],
      steps: ["Kunafani sariyog‘da aralashtirib, yarmini qolipga bosing.", "Pista va krem qatlamini solib, qolgan kunafa bilan yoping.", "190°C da 20–25 daqiqa pishirib, sovuq sharbat quying."],
      decor: "Maydalangan pista va atirgul yaproqlari bilan bezaladi."
    }
  },
  {
    id: "d9", type: "dessert", subcat: "cheesecake", tag: "TRENDING", isNew: false, popularity: 97,
    name: "Basque Burnt Cheesecake", price: 52000, weight: "150 g", calories: "410 kcal", prepTime: "50 min",
    taste: "Karamellashgan qobiqli va ichi nihoyatda kremli pishloqli tort.",
    ingredients: "Tvorogli pishloq (cream cheese), qaymoq, tuxum, shakar, un, vanil",
    method: "Yuqori haroratda qisqa vaqt pishirilib, usti qoraygan, ichi esa yumshoq holatda saqlanadi.",
    img: "https://spanishsabores.com/wp-content/uploads/2020/05/DSC08145.jpg",
    recipe: {
      difficulty: "Oson–O‘rta",
      ingredientsList: ["Cream cheese — 400 g", "Shakar — 130 g", "Tuxum — 3 dona", "Qaymoq 33% — 200 ml", "Un — 15 g"],
      steps: ["Pishloq va shakarni silliq bo‘lguncha aralashtiring.", "Tuxumlarni bitta-bitta qo‘shing, keyin qaymoq va unni kiriting.", "220°C da 35–40 daqiqa pishirib, to‘liq soviting."],
      decor: "Tabiiy karamellashgan ustki qismi o‘zi asosiy bezak hisoblanadi."
    }
  },
  {
    id: "d10", type: "dessert", subcat: "cheesecake", tag: "POPULAR", isNew: false, popularity: 91,
    name: "Japanese Cotton Cheesecake", price: 49000, weight: "145 g", calories: "275 kcal", prepTime: "65 min",
    taste: "Bulutdek yengil, titraydigan va kam shirin yapon chizkeyki.",
    ingredients: "Cream cheese, sariyog‘, sut, tuxum sarig‘i va oqi, shakar, makkajo‘xori kraxmali",
    method: "Ko‘pirtirilgan tuxum oqi qo‘shilib, suv hammomida mayin qilib pishiriladi.",
    img: "https://www.foodelicacy.com/wp-content/uploads/2023/10/japanese-cotton-cheesecake-whole-cut-1B.jpg",
    recipe: {
      difficulty: "Murakkab",
      ingredientsList: ["Cream cheese — 200 g", "Sariyog‘ — 40 g", "Sut — 80 ml", "Tuxum — 4 dona", "Kraxmal — 25 g", "Shakar — 80 g"],
      steps: ["Pishloq, sariyog‘ va sutni issiqda silliqlang, sarig‘lar va kraxmal qo‘shing.", "Tuxum oqini shakar bilan ko‘pirtirib, xamirga ehtiyotkorlik bilan qo‘shing.", "Suv hammomida 150°C da ~55 daqiqa pishiring."],
      decor: "Yengil shakar upasi yoki meva bo‘laklari bilan bezaladi."
    }
  },
  {
    id: "d11", type: "dessert", subcat: "cake", tag: "POPULAR", isNew: false, popularity: 95,
    name: "Tiramisu", price: 45000, weight: "155 g", calories: "360 kcal", prepTime: "30 min (tindirish 4 soat)",
    taste: "Espresso, mascarpone va achchiq kakao klassik italyan muvozanati.",
    ingredients: "Mascarpone pishlog‘i, savoiardi pechenyesi, espresso, tuxum sarig‘i, shakar, kakao",
    method: "Qahvaga botirilgan savoiardi va mascarpone kremi qatlamlab teriladi.",
    img: "https://fuzzandbuzz.com/wp-content/uploads/2020/08/10-minutes-Tiramisu-sliced-720x720.jpg",
    recipe: {
      difficulty: "Oson–O‘rta",
      ingredientsList: ["Mascarpone — 250 g", "Savoiardi — 160 g", "Espresso — 150 ml", "Tuxum sarig‘i — 3 dona", "Shakar — 70 g", "Kakao — 20 g"],
      steps: ["Sarig‘ va shakarni ko‘pirtirib, mascarpone bilan birlashtiring.", "Savoiardini qahvaga bir zum botirib, idishga tering.", "Krem qatlami bilan yopib, 4 soat soviting."],
      decor: "Ustiga elakdan o‘tkazilgan achchiq kakao sepiladi."
    }
  },
  {
    id: "d12", type: "dessert", subcat: "cake", tag: "POPULAR", isNew: false, popularity: 92,
    name: "Strawberry Shortcake", price: 44000, weight: "150 g", calories: "320 kcal", prepTime: "45 min",
    taste: "Yumshoq shifon biskvit, yangi qulupnay va yengil qaymoqli krem.",
    ingredients: "Biskvit un, tuxum, shakar, qaymoq, yangi qulupnay",
    method: "Havo kabi yumshoq biskvit qatlamlari orasiga qaymoq va qulupnay solinadi.",
    img: "https://www.okonomikitchen.com/wp-content/uploads/2025/07/japanese-strawberry-shortcake-ichigo-shortcake-recipe.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Un — 120 g", "Tuxum — 4 dona", "Shakar — 110 g", "Qaymoq — 300 ml", "Qulupnay — 200 g"],
      steps: ["Biskvit pishirib soviting va 2 qatlamga bo‘ling.", "Qaymoqni ko‘pirtirib, tilimlangan qulupnay bilan qatlamlarga surting.", "Ustini tekislab bezang."],
      decor: "Yangi qulupnay yarimlari va yalpiz bilan bezatiladi."
    }
  },
  {
    id: "d13", type: "dessert", subcat: "cake", tag: "TRENDING", isNew: false, popularity: 94,
    name: "Lotus Biscoff Cake", price: 47000, weight: "155 g", calories: "395 kcal", prepTime: "40 min",
    taste: "Dolchin va karamelli Biscoff biskviti hamda yumshoq krem.",
    ingredients: "Lotus Biscoff pastasi va pechenyesi, cream cheese, qaymoq, biskvit",
    method: "Karamelli biskvit va Biscoff kremi qatlamlab yig‘iladi.",
    img: "https://www.cakesandbakes.co.uk/files/10000/lotus-biscoff-cake-slice-1777895093.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Lotus Biscoff pastasi — 150 g", "Lotus pechenye — 100 g", "Cream cheese — 200 g", "Qaymoq — 200 ml", "Biskvit asosi — 120 g"],
      steps: ["Pishloq, qaymoq va eritilgan Lotus pastasini silliq kremga keltiring.", "Biskvit qatlamlari orasiga krem va maydalangan pechenye soling.", "Sovitkichda 2 soat ushlang."],
      decor: "Butun Biscoff pechenyesi va eritilgan pasta chizig‘i bilan bezaladi."
    }
  },
  {
    id: "d14", type: "dessert", subcat: "pastry", tag: "POPULAR", isNew: false, popularity: 90,
    name: "Macarons", price: 38000, weight: "105 g (3 dona)", calories: "245 kcal", prepTime: "55 min",
    taste: "Silliq bodom qobig‘i, yengil yubka va shirin-mevali nachinka.",
    ingredients: "Bodom uni, shakar upasi, tuxum oqi, shakar, ganash/mevali krem",
    method: "Macaronage texnikasida xamir tayyorlanib, pechda pishiriladi va krem bilan birlashtiriladi.",
    img: "https://stylesweet.com/wp-content/uploads/2023/01/Pastelmacarons_featured.jpg",
    recipe: {
      difficulty: "Murakkab",
      ingredientsList: ["Bodom uni — 110 g", "Shakar upasi — 110 g", "Tuxum oqi — 80 g", "Shakar — 90 g", "Nachinka kremi — 120 g"],
      steps: ["Bodom uni va shakar upasini elang; oqni shakar bilan ko‘pirtiring.", "Xamirni lenta shaklida tushguncha aralashtirib, quritib, 150°C da 13 daqiqa pishiring.", "Sovigach ikkita qobiq orasiga krem qo‘ying."],
      decor: "Pastel rangli qobiqlar va yengil oltin nuqtalar bilan bezaladi."
    }
  },
  {
    id: "d15", type: "dessert", subcat: "pastry", tag: "", isNew: false, popularity: 85,
    name: "Éclair", price: 32000, weight: "110 g", calories: "270 kcal", prepTime: "45 min",
    taste: "Bo‘shliqli choux xamiri, vanilli patissière kremi va shokolad glazuri.",
    ingredients: "Suv, sariyog‘, un, tuxum, sut, tuxum sarig‘i, shokolad",
    method: "Choux xamiri pishirilib, ichi krem bilan to‘ldiriladi va shokoladga botiriladi.",
    img: "https://sallysbakingaddiction.com/wp-content/uploads/2018/09/eclairs-pastry-cream.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Suv — 125 ml", "Sariyog‘ — 50 g", "Un — 75 g", "Tuxum — 2 dona", "Krem patissière — 180 g", "Shokolad — 80 g"],
      steps: ["Suv va sariyog‘ni qaynatib un qo‘shing, sovigach tuxumlarni kiriting.", "Uzunchoq shaklda 185°C da 28 daqiqa pishiring.", "Ichini krem bilan to‘ldirib, ustini shokoladlang."],
      decor: "Silliq shokolad glazuri va nozik chiziqlar bilan bezaladi."
    }
  },
  {
    id: "d16", type: "dessert", subcat: "pastry", tag: "NEW", isNew: true, popularity: 88,
    name: "Choux Cream", price: 33000, weight: "115 g (2 dona)", calories: "260 kcal", prepTime: "45 min",
    taste: "Qarsildoq craquelin qobig‘i va sovuq vanilli qaymoq.",
    ingredients: "Choux xamiri, shakarli craquelin qatlami, vanilli krem",
    method: "Craquelin ustiga choux xamiri qo‘yilib pishiriladi va ichiga krem quyiladi.",
    img: "https://preppykitchen.com/wp-content/uploads/2017/09/Cream-Puff-Recipe.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Choux xamiri — 150 g", "Craquelin (sariyog‘, shakar, un) — 60 g", "Vanilli krem — 160 g"],
      steps: ["Craquelinni yupqa yoyib, muzlatkichda qotiring.", "Choux ustiga qo‘yib pishiring.", "Sovigach vanilli krem bilan to‘ldiring."],
      decor: "Qarsildoq qobiq va shakar kukuni bilan bezatiladi."
    }
  },
  {
    id: "d17", type: "dessert", subcat: "pastry", tag: "NEW", isNew: true, popularity: 91,
    name: "Croissant Pudding", price: 41000, weight: "160 g", calories: "380 kcal", prepTime: "40 min",
    taste: "Qatlamli kruassan, vanilli custard va yengil karamel.",
    ingredients: "Kruassan, tuxum, sut, shakar, vanil, mayiz/rezavor",
    method: "Bo‘laklangan kruassan custard aralashmasiga shimdirilib, pechda pishiriladi.",
    img: "https://thesweetoccasion.com/wp-content/uploads/2024/03/Croissant-Bread-Pudding-7.jpg",
    recipe: {
      difficulty: "Oson",
      ingredientsList: ["Kruassan — 2 dona", "Sut — 220 ml", "Tuxum — 2 dona", "Shakar — 55 g", "Vanil — 1 choy qoshiq"],
      steps: ["Kruassanlarni bo‘laklab idishga tering.", "Sut, tuxum va shakarni ko‘pirtirib, ustiga quying.", "180°C da 25 daqiqa pishiring."],
      decor: "Karamel sousi va shakar kukuni bilan bezatiladi."
    }
  },
  {
    id: "d18", type: "dessert", subcat: "mousse", tag: "", isNew: false, popularity: 86,
    name: "Panna Cotta", price: 36000, weight: "135 g", calories: "255 kcal", prepTime: "25 min (sovutish 3 soat)",
    taste: "Nozik vanilli italyan qaymoq deserti va rezavorli sous.",
    ingredients: "Qaymoq, sut, shakar, vanil, jelatin, rezavor sous",
    method: "Vanilli qaymoq aralashmasi qolipga quyilib sovitiladi va meva sousi bilan beriladi.",
    img: "https://theguthealthdoctor.com/wp-content/uploads/2021/12/Panna-Cotta-10.jpg",
    recipe: {
      difficulty: "Oson",
      ingredientsList: ["Qaymoq — 250 ml", "Sut — 100 ml", "Shakar — 60 g", "Jelatin — 7 g", "Rezavor sous — 60 g"],
      steps: ["Qaymoq, sut va shakarni qizdirib, erigan jelatin qo‘shing.", "Idishlarga quyib, 3 soat soviting.", "Ustiga meva sousi quying."],
      decor: "Yangi rezavorlar va yalpiz bargi bilan bezaladi."
    }
  },
  {
    id: "d19", type: "dessert", subcat: "cake", tag: "POPULAR", isNew: false, popularity: 94,
    name: "Mini Bento Cake", price: 58000, weight: "260 g", calories: "520 kcal", prepTime: "55 min",
    taste: "Shaxsiy bayram uchun nafis krem-chizli mini tort.",
    ingredients: "Biskvit, cream cheese kremi, meva/karamel ichlik, oziq-ovqat bo‘yoqlari",
    method: "Kichik o‘lchamli korjlar krem bilan yig‘ilib, bento qutisiga joylashtiriladi.",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Biskvit — 180 g", "Cream cheese — 180 g", "Qaymoq — 100 ml", "Shakar upasi — 60 g", "Ichlik (rezavor/karamel) — 50 g"],
      steps: ["Biskvitni 2–3 qatlamga kesib, ichlik va krem bilan yig‘ing.", "Tashqi qismini silliq krem bilan tekislang.", "Bento qutisiga joylashtiring."],
      decor: "Nafis yozuv, mayda gullar yoki silliq pastel bezak bilan bezaladi."
    }
  },
  {
    id: "d20", type: "dessert", subcat: "cake", tag: "NEW", isNew: true, popularity: 93,
    name: "Strawberry Chocolate Tart", price: 43000, weight: "145 g", calories: "350 kcal", prepTime: "45 min",
    taste: "Qarsildoq qumli savat, shokolad ganashi va yangi qulupnay.",
    ingredients: "Qumli xamir (sablé), qora/sutli shokolad, qaymoq, qulupnay",
    method: "Pishirilgan savatga shokolad ganashi quyilib, qulupnay bilan bezaladi.",
    img: "https://bluejeanchef.com/uploads/2023/01/Chocolate-Strawberry-Tart-1280-8344-819x1024.jpg",
    recipe: {
      difficulty: "O‘rta",
      ingredientsList: ["Un — 130 g", "Sariyog‘ — 75 g", "Shakar upasi — 45 g", "Shokolad — 110 g", "Qaymoq — 90 ml", "Qulupnay — 150 g"],
      steps: ["Sablé xamirini pishirib soviting.", "Issiq qaymoq va shokoladdan ganache tayyorlab, savatga quying.", "Qulupnaylarni terib, qotiring."],
      decor: "Yaltiroq qulupnay tilimlari va kakao kukuni bilan bezatiladi."
    }
  }
];

const ALL_PRODUCTS = [...COFFEES, ...DESSERTS];

// 7 BEHIND THE KITCHEN PROCESSES (No fake video player; link to recipe view)
const KITCHEN_PROCESSES = [
  {
    id: "d7",
    title: "Dubai Chocolate tayyorlash",
    img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80",
    summary: "Shokolad qobig‘ini temperatsiyalash va pista-kunafa ichligini tayyorlash.",
    ingredients: "Sutli shokolad, kunafa, pista pastasi, sariyog‘",
    steps: ["Qolipga shokolad qatlami qo‘yiladi.", "Qovurilgan kunafa pista pastasi bilan aralashtiriladi.", "Shokolad bilan muhrlanib sovitiladi."]
  },
  {
    id: "d1",
    title: "Strawberry Mousse tayyorlash",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
    summary: "Tabiiy qulupnay pyuresi va ko‘pirtirilgan qaymoqdan havo kabi muss tayyorlash.",
    ingredients: "Qulupnay, qaymoq, oq shokolad, jelatin",
    steps: ["Meva pyuresi tayyorlanadi.", "Qaymoq va shokolad bilan uyg‘unlashtiriladi.", "Sovitkichda qotiriladi."]
  },
  {
    id: "d4",
    title: "Mochi tayyorlash",
    img: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?auto=format&fit=crop&w=800&q=80",
    summary: "Yapon uslubida guruch xamirini bug‘lash va mayin ichlikka o‘rash.",
    ingredients: "Mochiko uni, matcha/qulupnay/kakao, krem",
    steps: ["Xamir bug‘da pishiriladi.", "Kraxmalda yoyiladi.", "Krem bilan tugiladi."]
  },
  {
    id: "d9",
    title: "Cheesecake tayyorlash",
    img: "https://spanishsabores.com/wp-content/uploads/2020/05/DSC08145.jpg",
    summary: "Basque Burnt Cheesecake uchun pishloqli asosni pishirish.",
    ingredients: "Cream cheese, qaymoq, tuxum, shakar, un",
    steps: ["Pishloqli massa silliqlanadi.", "Yuqori haroratda pishiriladi.", "Tabiiy karamel qobig‘i hosil bo‘ladi."]
  },
  {
    id: "d14",
    title: "Macaron tayyorlash",
    img: "https://stylesweet.com/wp-content/uploads/2023/01/Pastelmacarons_featured.jpg",
    summary: "Bodom uni va shakar upasi bilan silliq qobiqli makaronlar pishirish.",
    ingredients: "Bodom uni, shakar upasi, tuxum oqi, ichki krem",
    steps: ["Xamir ehtiyotkorlik bilan aralashtiriladi.", "Pechda pishiriladi.", "Krem bilan birlashtiriladi."]
  },
  {
    id: "d19",
    title: "Tort bezash jarayoni",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    summary: "Korjlar orasiga krem surtish va tashqi qoplamani tekislash.",
    ingredients: "Biskvit, krem-chiz, meva yoki shokolad bezaklari",
    steps: ["Qatlamlar yig‘iladi.", "Krem bilan silliq qoplama qilinadi.", "Nafis bezaklar qo‘yiladi."]
  },
  {
    id: "c1",
    title: "Qahva tayyorlash jarayoni",
    img: "https://grosche.ca/cdn/shop/files/GR225_5.jpg?v=1736188548",
    summary: "Arabika donlarini maydalash, espresso ekstraktsiyasi va sut ko‘pirtirish.",
    ingredients: "Arabika donlari, filtrlangan suv, sut",
    steps: ["Donlar yangi maydalanadi.", "Espresso olinadi.", "Sut ko‘pirtirilib, ichimlikka qo‘shiladi."]
  }
];

const FAQ_ITEMS = [
  { q: "Buyurtmalar qanday yetkazib beriladi?", a: "Toshkent ichida kuryer orqali (demo rejimda holatlar lokal kuzatiladi). Haqiqiy to‘lov va server bazasi hali ulanmagan." },
  { q: "Promo-kodlar qanday ishlaydi?", a: "Savatchada WELCOME10 (10% chegirma) yoki MELORA15 (15% chegirma) kodini kiriting. Demo rejimda LocalStorage’da hisoblanadi." },
  { q: "Gift Box va Cake Designer narxi qanday hisoblanadi?", a: "Tanlangan hajm, ichidagi mahsulotlar yoki tort o‘lchami va bezaklar asosida avtomatik hisoblanadi." },
  { q: "Retseptlarni qayerdan ko‘rish mumkin?", a: "‘Retseptlar’ bo‘limida barcha 20 ta shirinlik retsepti mavjud, shuningdek har bir shirinlik kartasidan to‘g‘ridan-to‘g‘ri ochiladi." }
];

const DEFAULT_REVIEWS = [
  { name: "Madina (Demo sharh)", rating: 5, date: "2026-12-01", text: "Strawberry Mousse va Spanish Latte juda yoqdi! (Namuna sharh)" },
  { name: "Jasur (Demo sharh)", rating: 5, date: "2026-12-05", text: "Dubai Chocolate va Basque Cheesecake a’lo darajada. (Namuna sharh)" }
];

const I18N = {
  uz: {
    nav_home: "Bosh sahifa", nav_coffee: "Qahvalar", nav_desserts: "Shirinliklar", nav_trending: "Trendlar",
    nav_recipes: "Retseptlar", nav_giftbox: "Gift Box", nav_cake: "Cake Designer", nav_kitchen: "Behind the Kitchen",
    nav_sotd: "Sweet of the Day", nav_about: "Biz haqimizda", nav_delivery: "Yetkazib berish", nav_contact: "Aloqa",
    hero_1_desc: "Havo kabi yengil qulupnayli muss, oq shokolad jilosi va yumshoq biskvit uyg‘unligi. Sweet moments, beautiful memories.",
    hero_2_desc: "Qarsildoq qovurilgan kunafa, tabiiy pista pastasi va Belgiya sutli shokoladi bilan to‘ldirilgan eksklyuziv plitka.",
    hero_3_desc: "Yangi qovurilgan arabika donlaridan tayyorlangan 10 xil nafis qahva — Espresso’dan Spanish Latte va Affogato’gacha.",
    hero_4_desc: "Mayin guruch xamirli Matcha, Strawberry va Chocolate mochi — har bir bo‘lagida nafis muvozanat.",
    hero_5_desc: "Basque Burnt Cheesecake, Tiramisu, Pistachio Kunafa va Mini Bento tortlar maxsus qutilarda.",
    btn_explore_desserts: "Shirinliklarni ko‘rish", btn_build_gift: "Gift Box yaratish", btn_view_trending: "Trendlarni ko‘rish",
    btn_sweet_day: "Kunning shirinligi", btn_view_coffee: "Qahva menyusi", btn_cake_studio: "Cake Designer", btn_open_recipes: "Retseptlar",
    trending_title: "2026 Trending Desserts", trending_sub: "Eng ko‘p izlanayotgan va sevimli shirinliklarimiz — NEW, TRENDING va POPULAR belgilarida.",
    coffee_title: "Coffee Collection — 10 ta Qahva", coffee_sub: "Har bir qahvaning tarkibi, hajmi, ta'mi, kaloriyasi va tayyorlanish usuli ko‘rsatilgan.",
    desserts_title: "Dessert Collection — 20 ta Shirinlik", desserts_sub: "Qidiruv, kategoriya, narx, mashhurlik va yangi mahsulotlar bo‘yicha filtrlash va saralash.",
    search_placeholder: "Qahva, shirinlik yoki retsept qidiring...",
    recipes_title: "Retseptlar — 20 ta Shirinlik", recipes_sub: "Har bir shirinlik uchun batafsil masalliqlar, miqdor, tayyorlash vaqti, murakkablik, bosqichlar va bezash usuli.",
    gift_title: "Shaxsiy Sovg‘a Qutisini Yarating", gift_sub: "Quti hajmi, rangi, lenta, ichidagi shirinlik/qahva va tabriknomani tanlang — preview va narx real vaqtda yangilanadi.",
    cake_title: "Birthday Cake Designer — O‘z Tortingni Yarat", cake_sub: "Tort hajmi, ta'mi, rangi, krem rangi, bezaklar, mevalar, shamlar, yozuv va sanani tanlang.",
    kitchen_title: "Behind the Kitchen — Oshxonamiz Sirlari", kitchen_sub: "Tayyorlanish bosqichlari va masalliqlar. Video mavjud bo‘lmaganda haqiqiy rasmli retsept sahifasiga o‘ting.",
    bonus_title: "MELORA BONUS CLUB", bonus_sub: "Promo-kodlar (WELCOME10 — 10%, MELORA15 — 15%) va bonus ballar demo rejimda LocalStorage’da saqlanadi.",
    delivery_title: "Yetkazib Berish va Buyurtmalar", delivery_sub: "Buyurtma holatlari (1. Qabul qilindi → 2. Tayyorlanmoqda → 3. Kuryerga topshirildi → 4. Yetkazib berildi) lokal demo rejimda ishlaydi.",
    reviews_title: "Mijozlar Sharhlari", reviews_sub: "Quyidagi sharhlar namuna (demo) ko‘rinishida keltirilgan; o‘z sharhingizni ham qoldirishingiz mumkin.",
    about_title: "MELORA Haqimizda", contact_title: "Aloqa", fav_title: "Sevimlilar", cart_title: "Savatcha va Buyurtma (Demo)"
  },
  ru: {
    nav_home: "Главная", nav_coffee: "Кофе", nav_desserts: "Десерты", nav_trending: "Тренды",
    nav_recipes: "Рецепты", nav_giftbox: "Gift Box", nav_cake: "Cake Designer", nav_kitchen: "Behind the Kitchen",
    nav_sotd: "Sweet of the Day", nav_about: "О нас", nav_delivery: "Доставка", nav_contact: "Контакты",
    hero_1_desc: "Воздушный клубничный мусс, белый шоколад и нежный бисквит. Sweet moments, beautiful memories.",
    hero_2_desc: "Хрустящее катаифи, фисташковая паста и молочный шоколад в фирменной плитке.",
    hero_3_desc: "10 видов кофе из свежеобжаренной арабики — от Espresso до Spanish Latte и Affogato.",
    hero_4_desc: "Нежное рисовое тесто моти с матча, клубникой и шоколадом.",
    hero_5_desc: "Basque Burnt Cheesecake, Tiramisu, Pistachio Kunafa и Mini Bento торты.",
    btn_explore_desserts: "Смотреть десерты", btn_build_gift: "Создать Gift Box", btn_view_trending: "Смотреть тренды",
    btn_sweet_day: "Десерт дня", btn_view_coffee: "Кофейное меню", btn_cake_studio: "Cake Designer", btn_open_recipes: "Рецепты",
    trending_title: "2026 Trending Desserts", trending_sub: "Самые популярные десерты с метками NEW, TRENDING и POPULAR.",
    coffee_title: "Coffee Collection — 10 видов кофе", coffee_sub: "Состав, объем, вкус, калории и способ приготовления каждого напитка.",
    desserts_title: "Dessert Collection — 20 десертов", desserts_sub: "Поиск, фильтрация по категории, цене и новинкам, сортировка.",
    search_placeholder: "Поиск кофе, десерта или рецепта...",
    recipes_title: "Рецепты — 20 десертов", recipes_sub: "Ингредиенты, граммовка, время, сложность, шаги и украшение для каждого десерта.",
    gift_title: "Создайте свой Gift Box", gift_sub: "Выберите размер, цвет, ленту, наполнение и открытку — превью и цена обновляются сразу.",
    cake_title: "Birthday Cake Designer — Создайте свой торт", cake_sub: "Выберите размер, вкус, цвет торта и крема, декор, ягоды, свечи, надпись и дату.",
    kitchen_title: "Behind the Kitchen — Секреты кухни", kitchen_sub: "Этапы приготовления и ингредиенты. При отсутствии видео открывается рецепт с фото.",
    bonus_title: "MELORA BONUS CLUB", bonus_sub: "Промокоды (WELCOME10 — 10%, MELORA15 — 15%) и баллы сохраняются в LocalStorage (демо).",
    delivery_title: "Доставка и заказы", delivery_sub: "Статусы заказов (1. Принят → 2. Готовится → 3. Передан курьеру → 4. Доставлен) в демо-режиме.",
    reviews_title: "Отзывы клиентов", reviews_sub: "Приведены демонстрационные (demo) отзывы; вы можете добавить свой.",
    about_title: "О MELORA", contact_title: "Контакты", fav_title: "Избранное", cart_title: "Корзина и заказ (Demo)"
  },
  en: {
    nav_home: "Home", nav_coffee: "Coffee", nav_desserts: "Desserts", nav_trending: "Trending",
    nav_recipes: "Recipes", nav_giftbox: "Gift Box", nav_cake: "Cake Designer", nav_kitchen: "Behind the Kitchen",
    nav_sotd: "Sweet of the Day", nav_about: "About Us", nav_delivery: "Delivery", nav_contact: "Contact",
    hero_1_desc: "Airy strawberry mousse, white chocolate gloss, and delicate sponge. Sweet moments, beautiful memories.",
    hero_2_desc: "Crisp roasted kataifi, pistachio paste, and milk chocolate in a signature bar.",
    hero_3_desc: "10 freshly brewed arabica coffees — from Espresso to Spanish Latte and Affogato.",
    hero_4_desc: "Soft rice mochi in Matcha, Strawberry, and Chocolate varieties.",
    hero_5_desc: "Basque Burnt Cheesecake, Tiramisu, Pistachio Kunafa, and Mini Bento cakes.",
    btn_explore_desserts: "Explore Desserts", btn_build_gift: "Build Gift Box", btn_view_trending: "View Trending",
    btn_sweet_day: "Sweet of the Day", btn_view_coffee: "Coffee Menu", btn_cake_studio: "Cake Designer", btn_open_recipes: "Recipes",
    trending_title: "2026 Trending Desserts", trending_sub: "Standout creations marked NEW, TRENDING, and POPULAR.",
    coffee_title: "Coffee Collection — 10 Coffees", coffee_sub: "Ingredients, volume, flavor notes, calories, and brewing method for every cup.",
    desserts_title: "Dessert Collection — 20 Desserts", desserts_sub: "Search, filter by category, price, and newness, and sort easily.",
    search_placeholder: "Search coffee, dessert, or recipe...",
    recipes_title: "Recipes — 20 Desserts", recipes_sub: "Ingredients, quantities, prep time, difficulty, steps, and garnish for each dessert.",
    gift_title: "Design Your Gift Box", gift_sub: "Pick box size, color, ribbon, treats, and note — live preview and total update instantly.",
    cake_title: "Birthday Cake Designer — Create Your Cake", cake_sub: "Choose size, flavor, cake & cream colors, decor, fruit, candles, message, and date.",
    kitchen_title: "Behind the Kitchen — Studio Craft", kitchen_sub: "Preparation steps and ingredients. When no video is hosted, jump straight to the photo recipe.",
    bonus_title: "MELORA BONUS CLUB", bonus_sub: "Promo codes (WELCOME10 — 10%, MELORA15 — 15%) and points run in LocalStorage (demo).",
    delivery_title: "Delivery & Orders", delivery_sub: "Order statuses (1. Received → 2. Preparing → 3. Handed to courier → 4. Delivered) in local demo mode.",
    reviews_title: "Customer Reviews", reviews_sub: "Sample (demo) reviews are shown below; feel free to post your own.",
    about_title: "About MELORA", contact_title: "Contact", fav_title: "Favorites", cart_title: "Cart & Order (Demo)"
  }
};

const ORDER_STATUSES = [
  "1. Qabul qilindi",
  "2. Tayyorlanmoqda",
  "3. Kuryerga topshirildi",
  "4. Yetkazib berildi"
];

let appState = {
  lang: localStorage.getItem("melora_lang") || "uz",
  theme: localStorage.getItem("melora_theme") || "light",
  cart: JSON.parse(localStorage.getItem("melora_cart") || "[]"),
  favs: JSON.parse(localStorage.getItem("melora_favs") || "[]"),
  orders: JSON.parse(localStorage.getItem("melora_orders") || "[]"),
  reviews: JSON.parse(localStorage.getItem("melora_reviews") || "null") || DEFAULT_REVIEWS,
  bonusPoints: parseInt(localStorage.getItem("melora_points") || "40", 10),
  completedCount: parseInt(localStorage.getItem("melora_completed") || "0", 10),
  promoDiscountRate: 0,
  promoCodeUsed: "",
  activeRecipeId: DESSERTS[0].id
};

function fmtUZS(n) {
  return `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2800);
}

document.addEventListener("DOMContentLoaded", () => {
  setTheme(appState.theme);
  setLanguage(appState.lang);
  initHero();
  renderTrending();
  renderSweetOfTheDay();
  renderCoffees();
  renderDesserts();
  initRecipeSection();
  initGiftBoxDesigner();
  initCakeDesigner();
  renderKitchen();
  renderBonusClub();
  renderOrders();
  renderReviews();
  renderFAQ();
  bindEvents();
  syncBadges();
});

function setTheme(theme) {
  appState.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("melora_theme", theme);
  const ic = document.getElementById("themeIcon");
  if (ic) ic.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

function setLanguage(lang) {
  appState.lang = lang;
  localStorage.setItem("melora_lang", lang);
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  const dict = I18N[lang] || I18N.uz;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const k = el.dataset.i18nPlaceholder;
    if (dict[k]) el.placeholder = dict[k];
  });
}

function initHero() {
  const slides = document.querySelectorAll(".hero-slide");
  const dotsWrap = document.getElementById("heroDots");
  if (!slides.length || !dotsWrap) return;
  dotsWrap.innerHTML = "";
  let idx = 0;

  slides.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `hero-dot ${i === 0 ? "active" : ""}`;
    btn.setAttribute("aria-label", `Slayd ${i + 1}`);
    btn.addEventListener("click", () => showSlide(i));
    dotsWrap.appendChild(btn);
  });

  function showSlide(next) {
    slides[idx].classList.remove("active");
    dotsWrap.children[idx]?.classList.remove("active");
    idx = (next + slides.length) % slides.length;
    slides[idx].classList.add("active");
    dotsWrap.children[idx]?.classList.add("active");
  }

  document.getElementById("heroPrev")?.addEventListener("click", () => showSlide(idx - 1));
  document.getElementById("heroNext")?.addEventListener("click", () => showSlide(idx + 1));
  setInterval(() => showSlide(idx + 1), 5500);
}

function buildProductCard(item) {
  const isFav = appState.favs.includes(item.id);
  const fallbackKind = item.type === "coffee" ? "coffee" : "dessert";
  const metaLine = item.type === "coffee"
    ? `${item.size} • ${item.calories}`
    : `${item.weight} • ${item.calories} • ${item.prepTime}`;

  const recipeBtn = item.type === "dessert"
    ? `<button type="button" class="btn btn-outline btn-sm" onclick="jumpToRecipe('${item.id}')">Retsept</button>`
    : "";

  return `
    <article class="item-card">
      <div class="card-media">
        <img src="${item.img}" alt="${item.name}" loading="lazy" onerror="handleImgFallback(this, '${fallbackKind}')" />
        ${item.tag ? `<span class="tag-pill">${item.tag}</span>` : ""}
        <button type="button" class="fav-heart-btn ${isFav ? "active" : ""}" onclick="toggleFav('${item.id}')" aria-label="Sevimli">
          <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
      </div>
      <div class="card-body">
        <h3 class="card-title">${item.name}</h3>
        <div class="card-meta">${metaLine}</div>
        <p class="card-desc">${item.taste}</p>
        <div class="card-price">${fmtUZS(item.price)}</div>
        <div class="card-actions">
          <button type="button" class="btn btn-outline btn-sm" onclick="openItemDetail('${item.id}')">Batafsil</button>
          ${recipeBtn}
          <button type="button" class="btn btn-primary btn-sm" onclick="addToCartById('${item.id}')">Savatchaga</button>
        </div>
      </div>
    </article>
  `;
}

function renderTrending() {
  const box = document.getElementById("trendingGrid");
  if (!box) return;
  const names = ["Dubai Chocolate", "Strawberry Mousse", "Mango Mousse", "Matcha Mochi", "Pistachio Kunafa", "Basque Burnt Cheesecake"];
  const list = DESSERTS.filter(d => names.includes(d.name));
  box.innerHTML = list.map(buildProductCard).join("");
}

function renderSweetOfTheDay() {
  const box = document.getElementById("sweetOfTheDayBox");
  if (!box) return;
  const dayIndex = Math.floor(Date.now() / 86400000) % DESSERTS.length;
  const item = DESSERTS[dayIndex];
  const discountPct = 20;
  const salePrice = Math.round(item.price * (1 - discountPct / 100));

  box.innerHTML = `
    <img src="${item.img}" alt="${item.name}" onerror="handleImgFallback(this, 'dessert')" />
    <div>
      <span class="sotd-badge">SWEET OF THE DAY • MAXSUS TAKLIF</span>
      <h3>${item.name}</h3>
      <p>${item.taste} — ${item.ingredients}</p>
      <div class="sotd-prices">
        <span class="old-price">${fmtUZS(item.price)}</span>
        <span class="new-price">${fmtUZS(salePrice)}</span>
        <span class="discount-chip">-${discountPct}%</span>
      </div>
      <div class="countdown-box" id="sotdCountdown">Keyingi kunlik taklifgacha: yuklanmoqda...</div>
      <button type="button" class="btn btn-primary" onclick="addCustomCartItem('${item.id}-sotd', '${item.name} (Sweet of the Day -20%)', ${salePrice}, 1, '${item.img}')">
        Buyurtma berish
      </button>
    </div>
  `;

  function tick() {
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const diff = Math.max(0, tomorrow - now);
    const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    const cd = document.getElementById("sotdCountdown");
    if (cd) cd.textContent = `Kunlik taklif tugashiga: ${h}:${m}:${s} (ertangi kun yangi shirinlik tanlanadi)`;
  }
  tick();
  setInterval(tick, 1000);
}

function renderCoffees() {
  const box = document.getElementById("coffeeGrid");
  if (!box) return;
  box.innerHTML = COFFEES.map(buildProductCard).join("");
}

function renderDesserts() {
  const box = document.getElementById("dessertsGrid");
  if (!box) return;
  const q = (document.getElementById("catalogSearch")?.value || "").trim().toLowerCase();
  const cat = document.getElementById("filterCategory")?.value || "all";
  const pr = document.getElementById("filterPrice")?.value || "all";
  const tg = document.getElementById("filterTag")?.value || "all";
  const srt = document.getElementById("sortCatalog")?.value || "popular";

  let list = ALL_PRODUCTS.filter(item => {
    const matchQ = !q ||
      item.name.toLowerCase().includes(q) ||
      item.taste.toLowerCase().includes(q) ||
      item.ingredients.toLowerCase().includes(q);

    let matchCat = true;
    if (cat === "coffee") matchCat = item.type === "coffee";
    else if (cat === "dessert") matchCat = item.type === "dessert";
    else if (cat !== "all") matchCat = item.subcat === cat;

    let matchPrice = true;
    if (pr === "under35") matchPrice = item.price <= 35000;
    else if (pr === "35to55") matchPrice = item.price >= 35000 && item.price <= 55000;
    else if (pr === "over55") matchPrice = item.price > 55000;

    const matchTag = tg === "all" || item.tag === tg;
    return matchQ && matchCat && matchPrice && matchTag;
  });

  if (srt === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (srt === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (srt === "newest") list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  else list.sort((a, b) => b.popularity - a.popularity);

  box.innerHTML = list.length ? list.map(buildProductCard).join("") : "<p>Mos mahsulot topilmadi.</p>";
}

function initRecipeSection() {
  const tabs = document.getElementById("recipeTabs");
  if (!tabs) return;
  tabs.innerHTML = DESSERTS.map(d => `
    <button type="button" class="recipe-tab-btn ${d.id === appState.activeRecipeId ? "active" : ""}" data-rid="${d.id}">
      ${d.name}
    </button>
  `).join("");

  tabs.querySelectorAll(".recipe-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => selectRecipe(btn.dataset.rid));
  });
  renderRecipePanel();
}

function selectRecipe(id) {
  appState.activeRecipeId = id;
  document.querySelectorAll(".recipe-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.rid === id));
  renderRecipePanel();
}

window.jumpToRecipe = function (id) {
  selectRecipe(id);
  document.getElementById("recipes")?.scrollIntoView({ behavior: "smooth" });
};

function renderRecipePanel() {
  const panel = document.getElementById("recipePanel");
  if (!panel) return;
  const d = DESSERTS.find(x => x.id === appState.activeRecipeId) || DESSERTS[0];
  panel.innerHTML = `
    <div>
      <img src="${d.img}" alt="${d.name}" onerror="handleImgFallback(this, 'dessert')" />
    </div>
    <div>
      <h3>${d.name} — Retsept</h3>
      <div class="recipe-meta-row">
        <span><i class="fa-regular fa-clock"></i> Vaqt: ${d.prepTime}</span>
        <span><i class="fa-solid fa-gauge-high"></i> Murakkablik: ${d.recipe.difficulty}</span>
        <span><i class="fa-solid fa-fire"></i> ${d.calories}</span>
      </div>
      <h4>Masalliqlar va miqdori:</h4>
      <ul>${d.recipe.ingredientsList.map(i => `<li>${i}</li>`).join("")}</ul>
      <h4>Bosqichma-bosqich tayyorlash:</h4>
      <ol>${d.recipe.steps.map(s => `<li>${s}</li>`).join("")}</ol>
      <h4>Bezash usuli:</h4>
      <p>${d.recipe.decor}</p>
    </div>
  `;
}

function initGiftBoxDesigner() {
  const sizeSel = document.getElementById("gbSize");
  const colorSel = document.getElementById("gbColor");
  const ribbonSel = document.getElementById("gbRibbon");
  const qtyInp = document.getElementById("gbQty");
  const noteInp = document.getElementById("gbNote");
  const checks = document.querySelectorAll("#gbItemsList input[type='checkbox']");
  if (!sizeSel) return;

  function updateGB() {
    const boxFee = parseInt(sizeSel.selectedOptions[0].dataset.price || "25000", 10);
    const chosen = Array.from(checks).filter(c => c.checked);
    const avgUnit = chosen.length
      ? chosen.reduce((acc, c) => acc + parseInt(c.dataset.unit || "30000", 10), 0) / chosen.length
      : 30000;
    const count = Math.max(1, Math.min(12, parseInt(qtyInp.value || "1", 10)));
    const total = boxFee + avgUnit * count;

    const previewCard = document.getElementById("giftBoxPreview");
    previewCard.className = `giftbox-visual gb-theme-${colorSel.value}`;
    document.getElementById("gbRibbonBadge").textContent = `${ribbonSel.value} • ${sizeSel.value}`;
    document.getElementById("gbPreviewTitle").textContent = `MELORA Gift Box (${colorSel.selectedOptions[0].textContent})`;
    document.getElementById("gbPreviewItems").textContent = chosen.length
      ? `${chosen.map(c => c.value).join(", ")} (x${count})`
      : `Tanlangan assorti (x${count})`;
    document.getElementById("gbPreviewNote").textContent = `“${noteInp.value.trim() || "Sweet moments, beautiful memories."}”`;
    document.getElementById("gbTotalPrice").textContent = fmtUZS(total);
    return total;
  }

  [sizeSel, colorSel, ribbonSel, qtyInp, noteInp, ...checks].forEach(el => {
    el.addEventListener("input", updateGB);
    el.addEventListener("change", updateGB);
  });

  document.getElementById("addGiftBoxBtn")?.addEventListener("click", () => {
    const total = updateGB();
    const chosen = Array.from(checks).filter(c => c.checked).map(c => c.value).join(", ") || "Assorti";
    addCustomCartItem(
      `gb-${Date.now()}`,
      `Gift Box (${sizeSel.value}, ${colorSel.selectedOptions[0].textContent}) — ${chosen}`,
      total,
      1,
      FALLBACK_IMAGES.gift
    );
  });

  updateGB();
}

function initCakeDesigner() {
  const sizeSel = document.getElementById("ckSize");
  const flavorSel = document.getElementById("ckFlavor");
  const colorSel = document.getElementById("ckColor");
  const creamSel = document.getElementById("ckCream");
  const decorSel = document.getElementById("ckDecor");
  const fruitSel = document.getElementById("ckFruit");
  const candlesSel = document.getElementById("ckCandles");
  const designSel = document.getElementById("ckDesign");
  const textInp = document.getElementById("ckText");
  const dateInp = document.getElementById("ckDate");
  if (!sizeSel) return;

  function updateCake() {
    const base = parseInt(sizeSel.selectedOptions[0].dataset.price || "160000", 10);
    const dFee = parseInt(decorSel.dataset.add || "0", 10);
    const fFee = parseInt(fruitSel.dataset.add || "0", 10);
    const cFee = candlesSel.value === "None" ? 0 : parseInt(candlesSel.dataset.add || "0", 10);
    const total = base + dFee + fFee + cFee;

    document.getElementById("swCake").style.backgroundColor = colorSel.value;
    document.getElementById("swCream").style.backgroundColor = creamSel.value;
    document.getElementById("cakePreviewCard").style.borderColor = colorSel.value;
    document.getElementById("ckPreviewCandles").textContent = candlesSel.value === "None" ? "" : `🕯️ ${candlesSel.value}`;
    document.getElementById("ckPreviewText").textContent = textInp.value.trim() || "Happy Birthday!";
    document.getElementById("ckPreviewMeta").textContent =
      `${sizeSel.value} • ${flavorSel.value} • ${fruitSel.value} • ${designSel.value}`;
    document.getElementById("ckPreviewDate").textContent = dateInp.value ? `Sana: ${dateInp.value}` : "";
    document.getElementById("ckTotalPrice").textContent = fmtUZS(total);
    return total;
  }

  [sizeSel, flavorSel, colorSel, creamSel, decorSel, fruitSel, candlesSel, designSel, textInp, dateInp].forEach(el => {
    el.addEventListener("input", updateCake);
    el.addEventListener("change", updateCake);
  });

  document.getElementById("addCustomCakeBtn")?.addEventListener("click", () => {
    const total = updateCake();
    addCustomCartItem(
      `cake-${Date.now()}`,
      `Custom Cake (${sizeSel.value}, ${flavorSel.value}) — "${textInp.value.trim() || "Cake"}"`,
      total,
      1,
      FALLBACK_IMAGES.cake
    );
  });

  updateCake();
}

function renderKitchen() {
  const box = document.getElementById("kitchenGrid");
  if (!box) return;
  box.innerHTML = KITCHEN_PROCESSES.map(k => `
    <article class="kitchen-card">
      <img src="${k.img}" alt="${k.title}" loading="lazy" onerror="handleImgFallback(this, 'dessert')" />
      <div class="kitchen-body">
        <h3>${k.title}</h3>
        <p>${k.summary}</p>
        <p><strong>Masalliqlar:</strong> ${k.ingredients}</p>
        <ol class="kitchen-steps">${k.steps.map(s => `<li>${s}</li>`).join("")}</ol>
        <button type="button" class="btn btn-outline btn-sm full-w" onclick="openKitchenRecipe('${k.id}')">
          Rasmli retsept sahifasiga o‘tish
        </button>
      </div>
    </article>
  `).join("");
}

window.openKitchenRecipe = function (id) {
  if (id.startsWith("c")) {
    openItemDetail(id);
  } else {
    jumpToRecipe(id);
  }
};

window.openItemDetail = function (id) {
  const item = ALL_PRODUCTS.find(x => x.id === id);
  if (!item) return;
  const content = document.getElementById("detailModalContent");
  content.innerHTML = `
    <div class="modal-detail-grid">
      <img src="${item.img}" alt="${item.name}" onerror="handleImgFallback(this, '${item.type}')" />
      <div>
        ${item.tag ? `<span class="sotd-badge">${item.tag}</span>` : ""}
        <h3>${item.name}</h3>
        <p class="card-price">${fmtUZS(item.price)}</p>
        <p><strong>Ta'mi:</strong> ${item.taste}</p>
        <p><strong>Tarkibi:</strong> ${item.ingredients}</p>
        <p><strong>${item.type === "coffee" ? "Hajmi" : "Og‘irligi"}:</strong> ${item.size || item.weight}</p>
        <p><strong>Kaloriyasi:</strong> ${item.calories}</p>
        ${item.prepTime ? `<p><strong>Tayyorlanish vaqti:</strong> ${item.prepTime}</p>` : ""}
        <p><strong>Tayyorlanish usuli:</strong> ${item.method}</p>
        <div class="card-actions" style="margin-top:16px;">
          <button type="button" class="btn btn-primary" onclick="addToCartById('${item.id}');closeModal('detailModal');">Savatchaga qo‘shish</button>
          ${item.type === "dessert" ? `<button type="button" class="btn btn-outline" onclick="closeModal('detailModal');jumpToRecipe('${item.id}');">Retseptni ochish</button>` : ""}
        </div>
      </div>
    </div>
  `;
  openModal("detailModal");
};

window.addToCartById = function (id) {
  const item = ALL_PRODUCTS.find(x => x.id === id);
  if (!item) return;
  addCustomCartItem(item.id, item.name, item.price, 1, item.img);
};

window.addCustomCartItem = function (id, name, price, qty, img) {
  const existing = appState.cart.find(c => c.id === id);
  if (existing) existing.qty += qty;
  else appState.cart.push({ id, name, price, qty, img });
  saveCart();
  showToast(`✓ ${name} savatchaga qo‘shildi`);
};

function saveCart() {
  localStorage.setItem("melora_cart", JSON.stringify(appState.cart));
  syncBadges();
  renderCartModal();
}

function calcCartSummary() {
  const subtotal = appState.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const firstOrderBonus = appState.orders.length === 0 && subtotal > 0 ? 0.1 : 0;
  const effRate = Math.max(appState.promoDiscountRate, firstOrderBonus);
  const discount = Math.round(subtotal * effRate);
  const deliveryFee = subtotal === 0 || subtotal >= 180000 ? 0 : 18000;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);
  return { subtotal, discount, effRate, deliveryFee, grandTotal };
}

function renderCartModal() {
  const listEl = document.getElementById("cartItemsList");
  const totEl = document.getElementById("cartTotalsBox");
  if (!listEl || !totEl) return;

  if (!appState.cart.length) {
    listEl.innerHTML = "<p>Savatcha bo‘sh.</p>";
  } else {
    listEl.innerHTML = appState.cart.map((item, idx) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <div class="card-meta">${fmtUZS(item.price)}</div>
        </div>
        <div class="qty-box">
          <button type="button" onclick="changeQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" onclick="changeQty(${idx}, 1)">+</button>
          <button type="button" onclick="removeCartIdx(${idx})" aria-label="O‘chirish"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `).join("");
  }

  const s = calcCartSummary();
  totEl.innerHTML = `
    <p><span>Mahsulotlar:</span><strong>${fmtUZS(s.subtotal)}</strong></p>
    <p><span>Chegirma (${Math.round(s.effRate * 100)}%):</span><strong>-${fmtUZS(s.discount)}</strong></p>
    <p><span>Yetkazib berish (180 000+ bepul):</span><strong>${s.deliveryFee === 0 ? "Bepul" : fmtUZS(s.deliveryFee)}</strong></p>
    <p class="grand-total"><span>Jami:</span><strong>${fmtUZS(s.grandTotal)}</strong></p>
  `;
}

window.changeQty = function (idx, d) {
  appState.cart[idx].qty += d;
  if (appState.cart[idx].qty <= 0) appState.cart.splice(idx, 1);
  saveCart();
};

window.removeCartIdx = function (idx) {
  appState.cart.splice(idx, 1);
  saveCart();
};

window.toggleFav = function (id) {
  const i = appState.favs.indexOf(id);
  if (i > -1) { appState.favs.splice(i, 1); showToast("Sevimlilardan o‘chirildi"); }
  else { appState.favs.push(id); showToast("♥ Sevimlilarga qo‘shildi"); }
  localStorage.setItem("melora_favs", JSON.stringify(appState.favs));
  syncBadges();
  renderTrending();
  renderCoffees();
  renderDesserts();
  renderFavModal();
};

function renderFavModal() {
  const box = document.getElementById("favModalContent");
  if (!box) return;
  const items = ALL_PRODUCTS.filter(p => appState.favs.includes(p.id));
  if (!items.length) {
    box.innerHTML = "<p>Sevimlilar ro‘yxati bo‘sh.</p>";
    return;
  }
  box.innerHTML = items.map(p => `
    <div class="cart-row">
      <div><strong>${p.name}</strong><div class="card-meta">${fmtUZS(p.price)}</div></div>
      <div class="card-actions">
        <button type="button" class="btn btn-primary btn-sm" onclick="addToCartById('${p.id}');closeModal('favModal');">Savatchaga</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="toggleFav('${p.id}')"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join("");
}

function renderBonusClub() {
  const bar = document.getElementById("bonusStatusBar");
  if (!bar) return;
  const giftReady = appState.bonusPoints >= 100;
  const freeDessertReady = appState.completedCount > 0 && appState.completedCount % 5 === 0;
  bar.innerHTML = `
    <p><strong>Bonus ballaringiz (Demo):</strong> ${appState.bonusPoints} ball ${giftReady ? "• 🎁 100 ballik maxsus sovg‘a mavjud!" : `(${100 - appState.bonusPoints} ball maxsus sovg‘agacha)`}</p>
    <p><strong>Yakunlangan demo buyurtmalar:</strong> ${appState.completedCount} ta ${freeDessertReady ? "• 🍰 Bonus desert huquqi faol!" : ""}</p>
  `;
}

function renderOrders() {
  const box = document.getElementById("ordersHistoryBox");
  if (!box) return;
  if (!appState.orders.length) {
    box.innerHTML = "<p>Hozircha demo buyurtmalar yo‘q. Savatcha orqali sinab ko‘rishingiz mumkin.</p>";
    return;
  }
  box.innerHTML = appState.orders.map(o => `
    <div class="order-card-item">
      <div>
        <strong>Buyurtma #${o.id}</strong> — ${o.customerName} (${o.phone})
        <div class="card-meta">Sana: ${o.date} • Vaqt: ${o.time} • Manzil: ${o.address}</div>
        <div class="card-meta">Jami: <strong>${fmtUZS(o.total)}</strong></div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <span class="status-pill">${o.status}</span>
        <button type="button" class="btn btn-outline btn-sm" onclick="advanceOrderStatus('${o.id}')">Keyingi holat</button>
      </div>
    </div>
  `).join("");
}

window.advanceOrderStatus = function (id) {
  const ord = appState.orders.find(o => o.id === id);
  if (!ord) return;
  const curIdx = ORDER_STATUSES.indexOf(ord.status);
  const nextIdx = Math.min(ORDER_STATUSES.length - 1, curIdx + 1);
  ord.status = ORDER_STATUSES[nextIdx];
  if (nextIdx === ORDER_STATUSES.length - 1 && !ord.counted) {
    ord.counted = true;
    appState.completedCount += 1;
    localStorage.setItem("melora_completed", String(appState.completedCount));
    renderBonusClub();
  }
  localStorage.setItem("melora_orders", JSON.stringify(appState.orders));
  renderOrders();
};

function renderReviews() {
  const list = document.getElementById("reviewsList");
  if (!list) return;
  list.innerHTML = appState.reviews.map(r => `
    <div class="review-card">
      <div class="review-top">
        <strong>${r.name}</strong>
        <span>${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)} • ${r.date}</span>
      </div>
      <p>${r.text}</p>
    </div>
  `).join("");
}

function renderFAQ() {
  const box = document.getElementById("faqList");
  if (!box) return;
  box.innerHTML = FAQ_ITEMS.map(f => `
    <div class="faq-item">
      <button type="button" class="faq-q"><span>${f.q}</span><i class="fa-solid fa-plus"></i></button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join("");

  box.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.parentElement;
      parent.classList.toggle("open");
      const ic = btn.querySelector("i");
      if (ic) ic.className = parent.classList.contains("open") ? "fa-solid fa-minus" : "fa-solid fa-plus";
    });
  });
}

function syncBadges() {
  const cB = document.getElementById("cartBadge");
  const fB = document.getElementById("favBadge");
  if (cB) cB.textContent = appState.cart.reduce((s, i) => s + i.qty, 0);
  if (fB) fB.textContent = appState.favs.length;
}

window.openModal = function (id) {
  document.getElementById(id)?.classList.add("open");
};

window.closeModal = function (id) {
  document.getElementById(id)?.classList.remove("open");
};

function bindEvents() {
  document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
  document.getElementById("themeToggleBtn")?.addEventListener("click", () => setTheme(appState.theme === "light" ? "dark" : "light"));

  const burger = document.getElementById("burgerBtn");
  const menu = document.getElementById("navMenu");
  burger?.addEventListener("click", () => menu?.classList.toggle("open"));
  menu?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

  document.getElementById("openSearchBtn")?.addEventListener("click", () => {
    document.getElementById("desserts")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("catalogSearch")?.focus(), 400);
  });

  document.getElementById("openFavBtn")?.addEventListener("click", () => { renderFavModal(); openModal("favModal"); });
  document.getElementById("openCartBtn")?.addEventListener("click", () => { renderCartModal(); openModal("cartModal"); });

  document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", () => closeModal(el.dataset.close)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach(m => closeModal(m.id));
  });

  ["catalogSearch", "filterCategory", "filterPrice", "filterTag", "sortCatalog"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", renderDesserts);
    document.getElementById(id)?.addEventListener("change", renderDesserts);
  });

  document.getElementById("applyPromoBtn")?.addEventListener("click", () => {
    const code = (document.getElementById("promoInput")?.value || "").trim().toUpperCase();
    if (code === "WELCOME10") {
      appState.promoDiscountRate = 0.1;
      appState.promoCodeUsed = code;
      showToast("✓ WELCOME10 (10%) qo‘llandi");
    } else if (code === "MELORA15") {
      appState.promoDiscountRate = 0.15;
      appState.promoCodeUsed = code;
      showToast("✓ MELORA15 (15%) qo‘llandi");
    } else {
      showToast("Promo-kod topilmadi (WELCOME10 yoki MELORA15)");
    }
    renderCartModal();
  });

  document.getElementById("deliveryOrderForm")?.addEventListener("submit", e => {
    e.preventDefault();
    if (!appState.cart.length) {
      showToast("Savatcha bo‘sh!");
      return;
    }
    const s = calcCartSummary();
    const earned = Math.max(10, Math.round(s.grandTotal / 10000));
    appState.bonusPoints += earned;
    localStorage.setItem("melora_points", String(appState.bonusPoints));

    const newOrder = {
      id: String(Math.floor(1000 + Math.random() * 9000)),
      customerName: document.getElementById("delName").value.trim(),
      phone: document.getElementById("delPhone").value.trim(),
      address: document.getElementById("delAddress").value.trim(),
      date: document.getElementById("delDate").value,
      time: document.getElementById("delTime").value.trim(),
      note: document.getElementById("delNote").value.trim(),
      total: s.grandTotal,
      status: ORDER_STATUSES[0],
      counted: false
    };

    appState.orders.unshift(newOrder);
    localStorage.setItem("melora_orders", JSON.stringify(appState.orders));
    appState.cart = [];
    appState.promoDiscountRate = 0;
    saveCart();
    renderOrders();
    renderBonusClub();
    e.target.reset();
    closeModal("cartModal");
    showToast(`✓ Demo buyurtma #${newOrder.id} yaratildi (+${earned} bonus ball)`);
  });

  document.getElementById("reviewForm")?.addEventListener("submit", e => {
    e.preventDefault();
    appState.reviews.unshift({
      name: `${document.getElementById("revName").value.trim()} (Demo)`,
      rating: parseInt(document.getElementById("revRating").value, 10),
      date: new Date().toISOString().slice(0, 10),
      text: document.getElementById("revText").value.trim()
    });
    localStorage.setItem("melora_reviews", JSON.stringify(appState.reviews));
    renderReviews();
    e.target.reset();
    showToast("✓ Sharh qo‘shildi (Demo)");
  });

  document.getElementById("contactForm")?.addEventListener("submit", e => {
    e.preventDefault();
    showToast("✓ Xabaringiz qabul qilindi (Demo rejim)");
    e.target.reset();
  });
}