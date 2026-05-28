import type { Locale } from '../types'

export type ProductSpec = {
  label: Record<Locale, string>
  value: string
}

export type ProductDetail = {
  specs: ProductSpec[]
  features: Record<Locale, string[]>
  imageIndex: number
}

export const productDetails: ProductDetail[] = [
  // 0: Самоклеящаяся бумага глянц (Китай) 50×70
  {
    specs: [
      { label: { ru: 'Тип', uz: 'Tur', en: 'Type' }, value: 'Глянцевая' },
      { label: { ru: 'Формат', uz: 'Format', en: 'Format' }, value: '50×70 см' },
      { label: { ru: 'В упаковке', uz: 'Qadoqda', en: 'Pack qty' }, value: '200 листов' },
      { label: { ru: 'Цена за лист', uz: 'Bir varaq narxi', en: 'Price per sheet' }, value: '2 000 сум (с НДС)' },
    ],
    features: {
      ru: ['Для печати этикеток и стикеров', 'Высокая адгезия к большинству поверхностей', 'Устойчивость к влаге'],
      uz: ['Yorliq va stikerlar uchun', 'Yuqori yopishqoqlik', 'Namlikka chidamli'],
      en: ['For labels and sticker printing', 'High adhesion to most surfaces', 'Moisture resistant'],
    },
    imageIndex: 0,
  },
  // 1: FASSON самоклейка в рулонах
  {
    specs: [
      { label: { ru: 'Тип', uz: 'Tur', en: 'Type' }, value: 'Рулонная самоклейка' },
      { label: { ru: 'Ширина и длина', uz: 'Kenglik va uzunlik', en: 'Width & length' }, value: '1 м × 2000 м' },
      { label: { ru: 'Клей / покрытие', uz: 'Yelim / qoplama', en: 'Adhesive / finish' }, value: 'Акрил или хот-мелт, полуглянец' },
      { label: { ru: 'Цена', uz: 'Narx', en: 'Price' }, value: 'FASSON: 4 500 сум за п/м²' },
    ],
    features: {
      ru: ['Флексографическая и цифровая печать', 'Постоянный и съёмный клей', 'Европейское производство'],
      uz: ['Fleksografik va raqamli bosma', 'Doimiy va olinadigan yopishqoq', 'Evropa ishlab chiqarishi'],
      en: ['Flexographic and digital printing', 'Permanent and removable adhesive', 'European production'],
    },
    imageIndex: 1,
  },
  // 2: Мелованная бумага HI-KOTE глянц 170 гр/м²
  {
    specs: [
      { label: { ru: 'Плотность', uz: 'Zichlik', en: 'Weight' }, value: '170 гр/м²' },
      { label: { ru: 'Покрытие', uz: 'Qoplama', en: 'Finish' }, value: 'Глянцевое двустороннее' },
      { label: { ru: 'Формат', uz: 'Format', en: 'Format' }, value: '70×100 см' },
      { label: { ru: 'Упаковка / цена', uz: 'Qadoq / narx', en: 'Pack / price' }, value: '250 листов, 1 790 сум за лист' },
    ],
    features: {
      ru: ['Офсетная и цифровая печать', 'Высокая белизна и гладкость', 'Для буклетов, каталогов, упаковки'],
      uz: ['Ofset va raqamli bosma', 'Yuqori oqlik va silliqlik', 'Bukletlar va kataloglar uchun'],
      en: ['Offset and digital printing', 'High whiteness and smoothness', 'For booklets, catalogues, packaging'],
    },
    imageIndex: 2,
  },
  // 3: Мелованная бумага HI-KOTE матт 105 гр/м²
  {
    specs: [
      { label: { ru: 'Плотность', uz: 'Zichlik', en: 'Weight' }, value: '105 гр/м²' },
      { label: { ru: 'Покрытие', uz: 'Qoplama', en: 'Finish' }, value: 'Матовое двустороннее' },
      { label: { ru: 'Формат', uz: 'Format', en: 'Format' }, value: '70×100 см' },
      { label: { ru: 'Упаковка / цена', uz: 'Qadoq / narx', en: 'Pack / price' }, value: '250 листов, 1 120 сум за лист' },
    ],
    features: {
      ru: ['Матовая поверхность без бликов', 'Для журналов, брошюр, рекламных материалов', 'Высокая печатная насыщенность'],
      uz: ['Matte yuzasi, yiltirsiz', 'Jurnallar va reklamalar uchun', 'Yuqori bosma to\'yinganligi'],
      en: ['Anti-glare matte surface', 'For magazines, brochures, promo materials', 'High print density'],
    },
    imageIndex: 3,
  },
  // 4: Биговальный канал (набор размеров)
  {
    specs: [
      { label: { ru: 'Размеры', uz: "O'lchamlar", en: 'Sizes' }, value: '0,3×1,3; 0,4×1,2/1,3/1,4; 0,5×1,5; 0,6×1,3/1,9; 0,7×2,3; 0,8×2,5' },
      { label: { ru: 'Упаковка', uz: 'Qadoq', en: 'Pack' }, value: '50 шт.' },
      { label: { ru: 'Цена за пачку', uz: 'Qadoq narxi', en: 'Price per pack' }, value: '400 000 сум' },
      { label: { ru: 'Актуальность', uz: 'Amal qilish', en: 'Validity' }, value: 'С НДС, по прайсу от 15.01.2025' },
    ],
    features: {
      ru: ['Вспомогательный материал для послепечатных работ', 'Подходит для формирования аккуратной биговки', 'Набор популярных размеров под разные задачи'],
      uz: ["Bosmadan keyingi ishlov uchun yordamchi material", "Aniq buklash chizig'ini hosil qilish uchun mos", "Turli vazifalar uchun ommabop o'lchamlar to'plami"],
      en: ['Auxiliary material for post-press operations', 'Suitable for clean and precise creasing', 'Includes common sizes for different production needs'],
    },
    imageIndex: 4,
  },
  // 5: Фольга для тиснения золото/серебро
  {
    specs: [
      { label: { ru: 'Цвета', uz: 'Ranglar', en: 'Colours' }, value: 'Золото, серебро, цветная, голограмма' },
      { label: { ru: 'Ширина', uz: 'Kenglik', en: 'Width' }, value: '64 см' },
      { label: { ru: 'Длина рулона', uz: 'Rulon uzunligi', en: 'Roll length' }, value: '120 / 180 / 240 / 360 м' },
      { label: { ru: 'Цена', uz: 'Narx', en: 'Price' }, value: 'от 150 000 до 450 000 сум за рулон' },
    ],
    features: {
      ru: ['Золото, серебро, зелёный, красный, синий, фиолетовый, чёрный, белый', 'Голограмма под заказ', 'Высокая чёткость и яркость тиснения'],
      uz: ["Ko'p ranglar mavjud", 'Gologramma buyurtma asosida', 'Aniq va yorqin bosma'],
      en: ['Gold, silver, green, red, blue, purple, black, white', 'Hologram on request', 'High precision and vivid stamping'],
    },
    imageIndex: 5,
  },
  // 6: Ламинационная пленка глянцевая 17 мкрн
  {
    specs: [
      { label: { ru: 'Тип', uz: 'Tur', en: 'Type' }, value: 'Глянцевая' },
      { label: { ru: 'Толщина', uz: 'Qalinlik', en: 'Thickness' }, value: '17 мкрн' },
      { label: { ru: 'Длина рулона', uz: 'Rulon uzunligi', en: 'Roll length' }, value: '3000 м' },
      { label: { ru: 'Цена за кг', uz: '1 kg narxi', en: 'Price per kg' }, value: '43 000 сум' },
    ],
    features: {
      ru: ['Глянцевое покрытие для яркой полиграфии', 'Высокая прозрачность и блеск', 'Для журналов, упаковки, каталогов'],
      uz: ['Parlaq qoplama', 'Yuqori shaffoflik', 'Jurnallar va qadoqlash uchun'],
      en: ['Glossy finish for vibrant print', 'High transparency and gloss', 'For magazines, packaging, catalogues'],
    },
    imageIndex: 6,
  },
  // 7: Ламинационная пленка матовая 17 мкрн
  {
    specs: [
      { label: { ru: 'Тип', uz: 'Tur', en: 'Type' }, value: 'Матовая' },
      { label: { ru: 'Толщина', uz: 'Qalinlik', en: 'Thickness' }, value: '17 мкрн' },
      { label: { ru: 'Длина рулона', uz: 'Rulon uzunligi', en: 'Roll length' }, value: '3000 м' },
      { label: { ru: 'Цена за кг', uz: '1 kg narxi', en: 'Price per kg' }, value: '43 000 сум' },
    ],
    features: {
      ru: ['Матовый эффект без бликов', 'Стойкость к царапинам и истиранию', 'Для премиум упаковки'],
      uz: ['Matte effekt, yiltirsiz', 'Tirnalishga chidamli', 'Premium qadoqlash uchun'],
      en: ['Anti-glare matte effect', 'Scratch and rub resistant', 'For premium packaging'],
    },
    imageIndex: 7,
  },
  // 8: Ламинационная пленка soft touch 27 мкрн
  {
    specs: [
      { label: { ru: 'Тип', uz: 'Tur', en: 'Type' }, value: 'Soft Touch' },
      { label: { ru: 'Толщина', uz: 'Qalinlik', en: 'Thickness' }, value: '27 мкрн' },
      { label: { ru: 'Ширина / длина', uz: 'Kenglik / uzunlik', en: 'Width / length' }, value: '50 см / 1000 м' },
      { label: { ru: 'Цена за кг', uz: '1 kg narxi', en: 'Price per kg' }, value: '200 000 сум' },
    ],
    features: {
      ru: ['Бархатистое тактильное ощущение', 'Защита от отпечатков пальцев', 'Люкс-эффект для упаковки'],
      uz: ["Barxatsimon tuyg'u", 'Barmoq izlariga chidamli', 'Lux effekt qadoqlash uchun'],
      en: ['Velvet tactile feel', 'Fingerprint resistant', 'Luxury packaging effect'],
    },
    imageIndex: 8,
  },
  // 9: Офсетные краски POWER-BRANCHER CMYK
  {
    specs: [
      { label: { ru: 'Система', uz: 'Tizim', en: 'System' }, value: 'CMYK (4+0)' },
      { label: { ru: 'Бренд', uz: 'Brend', en: 'Brand' }, value: 'POWER-BRANCHER' },
      { label: { ru: 'Упаковка', uz: 'Qadoqlash', en: 'Pack' }, value: '2,5 кг' },
      { label: { ru: 'Цена за кг', uz: '1 kg narxi', en: 'Price per kg' }, value: '86 000 сум' },
    ],
    features: {
      ru: ['CMYK стандарт для офсетной печати', 'Пантонные краски BRANCHER', 'Стойкость к истиранию и влаге'],
      uz: ['CMYK standarti', 'BRANCHER panton ranglari', 'Ishqalanish va namlikka chidamli'],
      en: ['CMYK standard for offset printing', 'BRANCHER pantone range', 'Rub and moisture resistant'],
    },
    imageIndex: 9,
  },
  // 10: Офсетная резина с планкой
  {
    specs: [
      { label: { ru: 'Тип', uz: 'Tur', en: 'Type' }, value: 'С металлическими планками' },
      { label: { ru: 'Форматы', uz: 'Formatlar', en: 'Formats' }, value: '520×440, 772×627, 791×665, 1052×840, 1060×860 мм' },
      { label: { ru: 'Цена', uz: 'Narx', en: 'Price' }, value: 'от 480 000 до 850 000 сум за шт.' },
      { label: { ru: 'Класс', uz: 'Sinf', en: 'Grade' }, value: 'Высококачественная офсетная резина' },
    ],
    features: {
      ru: ['Универсальная для всех типов офсетных машин', 'Высокая точность передачи изображения', 'Стойкость к смывочным веществам'],
      uz: ['Barcha ofset mashinalar uchun', 'Yuqori aniqlik', 'Kimyoviy chidamlilik'],
      en: ['Universal for all offset presses', 'High image transfer accuracy', 'Chemical resistant'],
    },
    imageIndex: 10,
  },
  // 11: Полиграфическая химия TEKNOVA
  {
    specs: [
      { label: { ru: 'Бренд', uz: 'Brend', en: 'Brand' }, value: 'TEKNOVA' },
      { label: { ru: 'Позиции', uz: 'Pozitsiyalar', en: 'Products' }, value: 'Смывки, добавки, очистители, проявители, тальк' },
      { label: { ru: 'Цена за 1 л', uz: '1 l narxi', en: 'Price per 1 L' }, value: 'обычно 50 000–65 000 сум' },
      { label: { ru: 'Дополнительно', uz: "Qo'shimcha", en: 'Also' }, value: 'Водно-дисперсионные лаки: 45 000–55 000 сум' },
    ],
    features: {
      ru: ['Смывки для печатных валов и форм', 'Добавки к увлажнению и защитные лаки', 'Полная линейка для офсетных машин'],
      uz: ['Ofset mashinalar uchun suyuqliklar', 'UV va ofset laklar', 'To\'liq assortiment'],
      en: ['Wash solutions for rollers and plates', 'Dampening additives and protective varnishes', 'Full line for offset presses'],
    },
    imageIndex: 11,
  },
]
