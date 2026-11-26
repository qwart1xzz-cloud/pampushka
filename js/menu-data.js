/* ============================================================
   Данные меню — Сладкая жизнь
   ============================================================ */

const MENU_DATA = {

  /* ==================== БЛЮДА ==================== */
  dishes: {
    title: 'Блюда',
    icon: '🍝',
    subcategories: {
      combo: {
        label: 'Комбо-обед',
        note: 'Пн–Чт, 12:00–16:00. Салат/суп + горячее + напиток',
        items: [
          { name:'Паста с курицей и грибами', desc:'Комбо-обед', price:3650, img:'images/dishes/pasta-chicken.jpg' },
          { name:'Куриные котлеты с пюре', desc:'Комбо-обед', price:3650, img:'images/dishes/kotlety.jpg' },
          { name:'Курица в кисло-сладком соусе с рисом', desc:'Комбо-обед', price:3650, img:'images/dishes/chicken-rice.jpg' },
        ]
      },
      breakfast: {
        label: 'Завтраки и каши',
        items: [
          { name:'Деревенский завтрак', desc:'', price:3200, img:'images/dishes/breakfast-village.jpg' },
          { name:'Американский завтрак', desc:'', price:3400, img:'images/dishes/breakfast-american.jpg' },
          { name:'Вафли с лососем', desc:'', price:3800, img:'images/dishes/waffles-salmon.jpg' },
          { name:'Скандинавский завтрак', desc:'', price:3600, img:'images/dishes/breakfast-scandi.jpg' },
          { name:'Норвежский завтрак', desc:'', price:3600, img:'images/dishes/breakfast-norway.jpg' },
          { name:'Шакшука', desc:'', price:2800, img:'images/dishes/shakshuka.jpg' },
          { name:'Глазунья', desc:'', price:1800, img:'images/dishes/glazunya.jpg' },
          { name:'Блины', desc:'', price:2200, img:'images/dishes/bliny.jpg' },
          { name:'Бельгийские вафли', desc:'', price:2600, img:'images/dishes/waffles.jpg' },
          { name:'Гранола', desc:'', price:2200, img:'images/dishes/granola.jpg' },
          { name:'Творожный йогурт', desc:'', price:1800, img:'images/dishes/yogurt.jpg' },
          { name:'Сырники', desc:'', price:2400, img:'images/dishes/syrniki.jpg' },
          { name:'Творожные блинчики', desc:'', price:2400, img:'images/dishes/tvorog-bliny.jpg' },
          { name:'Каша рисовая', desc:'', price:1600, img:'images/dishes/kasha-rice.jpg' },
          { name:'Каша овсяная', desc:'', price:1600, img:'images/dishes/kasha-oat.jpg' },
          { name:'Каша манная', desc:'', price:1600, img:'images/dishes/kasha-manna.jpg' },
          { name:'Каша на кокосовом молоке с манго', desc:'', price:2200, img:'images/dishes/kasha-coco.jpg' },
        ]
      },
      appetizers: {
        label: 'Закуски',
        items: [
          { name:'Сэндвич', desc:'', price:2600, img:'images/dishes/sandwich.jpg' },
          { name:'Чиабатта', desc:'', price:2800, img:'images/dishes/ciabatta.jpg' },
          { name:'Клуб-сэндвич', desc:'', price:3200, img:'images/dishes/club-sandwich.jpg' },
          { name:'Сырные палочки', desc:'', price:2400, img:'images/dishes/cheese-sticks.jpg' },
          { name:'Наггетсы', desc:'', price:2600, img:'images/dishes/nuggets.jpg' },
        ]
      },
      soups: {
        label: 'Супы',
        items: [
          { name:'Куриный суп', desc:'', price:2600, img:'images/dishes/soup-chicken.jpg' },
          { name:'Чечевичный суп', desc:'', price:2600, img:'images/dishes/soup-lentil.jpg' },
        ]
      },
      hot: {
        label: 'Горячее',
        items: [
          { name:'Куриные котлеты с пюре', desc:'', price:3650, img:'images/dishes/kotlety.jpg' },
          { name:'Стейк из сёмги', desc:'С гарниром', price:5800, img:'images/dishes/salmon-steak.jpg' },
          { name:'Бефстроганов', desc:'', price:4200, img:'images/dishes/befstroganov.jpg' },
          { name:'Бифштекс', desc:'', price:4800, img:'images/dishes/bifshteks.jpg' },
        ]
      },
      pasta: {
        label: 'Пасты',
        items: [
          { name:'Паста с курицей и грибами', desc:'', price:3650, img:'images/dishes/pasta-chicken.jpg' },
          { name:'Паста с сёмгой и брокколи', desc:'', price:4800, img:'images/dishes/pasta-salmon.jpg' },
          { name:'Паста с креветками', desc:'', price:5200, img:'images/dishes/pasta-shrimp.jpg' },
          { name:'Паста Болоньезе', desc:'', price:3600, img:'images/dishes/pasta-bolognese.jpg' },
        ]
      },
      pizza: {
        label: 'Пицца',
        items: [
          { name:'Маргарита', desc:'', price:3800, img:'images/dishes/pizza-margherita.jpg' },
          { name:'Пепперони', desc:'', price:4200, img:'images/dishes/pizza-pepperoni.jpg' },
          { name:'Курица с грибами', desc:'', price:4400, img:'images/dishes/pizza-chicken.jpg' },
          { name:'Болоньезе', desc:'', price:4200, img:'images/dishes/pizza-bolognese.jpg' },
        ]
      },
      salads: {
        label: 'Салаты',
        items: [
          { name:'Салат из свежих овощей', desc:'', price:2200, img:'images/dishes/salad-fresh.jpg' },
          { name:'Цезарь с курицей', desc:'', price:3400, img:'images/dishes/salad-caesar.jpg' },
          { name:'Греческий', desc:'', price:2800, img:'images/dishes/salad-greek.jpg' },
          { name:'Хрустящие баклажаны', desc:'', price:3200, img:'images/dishes/salad-eggplant.jpg' },
        ]
      },
    }
  },

  /* ==================== ДЕСЕРТЫ ==================== */
  desserts: {
    title: 'Десерты',
    icon: '🍰',
    subcategories: {
      cakes: {
        label: 'Торты (1,3 кг)',
        items: [
          { name:'Наполеон', desc:'Хрустящие коржи, заварной крем на основе белого шоколада', price:9000, img:'images/desserts/napoleon.jpg' },
          { name:'Медовый торт', desc:'Мягкие медовые коржи, прослойка, крем-чиз', price:9000, img:'images/desserts/medovik.jpg' },
          { name:'Молочная девочка', desc:'Нежные молочные коржи, крем-чиз', price:8500, img:'images/desserts/molochnaya.jpg' },
          { name:'Молочный ломтик', desc:'Шоколадный бисквит, молочно-воздушный крем, шоколадный ганаш', price:8500, img:'images/desserts/milk-slice.jpg' },
          { name:'Карамельный', desc:'Карамельные коржи, карамельный крем-чиз', price:9800, img:'images/desserts/caramel.jpg' },
          { name:'Карамель-латте', desc:'Ванильный бисквит, кофейный мусс, солёная карамель', price:9500, img:'images/desserts/caramel-latte.jpg' },
          { name:'Йогуртовый', desc:'Ванильный бисквит, клубничный йогуртовый крем, обтяжка крем-чизом', price:8400, img:'images/desserts/yogurt.jpg' },
          { name:'Вупипай', desc:'Шоколадный бисквит, молочно-воздушный крем', price:9000, img:'images/desserts/whoopie.jpg' },
          { name:'Ферреро', desc:'Шоколадный бисквит, шоколадный крем с дроблёным фундуком', price:9000, img:'images/desserts/ferrero.jpg' },
          { name:'Сникерс', desc:'Шоколадный бисквит, молочный крем-мусс, арахисовая карамель', price:9100, img:'images/desserts/snickers.jpg' },
          { name:'Фисташковый', desc:'Фисташковый бисквит, фисташковый крем-чиз, клубничный конфи', price:10500, img:'images/desserts/pistachio.jpg' },
          { name:'Эстерхази', desc:'Меренговые коржи с миндальной мукой и грецким орехом, крем-пломбир', price:10800, img:'images/desserts/esterhazy.jpg' },
          { name:'Маково-лимонный', desc:'Маковый бисквит, лимонный курд, лимонный крем-чиз', price:11000, img:'images/desserts/poppy-lemon.jpg' },
        ]
      },
      sweets: {
        label: 'Пирожные и десерты',
        items: [
          { name:'Парижанка', desc:'Заварное тесто с кремом пломбир', price:750, img:'images/desserts/parishanka.jpg' },
          { name:'Орешки со сгущёнкой', desc:'10 штук', price:2500, img:'images/desserts/oreshki.jpg' },
          { name:'Фисташка-малина', desc:'Меренговые коржи с фисташкой, заварной крем с малиновой прослойкой', price:1950, img:'images/desserts/pistachio-rasp.jpg' },
          { name:'Восточные сладости', desc:'Меренговые коржи, заварной крем, курага, чернослив, грецкий орех', price:1850, img:'images/desserts/eastern.jpg' },
          { name:'Пончики', desc:'Пропитанный бисквит, покрытый бельгийским шоколадом', price:1350, img:'images/desserts/donuts.jpg' },
          { name:'Чизкейк Сан-Себастьян', desc:'На основе сыра, полит шоколадом', price:1550, img:'images/desserts/cheesecake-ss.jpg' },
          { name:'Лимонная тарталетка', desc:'Песочное тесто, лимонный курд, обожжённая меренга', price:1450, img:'images/desserts/lemon-tart.jpg' },
          { name:'Фисташковый чизкейк', desc:'', price:1350, img:'images/desserts/cheesecake-pistachio.jpg' },
          { name:'Классический чизкейк', desc:'', price:1350, img:'images/desserts/cheesecake-classic.jpg' },
          { name:'Десерт «Сладкая жизнь»', desc:'Шоколадный бисквит с муссом, хрустящий слой, бельгийский шоколад', price:1950, img:'images/desserts/sladkaya-zhizn.jpg' },
          { name:'Павлова', desc:'Безе с клубничным конфи и заварным кремом', price:1250, img:'images/desserts/pavlova.jpg' },
          { name:'Эскимо', desc:'Пропитанный бисквит, покрытый бельгийским шоколадом', price:1350, img:'images/desserts/eskimo.jpg' },
          { name:'Муравейник', desc:'Песочное тесто с варёной сгущёнкой', price:850, img:'images/desserts/muraveynik.jpg' },
          { name:'Баннофи', desc:'Песочная тарталетка: карамель, банан, взбитые сливки, кофе', price:1450, img:'images/desserts/banoffi.jpg' },
          { name:'Трайфл Сникерс', desc:'', price:1900, img:'images/desserts/trifle-snickers.jpg' },
          { name:'Трайфл Наполеон', desc:'С малиновой прослойкой', price:1900, img:'images/desserts/trifle-napoleon.jpg' },
          { name:'Трайфл Медовый', desc:'', price:1900, img:'images/desserts/trifle-honey.jpg' },
          { name:'Трайфл Нутелла', desc:'', price:1900, img:'images/desserts/trifle-nutella.jpg' },
        ]
      },
    }
  },

  /* ==================== НАПИТКИ ==================== */
  drinks: {
    title: 'Напитки',
    icon: '☕',
    subcategories: {
      coffee: {
        label: 'Кофе',
        items: [
          { name:'Эспрессо', desc:'', price:950, img:'images/drinks/espresso.jpg' },
          { name:'Доппио', desc:'', price:1050, img:'images/drinks/doppio.jpg' },
          { name:'Американо', desc:'', price:1050, priceNote:'1050 / 1150 / 1250', img:'images/drinks/americano.jpg' },
          { name:'Капучино', desc:'', price:1250, priceNote:'1250 / 1350 / 1450', img:'images/drinks/cappuccino.jpg' },
          { name:'Латте', desc:'', price:1350, priceNote:'1350 / 1450', img:'images/drinks/latte.jpg' },
          { name:'Мокко', desc:'', price:1550, img:'images/drinks/mocha.jpg' },
          { name:'Раф', desc:'', price:1850, img:'images/drinks/raf.jpg' },
          { name:'Flat White', desc:'', price:1350, img:'images/drinks/flat-white.jpg' },
          { name:'Фильтр-кофе', desc:'', price:1650, img:'images/drinks/filter.jpg' },
        ]
      },
      iceCoffee: {
        label: 'Холодный кофе',
        items: [
          { name:'Ice Americano', desc:'', price:1250, img:'images/drinks/ice-americano.jpg' },
          { name:'Ice Cappuccino', desc:'', price:1350, img:'images/drinks/ice-cappuccino.jpg' },
          { name:'Ice Latte', desc:'', price:1350, img:'images/drinks/ice-latte.jpg' },
          { name:'Bumble', desc:'', price:2050, img:'images/drinks/bumble.jpg' },
          { name:'Фраппучино', desc:'', price:1950, img:'images/drinks/frappuccino.jpg' },
          { name:'Эспрессо-тоник', desc:'', price:1950, img:'images/drinks/espresso-tonic.jpg' },
          { name:'Аффогато', desc:'', price:1650, img:'images/drinks/affogato.jpg' },
          { name:'Латте «Синнабон»', desc:'', price:1650, img:'images/drinks/latte-cinnabon.jpg' },
        ]
      },
      authorCoffee: {
        label: 'Авторский кофе',
        note: '350 мл',
        items: [
          { name:'Раф фисташковый', desc:'', price:1950, img:'images/drinks/raf-pistachio.jpg' },
          { name:'Раф лавандовый', desc:'', price:1750, img:'images/drinks/raf-lavender.jpg' },
          { name:'Латте карамельный', desc:'', price:1550, img:'images/drinks/latte-caramel.jpg' },
          { name:'Латте «Айриш»', desc:'', price:1550, img:'images/drinks/latte-irish.jpg' },
          { name:'Капучино медовый', desc:'', price:1650, img:'images/drinks/cappuccino-honey.jpg' },
          { name:'Flat White Cream', desc:'', price:1550, img:'images/drinks/flat-white-cream.jpg' },
        ]
      },
      noCoffee: {
        label: 'Не кофе, не чай',
        items: [
          { name:'Матча-манго', desc:'', price:1950, img:'images/drinks/matcha-mango.jpg' },
          { name:'Горячий шоколад', desc:'', price:1450, img:'images/drinks/hot-chocolate.jpg' },
          { name:'Какао', desc:'', price:1350, img:'images/drinks/cocoa.jpg' },
          { name:'Фреш апельсиновый', desc:'', price:2300, img:'images/drinks/fresh-orange.jpg' },
          { name:'Фреш яблочный', desc:'', price:1900, img:'images/drinks/fresh-apple.jpg' },
          { name:'Смузи Berry mix', desc:'', price:1750, img:'images/drinks/smoothie-berry.jpg' },
          { name:'Смузи Green boost', desc:'', price:1750, img:'images/drinks/smoothie-green.jpg' },
          { name:'Смузи Tropic energy', desc:'', price:1750, img:'images/drinks/smoothie-tropic.jpg' },
          { name:'Милкшейк', desc:'Орео / клубника / шоколад', price:1850, img:'images/drinks/milkshake.jpg' },
        ]
      },
      lemonades: {
        label: 'Фирменные лимонады',
        note: '0,45 / 1 л',
        items: [
          { name:'Вишневый лимонад', desc:'', price:1550, priceNote:'1550 / 2950', img:'images/drinks/lemonade-cherry.jpg' },
          { name:'Малина-лайм', desc:'', price:1550, priceNote:'1550 / 2950', img:'images/drinks/lemonade-rasp.jpg' },
          { name:'Ананас-лайм', desc:'', price:1550, priceNote:'1550 / 2950', img:'images/drinks/lemonade-pineapple.jpg' },
          { name:'Клубника-лайм', desc:'', price:1550, priceNote:'1550 / 2950', img:'images/drinks/lemonade-strawberry.jpg' },
          { name:'Мохито', desc:'', price:1550, priceNote:'1550 / 2950', img:'images/drinks/mojito.jpg' },
        ]
      },
      teas: {
        label: 'Фирменные чаи',
        note: '0,45 / 1 л',
        items: [
          { name:'Груша пряная', desc:'', price:1550, priceNote:'1550 / 2350', img:'images/drinks/tea-pear.jpg' },
          { name:'Малина-имбирь', desc:'', price:1550, priceNote:'1550 / 2350', img:'images/drinks/tea-rasp.jpg' },
          { name:'Манго-имбирь', desc:'', price:1550, priceNote:'1550 / 2350', img:'images/drinks/tea-mango.jpg' },
          { name:'Нават', desc:'', price:1550, priceNote:'1550 / 2350', img:'images/drinks/tea-navat.jpg' },
          { name:'Облепиха', desc:'', price:1550, priceNote:'1550 / 2350', img:'images/drinks/tea-sea-buck.jpg' },
          { name:'Чай по-казахски', desc:'', price:1550, priceNote:'1550 / 2350', img:'images/drinks/tea-kazakh.jpg' },
          { name:'Карак-чай', desc:'', price:1550, priceNote:'1550 / 2350', img:'images/drinks/tea-karak.jpg' },
        ]
      },
      leafTea: {
        label: 'Листовой чай и прочие',
        note: '0,45 / 1 л',
        items: [
          { name:'Жасмин', desc:'Листовой чай', price:850, priceNote:'850 / 1550', img:'images/drinks/tea-jasmine.jpg' },
          { name:'Зелёный', desc:'Листовой чай', price:850, priceNote:'850 / 1550', img:'images/drinks/tea-green.jpg' },
          { name:'Молочный улун', desc:'Листовой чай', price:850, priceNote:'850 / 1550', img:'images/drinks/tea-oolong.jpg' },
          { name:'Coca-Cola', desc:'', price:950, img:'images/drinks/coca-cola.jpg' },
          { name:'Cola Milaf', desc:'', price:950, img:'images/drinks/cola-milaf.jpg' },
          { name:'Сок Rich', desc:'', price:1050, img:'images/drinks/juice-rich.jpg' },
        ]
      },
    }
  }
};
