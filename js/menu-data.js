// Catalog JSON is shared with the backend seed loader; edit product fields here.
window.PAMPUSHKA_MENU_DATA = JSON.parse(String.raw`{
  "placeholderImage": "images/menu-placeholder.svg",
  "categories": [
    {
      "id": "showcase",
      "position": 0,
      "name": {
        "ru": "Витрина / Хиты",
        "kk": "Витрина / Хиттер",
        "en": "Showcase / Hits"
      },
      "subcategories": [
        {
          "id": "hits",
          "name": {
            "ru": "Хиты",
            "kk": "Хиттер",
            "en": "Favorites"
          }
        },
        {
          "id": "sets",
          "name": {
            "ru": "Сеты",
            "kk": "Жиынтықтар",
            "en": "Sets"
          }
        },
        {
          "id": "baskets",
          "name": {
            "ru": "Корзины и Рог изобилия",
            "kk": "Себеттер",
            "en": "Baskets"
          }
        }
      ]
    },
    {
      "id": "baking",
      "position": 1,
      "name": {
        "ru": "Выпечка и кулинария",
        "kk": "Пісірме және аспаздық",
        "en": "Bakery & prepared food"
      },
      "subcategories": [
        {
          "id": "savory-to-go",
          "name": {
            "ru": "Сытная с собой",
            "kk": "Алып кетуге арналған тойымды тағамдар",
            "en": "Savory to go"
          }
        },
        {
          "id": "individual",
          "name": {
            "ru": "Для себя · шт. / уп.",
            "kk": "Жеке · дана / қаптама",
            "en": "Individual · pc / pack"
          }
        },
        {
          "id": "by-weight",
          "name": {
            "ru": "К столу · кг",
            "kk": "Дастарқанға · кг",
            "en": "By weight · kg"
          }
        },
        {
          "id": "buffet",
          "name": {
            "ru": "Фуршетная · кг",
            "kk": "Фуршетке · кг",
            "en": "Buffet · kg"
          }
        }
      ]
    },
    {
      "id": "samsa",
      "position": 2,
      "name": {
        "ru": "Самса и чебуреки",
        "kk": "Самса және чебурек",
        "en": "Samsa & chebureki"
      },
      "subcategories": [
        {
          "id": "piece",
          "name": {
            "ru": "Поштучно",
            "kk": "Данамен",
            "en": "By the piece"
          }
        },
        {
          "id": "buffet",
          "name": {
            "ru": "Фуршетные · кг",
            "kk": "Фуршетке · кг",
            "en": "Buffet · kg"
          }
        }
      ]
    },
    {
      "id": "pies",
      "position": 3,
      "name": {
        "ru": "Пироги и торты",
        "kk": "Бәліштер мен торттар",
        "en": "Pies & cakes"
      },
      "subcategories": [
        {
          "id": "savory-pies",
          "name": {
            "ru": "Мясные и сытные",
            "kk": "Етті және тойымды",
            "en": "Savory pies"
          }
        },
        {
          "id": "shortcrust-pies",
          "name": {
            "ru": "Песочные пироги",
            "kk": "Құмды қамыр бәліштері",
            "en": "Shortcrust pies"
          }
        },
        {
          "id": "sponge-pies",
          "name": {
            "ru": "Бисквитные пироги",
            "kk": "Бисквит бәліштері",
            "en": "Sponge cakes"
          }
        },
        {
          "id": "cakes",
          "name": {
            "ru": "Торты",
            "kk": "Торттар",
            "en": "Cakes"
          }
        }
      ]
    },
    {
      "id": "buns",
      "position": 4,
      "name": {
        "ru": "Булочки и хлеб",
        "kk": "Тоқаштар мен нан",
        "en": "Buns & bread"
      },
      "subcategories": [
        {
          "id": "buns-by-weight",
          "name": {
            "ru": "Булочки · кг",
            "kk": "Тоқаштар · кг",
            "en": "Buns · kg"
          }
        },
        {
          "id": "baursaks",
          "name": {
            "ru": "Баурсаки · кг",
            "kk": "Бауырсақ · кг",
            "en": "Baursaks · kg"
          }
        },
        {
          "id": "bread",
          "name": {
            "ru": "Хлеб и разное",
            "kk": "Нан және басқа өнімдер",
            "en": "Bread & more"
          }
        }
      ]
    },
    {
      "id": "cookies",
      "position": 5,
      "name": {
        "ru": "Печенье и сладости",
        "kk": "Печенье мен тәттілер",
        "en": "Cookies & sweets"
      },
      "subcategories": [
        {
          "id": "tea-cookies",
          "name": {
            "ru": "Печенье к чаю · кг",
            "kk": "Шайға арналған печенье · кг",
            "en": "Tea cookies · kg"
          }
        }
      ]
    },
    {
      "id": "semifinished",
      "position": 6,
      "name": {
        "ru": "Полуфабрикаты",
        "kk": "Жартылай дайын өнімдер",
        "en": "Ready-to-cook"
      },
      "subcategories": [
        {
          "id": "dumplings-meat",
          "name": {
            "ru": "Лепка и мясные",
            "kk": "Қолмен түйілген және ет өнімдері",
            "en": "Dumplings & meat"
          }
        },
        {
          "id": "dough-cheesecakes",
          "name": {
            "ru": "Тесто и сырники",
            "kk": "Қамыр және сырниктер",
            "en": "Dough & syrniki"
          }
        }
      ]
    },
    {
      "id": "preserves",
      "position": 7,
      "name": {
        "ru": "Домашние заготовки",
        "kk": "Үй дайындамалары",
        "en": "Homemade preserves"
      },
      "subcategories": [
        {
          "id": "compotes",
          "name": {
            "ru": "Компоты",
            "kk": "Компоттар",
            "en": "Compotes"
          }
        },
        {
          "id": "jams",
          "name": {
            "ru": "Варенье",
            "kk": "Тосаптар",
            "en": "Jams"
          }
        },
        {
          "id": "salads",
          "name": {
            "ru": "Салаты",
            "kk": "Салаттар",
            "en": "Salads"
          }
        },
        {
          "id": "pickles",
          "name": {
            "ru": "Соленья",
            "kk": "Тұздалған көкөністер",
            "en": "Pickles"
          }
        }
      ]
    }
  ],
  "branches": [
    {
      "id": "branch-01-uly-dala-67",
      "name": {
        "ru": "Проспект Улы Дала, 67",
        "kk": "Проспект Улы Дала, 67",
        "en": "Проспект Улы Дала, 67"
      },
      "address": "Проспект Улы Дала, 67"
    },
    {
      "id": "branch-02-uly-dala-31",
      "name": {
        "ru": "Проспект Улы Дала, 31",
        "kk": "Проспект Улы Дала, 31",
        "en": "Проспект Улы Дала, 31"
      },
      "address": "Проспект Улы Дала, 31"
    },
    {
      "id": "branch-03-rozy-baglanovoy-6-4",
      "name": {
        "ru": "Улица Розы Баглановой, 6/4",
        "kk": "Улица Розы Баглановой, 6/4",
        "en": "Улица Розы Баглановой, 6/4"
      },
      "address": "Улица Розы Баглановой, 6/4"
    },
    {
      "id": "branch-04-stepana-razina-lane-18b",
      "name": {
        "ru": "1-й переулок Степана Разина, 18Б",
        "kk": "1-й переулок Степана Разина, 18Б",
        "en": "1-й переулок Степана Разина, 18Б"
      },
      "address": "1-й переулок Степана Разина, 18Б"
    },
    {
      "id": "branch-05-manhattan-4-aiteke-bi-14",
      "name": {
        "ru": "ЖК Manhattan-4, улица Айтеке би, 14",
        "kk": "ЖК Manhattan-4, улица Айтеке би, 14",
        "en": "ЖК Manhattan-4, улица Айтеке би, 14"
      },
      "address": "ЖК Manhattan-4, улица Айтеке би, 14"
    },
    {
      "id": "branch-06-akhmet-baitursynuly-47",
      "name": {
        "ru": "Улица Ахмет Байтурсынулы, 47",
        "kk": "Улица Ахмет Байтурсынулы, 47",
        "en": "Улица Ахмет Байтурсынулы, 47"
      },
      "address": "Улица Ахмет Байтурсынулы, 47"
    },
    {
      "id": "branch-07-abylaikhan-52",
      "name": {
        "ru": "Проспект Абылай хана, 52",
        "kk": "Проспект Абылай хана, 52",
        "en": "Проспект Абылай хана, 52"
      },
      "address": "Проспект Абылай хана, 52"
    },
    {
      "id": "branch-08-rakymzhan-koshkarbaev-27-1",
      "name": {
        "ru": "Проспект Ракымжан Кошкарбаев, 27/1",
        "kk": "Проспект Ракымжан Кошкарбаев, 27/1",
        "en": "Проспект Ракымжан Кошкарбаев, 27/1"
      },
      "address": "Проспект Ракымжан Кошкарбаев, 27/1"
    },
    {
      "id": "branch-09-kanysh-satpaev-24",
      "name": {
        "ru": "Улица Каныш Сатпаев, 24",
        "kk": "Улица Каныш Сатпаев, 24",
        "en": "Улица Каныш Сатпаев, 24"
      },
      "address": "Улица Каныш Сатпаев, 24"
    },
    {
      "id": "branch-10-sauran-3-1",
      "name": {
        "ru": "Улица Сауран, 3/1",
        "kk": "Улица Сауран, 3/1",
        "en": "Улица Сауран, 3/1"
      },
      "address": "Улица Сауран, 3/1"
    },
    {
      "id": "branch-11-ilyas-omarov-19",
      "name": {
        "ru": "Улица Илияс Омаров, 19",
        "kk": "Улица Илияс Омаров, 19",
        "en": "Улица Илияс Омаров, 19"
      },
      "address": "Улица Илияс Омаров, 19"
    },
    {
      "id": "branch-12-kerei-zhanibek-khandar-15",
      "name": {
        "ru": "Улица Керей, Жанибек хандар, 15",
        "kk": "Улица Керей, Жанибек хандар, 15",
        "en": "Улица Керей, Жанибек хандар, 15"
      },
      "address": "Улица Керей, Жанибек хандар, 15"
    },
    {
      "id": "branch-13-e-15-13-1",
      "name": {
        "ru": "Улица Е-15, 13/1",
        "kk": "Улица Е-15, 13/1",
        "en": "Улица Е-15, 13/1"
      },
      "address": "Улица Е-15, 13/1"
    },
    {
      "id": "branch-14-shokana-ualikhanova-13",
      "name": {
        "ru": "Улица Шокана Уалиханова, 13",
        "kk": "Улица Шокана Уалиханова, 13",
        "en": "Улица Шокана Уалиханова, 13"
      },
      "address": "Улица Шокана Уалиханова, 13"
    },
    {
      "id": "branch-15-sagadat-nurmagambetov-29",
      "name": {
        "ru": "Улица Сагадат Нурмагамбетов, 29",
        "kk": "Улица Сагадат Нурмагамбетов, 29",
        "en": "Улица Сагадат Нурмагамбетов, 29"
      },
      "address": "Улица Сагадат Нурмагамбетов, 29"
    },
    {
      "id": "branch-16-bukhar-zhyrau-42",
      "name": {
        "ru": "Улица Бухар жырау, 42",
        "kk": "Улица Бухар жырау, 42",
        "en": "Улица Бухар жырау, 42"
      },
      "address": "Улица Бухар жырау, 42"
    },
    {
      "id": "branch-17-shamshi-kaldaikakova-23a",
      "name": {
        "ru": "Улица Шамши Калдаяков, 23а",
        "kk": "Улица Шамши Калдаяков, 23а",
        "en": "Улица Шамши Калдаяков, 23а"
      },
      "address": "Улица Шамши Калдаяков, 23а"
    },
    {
      "id": "branch-18-berdibek-sokpakbaev-5",
      "name": {
        "ru": "Улица Бердибек Сокпакбаев, 5",
        "kk": "Улица Бердибек Сокпакбаев, 5",
        "en": "Улица Бердибек Сокпакбаев, 5"
      },
      "address": "Улица Бердибек Сокпакбаев, 5"
    },
    {
      "id": "branch-19-akhmet-baitursynuly-32-4",
      "name": {
        "ru": "Улица Ахмет Байтурсынулы, 32/4",
        "kk": "Улица Ахмет Байтурсынулы, 32/4",
        "en": "Улица Ахмет Байтурсынулы, 32/4"
      },
      "address": "Улица Ахмет Байтурсынулы, 32/4"
    },
    {
      "id": "branch-20-bogenbay-batyra-1",
      "name": {
        "ru": "Проспект Богенбай батыра, 1",
        "kk": "Проспект Богенбай батыра, 1",
        "en": "Проспект Богенбай батыра, 1"
      },
      "address": "Проспект Богенбай батыра, 1"
    }
  ],
  "items": [
    {
      "id": "baking-savory-to-go-pirozhki-s-kartoshkoi-piece",
      "category": "baking",
      "subcategory": "savory-to-go",
      "name_ru": "Пирожки с картошкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 350,
      "unit": "piece",
      "size": "",
      "featured": true
    },
    {
      "id": "baking-savory-to-go-pirozhki-s-kapustoi-piece",
      "category": "baking",
      "subcategory": "savory-to-go",
      "name_ru": "Пирожки с капустой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 350,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-savory-to-go-kruassan-s-kuritsei-i-syrom-piece",
      "category": "baking",
      "subcategory": "savory-to-go",
      "name_ru": "Круассан с курицей и сыром",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-savory-to-go-panini-s-kuritsei-i-syrom-piece",
      "category": "baking",
      "subcategory": "savory-to-go",
      "name_ru": "Панини с курицей и сыром",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 1900,
      "unit": "piece",
      "size": "",
      "featured": true
    },
    {
      "id": "baking-savory-to-go-pitstsa-mini-piece",
      "category": "baking",
      "subcategory": "savory-to-go",
      "name_ru": "Пицца мини",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 720,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-savory-to-go-sosiski-v-teste-piece",
      "category": "baking",
      "subcategory": "savory-to-go",
      "name_ru": "Сосиски в тесте",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 400,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-keks-tashkentskii-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Кекс ташкентский",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 1700,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-tartaletka-s-orekhami-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Тарталетка с орехами",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 500,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-tartaletka-s-shokoladom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Тарталетка с шоколадом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 450,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-tartaletka-s-varenoi-sgushchenkoi-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Тарталетка с варёной сгущёнкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 450,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-tartaletki-pack",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Тарталетки",
      "name_kz": "",
      "name_en": "",
      "description": "Продаётся упаковкой.",
      "price": 1620,
      "unit": "pack",
      "size": "12 шт.",
      "featured": false
    },
    {
      "id": "baking-individual-kapkeik-slivochnyi-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Капкейк сливочный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 700,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-kapkeik-shokoladnyi-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Капкейк шоколадный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 700,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-tart-limonnyi-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Тарт лимонный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 740,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-tart-karamelnyi-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Тарт карамельный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 800,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-vupi-pai-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Вупи-пай",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 700,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-bliny-s-tvorogom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Блины с творогом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 410,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-bliny-s-tvorogom-i-bananom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Блины с творогом и бананом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 440,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-bliny-so-sgushchenkoi-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Блины со сгущёнкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 410,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-bliny-s-myasom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Блины с мясом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 490,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-bliny-s-kuritsei-i-gribami-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Блины с курицей и грибами",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 490,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-korzhik-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Коржик",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 250,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-lakomka-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Лакомка",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 500,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-medovaya-pampushka-s-tvorogom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Медовая пампушка с творогом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 540,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-syrnaya-lepeshka-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Сырная лепёшка",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 500,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-sloika-s-yablokami-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Слойка с яблоками",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 500,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-sochnik-s-tvorogom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Сочник с творогом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 470,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-morkovnoe-pirozhnoe-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Морковное пирожное",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 700,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-shokoladnoe-pirozhnoe-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Шоколадное пирожное",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 700,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-kartoshka-s-kremom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Картошка с кремом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 450,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-kartoshka-shokoladnaya-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Картошка шоколадная",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 450,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-chak-chak-s-medom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Чак-чак с мёдом",
      "name_kz": "",
      "name_en": "",
      "description": "Порционный.",
      "price": 500,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-muraveinik-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Муравейник",
      "name_kz": "",
      "name_en": "",
      "description": "Порционный.",
      "price": 450,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-kruassan-bez-napolneniya-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Круассан без наполнения",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 450,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-kruassan-s-shokoladom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Круассан с шоколадом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 490,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-kruassan-s-syrom-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Круассан с сыром",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 490,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-individual-kruassan-so-sgushchenkoi-piece",
      "category": "baking",
      "subcategory": "individual",
      "name_ru": "Круассан со сгущёнкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 490,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-beze-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Безе",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 6200,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-bliny-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Блины",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-vafli-trubochki-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Вафли трубочки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-vafli-kulechkom-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Вафли кулечком",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-damskie-palchiki-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Дамские пальчики",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5900,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-keksy-so-sgushchenkoi-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Кексы со сгущёнкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-keksy-yagodnye-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Кексы ягодные",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2900,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-kosichka-rulet-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Косичка рулет",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-muraveinik-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Муравейник",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4100,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-oreshki-so-sgushchenkoi-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Орешки со сгущёнкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-oreshki-s-mindalem-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Орешки с миндалем",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 6100,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-ponchiki-shokoladnye-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Пончики шоколадные",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4400,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-trubochki-s-kremom-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Трубочки с кремом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-khvorost-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Хворост",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-khvorost-mini-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Хворост мини",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-chak-chak-so-sgushchenkoi-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Чак-чак со сгущёнкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-chak-chak-s-medom-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Чак-чак с мёдом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-chak-chak-zagotovka-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Чак-чак (заготовка)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-by-weight-eklery-so-slivochnym-kremom-kg",
      "category": "baking",
      "subcategory": "by-weight",
      "name_ru": "Эклеры со сливочным кремом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4900,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-buffet-vareniki-s-kartoshkoi-zharenye-kg",
      "category": "baking",
      "subcategory": "buffet",
      "name_ru": "Вареники с картошкой / жареные",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-buffet-kruassany-s-shokoladom-furshet-kg",
      "category": "baking",
      "subcategory": "buffet",
      "name_ru": "Круассаны с шоколадом (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4200,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-buffet-kruassany-so-sgushchenkoi-furshet-kg",
      "category": "baking",
      "subcategory": "buffet",
      "name_ru": "Круассаны со сгущёнкой (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4200,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "baking-buffet-kruassany-s-malinoi-furshet-kg",
      "category": "baking",
      "subcategory": "buffet",
      "name_ru": "Круассаны с малиной (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-piece-samsa-s-myasom-uigurskaya-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Самса с мясом, уйгурская",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 480,
      "unit": "piece",
      "size": "",
      "featured": true
    },
    {
      "id": "samsa-piece-samsa-s-kuritsei-uigurskaya-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Самса с курицей, уйгурская",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 460,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-piece-samsa-s-myasom-sloenaya-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Самса с мясом, слоёная",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 460,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-piece-samsa-s-kuritsei-sloenaya-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Самса с курицей, слоёная",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 440,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-piece-samsa-s-syrom-sloenaya-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Самса с сыром, слоёная",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 360,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-piece-samsa-s-tykvoi-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Самса с тыквой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 460,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-piece-chebureki-ovalnye-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Чебуреки овальные",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 440,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-piece-chebureki-kruglye-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Чебуреки круглые",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 450,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-piece-chebureki-bolshie-piece",
      "category": "samsa",
      "subcategory": "piece",
      "name_ru": "Чебуреки большие",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 650,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-buffet-samsa-s-myasom-uigurskaya-furshet-kg",
      "category": "samsa",
      "subcategory": "buffet",
      "name_ru": "Самса с мясом, уйгурская (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5600,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-buffet-samsa-s-kuritsei-uigurskaya-furshet-kg",
      "category": "samsa",
      "subcategory": "buffet",
      "name_ru": "Самса с курицей, уйгурская (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5600,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-buffet-samsa-s-myasom-sloenaya-furshet-kg",
      "category": "samsa",
      "subcategory": "buffet",
      "name_ru": "Самса с мясом, слоёная (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-buffet-samsa-s-kuritsei-sloenaya-furshet-kg",
      "category": "samsa",
      "subcategory": "buffet",
      "name_ru": "Самса с курицей, слоёная (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-buffet-samsa-s-syrom-sloenaya-furshet-kg",
      "category": "samsa",
      "subcategory": "buffet",
      "name_ru": "Самса с сыром, слоёная (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4400,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "samsa-buffet-chebureki-zharenye-furshet-kg",
      "category": "samsa",
      "subcategory": "buffet",
      "name_ru": "Чебуреки жареные (фуршет)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "pies-savory-pies-pechenochnyi-pirog-kg",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Печёночный пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5000,
      "unit": "kg",
      "size": "h -21 см.",
      "featured": false
    },
    {
      "id": "pies-savory-pies-myasnoi-pirog-piece",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Мясной пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "piece",
      "size": "h -27 см.",
      "featured": true
    },
    {
      "id": "pies-savory-pies-myasnoi-pirog-piece-2",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Мясной пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2750,
      "unit": "piece",
      "size": "h -21 см.",
      "featured": true
    },
    {
      "id": "pies-savory-pies-kurinyi-pirog-piece",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Куриный пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5300,
      "unit": "piece",
      "size": "h -27 см.",
      "featured": false
    },
    {
      "id": "pies-savory-pies-kurinyi-pirog-piece-2",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Куриный пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2650,
      "unit": "piece",
      "size": "h -21 см.",
      "featured": false
    },
    {
      "id": "pies-savory-pies-myasnoi-pirog-s-kartoshkoi-piece",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Мясной пирог с картошкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "piece",
      "size": "h -27 см.",
      "featured": false
    },
    {
      "id": "pies-savory-pies-myasnoi-pirog-s-kartoshkoi-piece-2",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Мясной пирог с картошкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2750,
      "unit": "piece",
      "size": "h -21 см.",
      "featured": false
    },
    {
      "id": "pies-savory-pies-myasnoi-pirog-s-tykvoi-piece",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Мясной пирог с тыквой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "piece",
      "size": "h -27 см.",
      "featured": false
    },
    {
      "id": "pies-savory-pies-myasnoi-pirog-s-tykvoi-piece-2",
      "category": "pies",
      "subcategory": "savory-pies",
      "name_ru": "Мясной пирог с тыквой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2750,
      "unit": "piece",
      "size": "h -21 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-banoffi-pai-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Баноффи пай",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4700,
      "unit": "piece",
      "size": "h -20 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-blinnyi-pirog-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Блинный пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3400,
      "unit": "piece",
      "size": "h -23 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-vostochnyi-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Восточный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "piece",
      "size": "h -23 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-karamelnyi-pirog-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Карамельный пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4900,
      "unit": "piece",
      "size": "h -23 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-korolevskaya-vatrushka-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Королевская ватрушка",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "piece",
      "size": "h -23 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-miks-pirogov-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Микс пирогов",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3800,
      "unit": "piece",
      "size": "h -24 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-miks-smetannik-dzhem-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Микс сметанник (джем)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-oreo-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Орео",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "piece",
      "size": "h -24 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-ornament-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Орнамент",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3100,
      "unit": "piece",
      "size": "22 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-rafaello-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Рафаэлло",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3400,
      "unit": "piece",
      "size": "h -23 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-smetannik-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Сметанник",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "piece",
      "size": "h -23 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-tvorozhnyi-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Творожный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "piece",
      "size": "h -23 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-tvorozhno-shokoladnyi-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Творожно-шоколадный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-tary-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Тары",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "piece",
      "size": "h -24 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-fruktovyi-pirog-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Фруктовый пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "piece",
      "size": "h -20 см.",
      "featured": false
    },
    {
      "id": "pies-shortcrust-pies-yagodnyi-pirog-piece",
      "category": "pies",
      "subcategory": "shortcrust-pies",
      "name_ru": "Ягодный пирог",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "piece",
      "size": "h -23 см.",
      "featured": false
    },
    {
      "id": "pies-sponge-pies-limonnik-piece",
      "category": "pies",
      "subcategory": "sponge-pies",
      "name_ru": "Лимонник",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3100,
      "unit": "piece",
      "size": "h -22 см.",
      "featured": false
    },
    {
      "id": "pies-sponge-pies-roza-s-malinovym-dzhemom-piece",
      "category": "pies",
      "subcategory": "sponge-pies",
      "name_ru": "Роза с малиновым джемом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3400,
      "unit": "piece",
      "size": "h -22 см.",
      "featured": false
    },
    {
      "id": "pies-sponge-pies-tashkentskii-piece",
      "category": "pies",
      "subcategory": "sponge-pies",
      "name_ru": "Ташкентский",
      "name_kz": "",
      "name_en": "",
      "description": "Маленький.",
      "price": 3200,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "pies-sponge-pies-sharlotka-s-yablokami-piece",
      "category": "pies",
      "subcategory": "sponge-pies",
      "name_ru": "Шарлотка с яблоками",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3300,
      "unit": "piece",
      "size": "h -22 см.",
      "featured": false
    },
    {
      "id": "pies-cakes-pirog-medovyi-piece",
      "category": "pies",
      "subcategory": "cakes",
      "name_ru": "Пирог медовый",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4200,
      "unit": "piece",
      "size": "h -22 см.",
      "featured": false
    },
    {
      "id": "pies-cakes-molochnaya-devochka-piece",
      "category": "pies",
      "subcategory": "cakes",
      "name_ru": "Молочная девочка",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 8000,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "pies-cakes-tort-medovyi-kg",
      "category": "pies",
      "subcategory": "cakes",
      "name_ru": "Торт медовый",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4900,
      "unit": "kg",
      "size": "h -21 см.",
      "featured": false
    },
    {
      "id": "pies-cakes-tvorozhnyi-tort-kg",
      "category": "pies",
      "subcategory": "cakes",
      "name_ru": "Творожный торт",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "h -21 см.",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-vatrushki-s-dzhemom-tvorogom-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "Ватрушки с джемом / творогом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2200,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-prostye-bulochki-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "Простые булочки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-pampushka-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "Пампушка",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "kg",
      "size": "",
      "featured": true
    },
    {
      "id": "buns-buns-by-weight-rogaliki-s-makom-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "Рогалики с маком",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-roza-s-tvorogom-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "Роза с творогом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2300,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-s-tvorogom-i-izyumom-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "С творогом и изюмом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2600,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-so-sgushchenkoi-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "Со сгущёнкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2400,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-s-kuragoi-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "С курагой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2200,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-s-vanilnym-kremom-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "С ванильным кремом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2200,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-sinnabon-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "Синнабон",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3300,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-buns-by-weight-makovye-bulochki-kg",
      "category": "buns",
      "subcategory": "buns-by-weight",
      "name_ru": "Маковые булочки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-baursaks-baursaki-klassicheskie-kg",
      "category": "buns",
      "subcategory": "baursaks",
      "name_ru": "Баурсаки классические",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 1700,
      "unit": "kg",
      "size": "",
      "featured": true
    },
    {
      "id": "buns-baursaks-baursaki-melkie-kg",
      "category": "buns",
      "subcategory": "baursaks",
      "name_ru": "Баурсаки мелкие",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-bread-shelpek-piece",
      "category": "buns",
      "subcategory": "bread",
      "name_ru": "Шелпек",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 310,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-bread-khleb-550-gr-piece",
      "category": "buns",
      "subcategory": "bread",
      "name_ru": "Хлеб (550 гр.)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 250,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-bread-khleb-piece",
      "category": "buns",
      "subcategory": "bread",
      "name_ru": "Хлеб",
      "name_kz": "",
      "name_en": "",
      "description": "Маленький.",
      "price": 200,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-bread-khleb-s-kunzhutom-piece",
      "category": "buns",
      "subcategory": "bread",
      "name_ru": "Хлеб с кунжутом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 200,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-bread-lepeshka-350-gr-piece",
      "category": "buns",
      "subcategory": "bread",
      "name_ru": "Лепёшка (350 гр.)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 300,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-bread-sukhari-baursaki-kg",
      "category": "buns",
      "subcategory": "bread",
      "name_ru": "Сухари (баурсаки)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 1500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "buns-bread-sukhari-bulochki-kg",
      "category": "buns",
      "subcategory": "bread",
      "name_ru": "Сухари (булочки)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-abrikosovoe-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Абрикосовое",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-belosnezhka-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Белоснежка",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3300,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-vareniki-s-tvorogom-pechene-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Вареники с творогом (печенье)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-elochka-v-shokolade-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Ёлочка в шоколаде",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-zolotinka-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Золотинка",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3100,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-zvezdochki-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Звёздочки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-zvezdochki-v-shokolade-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Звёздочки в шоколаде",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-konvertik-schastya-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Конвертик счастья",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-koltso-s-kunzhutom-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Кольцо с кунжутом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3200,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-koltso-s-orekhami-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Кольцо с орехами",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-kulek-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Кулёк",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3400,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-kurabe-s-dzhemom-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Курабье с джемом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2800,
      "unit": "kg",
      "size": "",
      "featured": true
    },
    {
      "id": "cookies-tea-cookies-kurabe-s-makom-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Курабье с маком",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-kuki-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Куки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-korzina-s-vishnevym-dzhemom-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Корзина с вишнёвым джемом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-limonnoe-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Лимонное",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3200,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-luna-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Луна",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-rakushka-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Ракушка",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4700,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-rogaliki-s-makom-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Рогалики с маком",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-rogaliki-s-vanilnym-kremom-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Рогалики с ванильным кремом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-semechki-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Семечки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3700,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-serdechki-s-dzhemom-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Сердечки с джемом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-serdechki-v-shokolade-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Сердечки в шоколаде",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-trubochki-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Трубочки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-chelovechki-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Человечки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-shokoladnoe-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Шоколадное",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-love-slivochnyi-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Love сливочный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "cookies-tea-cookies-love-shokoladnyi-kg",
      "category": "cookies",
      "subcategory": "tea-cookies",
      "name_ru": "Love шоколадный",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-vareniki-s-kartoshkoi-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Вареники с картошкой",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-vareniki-s-tvorogom-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Вареники с творогом",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-vareniki-raznotsvetnye-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Вареники разноцветные",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 3800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-golubtsy-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Голубцы",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-manty-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Манты",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 6300,
      "unit": "kg",
      "size": "",
      "featured": true
    },
    {
      "id": "semifinished-dumplings-meat-kotlety-govyazhi-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Котлеты говяжьи",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 6300,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-kotlety-kurinye-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Котлеты куриные",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4800,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-pelmeni-govyazhi-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Пельмени говяжьи",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 6000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-pelmeni-raznotsvetnye-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Пельмени разноцветные",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 7000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-tefteli-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Тефтели",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-frikadelki-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Фрикадельки",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 6300,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dumplings-meat-farsh-kg",
      "category": "semifinished",
      "subcategory": "dumplings-meat",
      "name_ru": "Фарш",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 6300,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dough-cheesecakes-lagman-kg",
      "category": "semifinished",
      "subcategory": "dough-cheesecakes",
      "name_ru": "Лагман",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2400,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dough-cheesecakes-testo-dlya-mant-kg",
      "category": "semifinished",
      "subcategory": "dough-cheesecakes",
      "name_ru": "Тесто для мант",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dough-cheesecakes-zhaima-kg",
      "category": "semifinished",
      "subcategory": "dough-cheesecakes",
      "name_ru": "Жайма",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dough-cheesecakes-drozhzhevoe-testo-kg",
      "category": "semifinished",
      "subcategory": "dough-cheesecakes",
      "name_ru": "Дрожжевое тесто",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 1600,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dough-cheesecakes-syrniki-kg",
      "category": "semifinished",
      "subcategory": "dough-cheesecakes",
      "name_ru": "Сырники",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "semifinished-dough-cheesecakes-syrniki-s-semenami-chia-kg",
      "category": "semifinished",
      "subcategory": "dough-cheesecakes",
      "name_ru": "Сырники с семенами чиа",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 5100,
      "unit": "kg",
      "size": "",
      "featured": false
    },
    {
      "id": "showcase-sets-set-na-6-7-person-set",
      "category": "showcase",
      "subcategory": "sets",
      "name_ru": "Сет на 6–7 персон",
      "name_kz": "",
      "name_en": "",
      "description": "Состав: 1. Фруктовый пирог (1 шт.), 2. Круассаны с джемом (500 гр.), 3. Баурсаки (500 гр.), 4. Эклеры (500 гр.), 5. Чак-чак с мёдом (10 шт.), 6. Фуршет уйгурская самса с курицей (500 гр.), 7. Фуршетные чебуреки с мясом (500 гр.).",
      "price": 19550,
      "unit": "set",
      "size": "",
      "featured": true
    },
    {
      "id": "showcase-sets-set-na-10-12-person-set",
      "category": "showcase",
      "subcategory": "sets",
      "name_ru": "Сет на 10–12 персон",
      "name_kz": "",
      "name_en": "",
      "description": "Состав: 1. Мясной пирог (1 шт.), 2. Печёночный пирог (1 шт.), 3. Восточный пирог (1 шт.), 4. Баноффи пай (1 шт.), 5. Баурсаки (1 кг), 6. Булочки пампушка (1 кг), 7. Чак-чак с мёдом (10 шт.), 8. Муравейник (10 шт.).",
      "price": 32900,
      "unit": "set",
      "size": "",
      "featured": true
    },
    {
      "id": "showcase-sets-set-na-12-16-person-set",
      "category": "showcase",
      "subcategory": "sets",
      "name_ru": "Сет на 12–16 персон",
      "name_kz": "",
      "name_en": "",
      "description": "Состав: 1. Мясной пирог (1 шт.), 2. Печёночный пирог (1 шт.), 3. Фуршетная уйгурская самса с мясом (1 кг), 4. Фуршетные вареники с картошкой (1 кг), 5. Ягодный пирог (1 шт.), 6. Ташкентский пирог (1 шт.), 7. Круассаны с малиновым джемом (1 кг), 8. Баурсаки (1.5 кг), 9. Чак-чак с мёдом (1 кг), 10. Муравейник (1 кг).",
      "price": 41750,
      "unit": "set",
      "size": "",
      "featured": true
    },
    {
      "id": "showcase-baskets-rog-izobiliya-piece",
      "category": "showcase",
      "subcategory": "baskets",
      "name_ru": "Рог изобилия",
      "name_kz": "",
      "name_en": "",
      "description": "Состав: чебуреки (300 гр.), самса мясная (300 гр.), самса куриная (300 гр.), самса с сыром (300 гр.), баурсаки мелкие (300 гр.).",
      "price": 12000,
      "unit": "piece",
      "size": "42–43 см, 1 кг с наполнением",
      "featured": true
    },
    {
      "id": "showcase-baskets-sdobnaya-korzina-piece",
      "category": "showcase",
      "subcategory": "baskets",
      "name_ru": "Сдобная корзина",
      "name_kz": "",
      "name_en": "",
      "description": "Наполнение: булочки в ассортименте.",
      "price": 11000,
      "unit": "piece",
      "size": "общий вес 3,5 кг",
      "featured": true
    },
    {
      "id": "showcase-baskets-korzina-s-baursakami-piece",
      "category": "showcase",
      "subcategory": "baskets",
      "name_ru": "Корзина с баурсаками",
      "name_kz": "",
      "name_en": "",
      "description": "Наполнение: баурсаки.",
      "price": 6500,
      "unit": "piece",
      "size": "общий вес 3,5 кг",
      "featured": true
    },
    {
      "id": "showcase-baskets-sdobnaya-korzina-pustaya-piece",
      "category": "showcase",
      "subcategory": "baskets",
      "name_ru": "Сдобная корзина (пустая)",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 4500,
      "unit": "piece",
      "size": "",
      "featured": false
    },
    {
      "id": "showcase-baskets-rog-izobiliya-piece-2",
      "category": "showcase",
      "subcategory": "baskets",
      "name_ru": "Рог изобилия",
      "name_kz": "",
      "name_en": "",
      "description": "Пустой.",
      "price": 4500,
      "unit": "piece",
      "size": "",
      "featured": true
    },
    {
      "id": "preserves-compotes-abrikos-vishnya-sliva-jar",
      "category": "preserves",
      "subcategory": "compotes",
      "name_ru": "Абрикос, вишня, слива",
      "name_kz": "Өрік, шие, қара өрік",
      "name_en": "",
      "description": "",
      "price": 2500,
      "unit": "jar",
      "size": "2 л",
      "featured": false
    },
    {
      "id": "preserves-jams-malinovoe-varene-jar",
      "category": "preserves",
      "subcategory": "jams",
      "name_ru": "Малиновое варенье",
      "name_kz": "Таңқурай тосабы",
      "name_en": "",
      "description": "",
      "price": 3200,
      "unit": "jar",
      "size": "0,5 л",
      "featured": false
    },
    {
      "id": "preserves-jams-varene-iz-chernoi-smorodiny-jar",
      "category": "preserves",
      "subcategory": "jams",
      "name_ru": "Варенье из чёрной смородины",
      "name_kz": "Қарақат тосабы",
      "name_en": "",
      "description": "",
      "price": 2200,
      "unit": "jar",
      "size": "0,5 л",
      "featured": false
    },
    {
      "id": "preserves-jams-abrikosovoe-varene-jar",
      "category": "preserves",
      "subcategory": "jams",
      "name_ru": "Абрикосовое варенье",
      "name_kz": "Өрік тосабы",
      "name_en": "",
      "description": "",
      "price": 2000,
      "unit": "jar",
      "size": "0,5 л",
      "featured": false
    },
    {
      "id": "preserves-salads-salat-iz-baklazhanov-jar",
      "category": "preserves",
      "subcategory": "salads",
      "name_ru": "Салат из баклажанов",
      "name_kz": "Баклажан салаты",
      "name_en": "",
      "description": "",
      "price": 2700,
      "unit": "jar",
      "size": "0,7 л",
      "featured": false
    },
    {
      "id": "preserves-salads-lecho-jar",
      "category": "preserves",
      "subcategory": "salads",
      "name_ru": "Лечо",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2400,
      "unit": "jar",
      "size": "0,7 л",
      "featured": false
    },
    {
      "id": "preserves-salads-ovoshchnaya-ikra-jar",
      "category": "preserves",
      "subcategory": "salads",
      "name_ru": "Овощная икра",
      "name_kz": "Көкөніс уылдырығы",
      "name_en": "",
      "description": "",
      "price": 2200,
      "unit": "jar",
      "size": "0,5 л",
      "featured": false
    },
    {
      "id": "preserves-salads-adzhika-jar",
      "category": "preserves",
      "subcategory": "salads",
      "name_ru": "Аджика",
      "name_kz": "",
      "name_en": "",
      "description": "",
      "price": 2300,
      "unit": "jar",
      "size": "0,5 л",
      "featured": false
    },
    {
      "id": "preserves-pickles-ogurtsy-solenye-jar",
      "category": "preserves",
      "subcategory": "pickles",
      "name_ru": "Огурцы солёные",
      "name_kz": "Қияр",
      "name_en": "",
      "description": "",
      "price": 3000,
      "unit": "jar",
      "size": "2 л",
      "featured": false
    },
    {
      "id": "preserves-pickles-pomidory-solenye-jar",
      "category": "preserves",
      "subcategory": "pickles",
      "name_ru": "Помидоры солёные",
      "name_kz": "Қызанақ",
      "name_en": "",
      "description": "",
      "price": 3000,
      "unit": "jar",
      "size": "2 л",
      "featured": false
    }
  ]
}`);
window.menuCategories = window.PAMPUSHKA_MENU_DATA.categories;
window.menuBranches = window.PAMPUSHKA_MENU_DATA.branches;
window.PAMPUSHKA_PLACEHOLDER_IMAGE = window.PAMPUSHKA_MENU_DATA.placeholderImage;
window.menuItems = window.PAMPUSHKA_MENU_DATA.items.map((item) => ({
  ...item,
  image: window.PAMPUSHKA_PLACEHOLDER_IMAGE,
  name: { ru: item.name_ru, kk: item.name_kz || item.name_ru, en: item.name_en || item.name_ru }
}));
