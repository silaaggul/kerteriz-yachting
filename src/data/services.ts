import { ServiceItem } from '../types/yachting';

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'yat-kiralama',
    number: '01',
    title: 'Yat Kiralama',
    subtitle: 'Kişiye Özel Rotalar & Mürettebatlı Ayrıcalık',
    description:
      'Marmaris, Göcek, Bozburun ve Ege adaları hattında, beklentilerinize göre seçilmiş motor yat, lüks gulet ve yelkenli filomuzla kişiye özel mavi yolculuklar tasarlıyoruz. Kumanya planlamasından gizli koy demirlemelerine kadar her ayrıntı özel concierge ekibimizce yönetilir.',
    image: '/images/yacht-sovereign.jpg',
    deliverables: [
      'Mürettebatlı haftalık ve özel dönem lüks yat kiralama',
      'Kişiye özel gastronomi, şef ve kumanya organizasyonu',
      'Marmaris, Hisarönü, Datça ve Göcek özel rota mühendisliği',
      'VIP havalimanı–marina transfer ve 7/24 seyir asistanlığı',
    ],
    ctaLabel: 'Kiralama Danışmanlığı Alın',
  },
  {
    id: 'yat-bakim-onarim',
    number: '02',
    title: 'Yat Bakım ve Onarım',
    subtitle: 'Uluslararası Tersane Standartlarında Teknik Mükemmeliyet',
    description:
      'Yatınızın deniz kondisyonunu ve yatırım değerini korumak için periyodik makine bakımı, tik güverte yenileme, gövde ozmoz/zehirli boya uygulamaları, elektrik-elektronik sistem entegrasyonu ve kapsamlı refit projelerini Marmaris teknik ekibimizle yürütüyoruz.',
    image: '/images/service-maintenance.jpg',
    deliverables: [
      'Periyodik ana makine, jeneratör ve şaft-pervane bakımları',
      'Birmanya tiki güverte döşeme, arma ve paslanmaz krom işçiliği',
      'Sezon öncesi kara bakımı, antifouling ve polisaj uygulamaları',
      'Şeffaf teknik raporlama ve kışlama / refit proje yönetimi',
    ],
    ctaLabel: 'Teknik Servis Planlayın',
  },
  {
    id: 'denizcilik-danismanligi',
    number: '03',
    title: 'Denizcilik Danışmanlığı',
    subtitle: 'Ekspertiz, Bayrak Tescili & Filo Yönetimi',
    description:
      'Yat satın alma öncesi bağımsız teknik sörvey ve değerleme, bayrak tescili, sigorta ve liman işlemleri, mürettebat seçimi ile ticari charter yönetiminde uluslararası denizcilik mevzuatına hâkim uzman kadromuzla stratejik danışmanlık sunuyoruz.',
    image: '/images/service-consultancy.jpg',
    deliverables: [
      'Satın alma öncesi teknik sörvey (pre-purchase survey) ve deniz testi',
      'Yerli ve yabancı bayrak tescil, transitlog ve mevzuat yönetimi',
      'Yat alım-satım aracılığı ve yatırım fizibilite analizi',
      'Yıllık bütçe, marina bağlama ve profesyonel mürettebat yönetimi',
    ],
    ctaLabel: 'Danışmanlarımızla Görüşün',
  },
];
