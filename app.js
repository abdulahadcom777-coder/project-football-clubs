const clubsData = [
    // Asl 15 Klublar
    { id: 'c1', name: 'Real Madrid 25/26 Forma', price: 95.00, logo: 'https://img.icons8.com/color/240/real-madrid.png', c1: '#ffffff', c2: '#000000', sponsor: 'Emirates' },
    { id: 'c2', name: 'FC Barcelona 25/26 Forma', price: 90.00, logo: 'https://img.icons8.com/color/240/fc-barcelona.png', c1: '#004d98', c2: '#a50044', style: 'stripes', sponsor: 'Spotify' },
    { id: 'c3', name: 'Manchester City 25/26', price: 92.00, logo: 'https://img.icons8.com/color/240/manchester-city.png', c1: '#6cabdd', c2: '#ffffff', sponsor: 'Etihad' },
    { id: 'c4', name: 'Bayern Munich 25/26', price: 85.00, logo: 'https://img.icons8.com/color/240/bayern-munchen.png', c1: '#dc052d', c2: '#ffffff', sponsor: 'T-Mobile' },
    { id: 'c5', name: 'Arsenal 25/26 Forma', price: 88.00, logo: 'https://img.icons8.com/color/240/arsenal-fc.png', c1: '#ef0107', c2: '#ffffff', sponsor: 'Emirates', sleeves: '#ffffff' },
    { id: 'c6', name: 'PSG 25/26 Forma', price: 95.00, logo: 'https://img.icons8.com/color/240/paris-saint-germain.png', c1: '#004170', c2: '#ffffff', sponsor: 'Qatar' },
    { id: 'c7', name: 'Man United 25/26', price: 89.00, logo: 'https://img.icons8.com/color/240/manchester-united.png', c1: '#da291c', c2: '#ffffff', sponsor: 'Snapdragon' },
    { id: 'c8', name: 'Juventus 25/26 Forma', price: 82.00, logo: 'https://img.icons8.com/color/240/juventus.png', c1: '#ffffff', c2: '#000000', style: 'stripes', sponsor: 'Jeep' },
    { id: 'c9', name: 'Liverpool 25/26 Forma', price: 87.00, logo: 'https://img.icons8.com/color/240/liverpool-fc.png', c1: '#c8102E', c2: '#ffffff', sponsor: 'Standard' },
    { id: 'c10', name: 'Chelsea 25/26 Forma', price: 85.00, logo: 'https://img.icons8.com/color/240/chelsea-fc.png', c1: '#034694', c2: '#ffffff', sponsor: 'Infinite' },
    { id: 'c11', name: 'AC Milan 25/26 Forma', price: 80.00, logo: 'https://img.icons8.com/color/240/ac-milan.png', c1: '#fb090b', c2: '#000000', style: 'stripes', sponsor: 'Emirates' },
    { id: 'c12', name: 'Inter Milan 25/26', price: 80.00, logo: 'https://img.icons8.com/color/240/inter-milan.png', c1: '#0018a8', c2: '#000000', style: 'stripes', sponsor: 'Paramount' },
    { id: 'c13', name: 'B. Dortmund 25/26', price: 78.00, logo: 'https://img.icons8.com/color/240/borussia-dortmund.png', c1: '#fde100', c2: '#000000', sponsor: '1&1' },
    { id: 'c14', name: 'Atletico Madrid 25/26', price: 82.00, logo: 'https://img.icons8.com/color/240/atletico-madrid.png', c1: '#cb3524', c2: '#ffffff', style: 'stripes', sponsor: 'RiyadhAir' },
    { id: 'c15', name: 'Tottenham 25/26 Forma', price: 85.00, logo: 'https://img.icons8.com/color/240/tottenham-hotspur.png', c1: '#ffffff', c2: '#132257', sponsor: 'AIA' },

    // Yangi qo'shilgan Yevropa Klublari
    { id: 'nc1', name: 'Sevilla 25/26 Forma', price: 75.00, logo: 'https://img.icons8.com/color/240/sevilla.png', c1: '#ffffff', c2: '#d4121a', sponsor: 'Castore' },
    { id: 'nc2', name: 'Valencia 25/26 Forma', price: 75.00, logo: 'https://img.icons8.com/color/240/valencia-cf.png', c1: '#ffffff', c2: '#000000', sponsor: 'TM' },
    { id: 'nc3', name: 'Real Sociedad 25/26', price: 80.00, logo: 'https://img.icons8.com/color/240/real-sociedad.png', c1: '#0062a7', c2: '#ffffff', style: 'stripes', sponsor: 'Cazoo' },
    { id: 'nc4', name: 'Villarreal 25/26 Forma', price: 75.00, logo: 'https://img.icons8.com/color/240/villarreal.png', c1: '#fbee24', c2: '#003a7a', sponsor: 'Pamesa' },
    { id: 'nc5', name: 'West Ham 25/26 Forma', price: 80.00, logo: 'https://img.icons8.com/color/240/west-ham.png', c1: '#7a263a', c2: '#1bb1e7', sleeves: '#1bb1e7', sponsor: 'Betway' },
    { id: 'nc6', name: 'Leicester City 25/26', price: 78.00, logo: 'https://img.icons8.com/color/240/leicester-city.png', c1: '#0b3e9c', c2: '#ffffff', sponsor: 'KingPower' },
    { id: 'nc7', name: 'Everton 25/26 Forma', price: 80.00, logo: 'https://img.icons8.com/color/240/everton-fc.png', c1: '#003399', c2: '#ffffff', sponsor: 'Stake' },
    { id: 'nc8', name: 'Newcastle United', price: 85.00, logo: 'https://img.icons8.com/color/240/newcastle-united.png', c1: '#000000', c2: '#ffffff', style: 'stripes', sponsor: 'Sela' },
    { id: 'nc9', name: 'Aston Villa 25/26', price: 82.00, logo: 'https://img.icons8.com/color/240/aston-villa.png', c1: '#670e36', c2: '#95bfe5', sleeves: '#95bfe5', sponsor: 'BK8' },
    { id: 'nc10', name: 'Brighton 25/26 Forma', price: 78.00, logo: 'https://img.icons8.com/color/240/brighton-and-hove-albion.png', c1: '#ffffff', c2: '#005daa', style: 'stripes', sponsor: 'Amex' },
    { id: 'nc11', name: 'Wolves 25/26 Forma', price: 78.00, logo: 'https://img.icons8.com/color/240/wolverhampton-wanderers.png', c1: '#fdb913', c2: '#000000', sponsor: 'AstroPay' },
    { id: 'nc12', name: 'Roma 25/26 Forma', price: 85.00, logo: 'https://img.icons8.com/color/240/as-roma.png', c1: '#8e1b29', c2: '#fecb27', sponsor: 'RiyadhAir' },
    { id: 'nc13', name: 'Lazio 25/26 Forma', price: 80.00, logo: 'https://img.icons8.com/color/240/lazio.png', c1: '#87ceeb', c2: '#ffffff', sponsor: 'Binance' },
    { id: 'nc14', name: 'Atalanta 25/26 Forma', price: 80.00, logo: 'https://img.icons8.com/color/240/atalanta.png', c1: '#1b5a96', c2: '#000000', style: 'stripes', sponsor: 'Radici' },
    { id: 'nc15', name: 'Fiorentina 25/26 Forma', price: 78.00, logo: 'https://img.icons8.com/color/240/fiorentina.png', c1: '#4a2583', c2: '#ffffff', sponsor: 'Mediacom' },
    { id: 'nc16', name: 'Bayer Leverkusen 25/26', price: 85.00, logo: 'https://img.icons8.com/color/240/bayer-04-leverkusen.png', c1: '#e32221', c2: '#000000', sponsor: 'Barmenia' },
    { id: 'nc17', name: 'E. Frankfurt 25/26', price: 80.00, logo: 'https://img.icons8.com/color/240/eintracht-frankfurt.png', c1: '#000000', c2: '#ffffff', style: 'stripes', sponsor: 'Indeed' },
    { id: 'nc18', name: 'Wolfsburg 25/26 Forma', price: 75.00, logo: 'https://img.icons8.com/color/240/vfl-wolfsburg.png', c1: '#009d43', c2: '#ffffff', sponsor: 'VW' },
    { id: 'nc19', name: 'Monaco 25/26 Forma', price: 82.00, logo: 'https://img.icons8.com/color/240/as-monaco.png', c1: '#e32221', c2: '#ffffff', style: 'split', sponsor: 'APM' },
    { id: 'nc20', name: 'Nice 25/26 Forma', price: 78.00, logo: 'https://img.icons8.com/color/240/ogc-nice.png', c1: '#da291c', c2: '#000000', style: 'stripes', sponsor: 'Ineos' },
    { id: 'nc21', name: 'Lille 25/26 Forma', price: 78.00, logo: 'https://img.icons8.com/color/240/lille-osc.png', c1: '#da291c', c2: '#ffffff', sponsor: 'Boulanger' },
    { id: 'nc22', name: 'Ajax 25/26 Forma', price: 85.00, logo: 'https://img.icons8.com/color/240/ajax-amsterdam.png', c1: '#ffffff', c2: '#d2122e', style: 'split', sponsor: 'Ziggo' },
    { id: 'nc23', name: 'PSV 25/26 Forma', price: 80.00, logo: 'https://img.icons8.com/color/240/psv-eindhoven.png', c1: '#ee1c25', c2: '#ffffff', style: 'stripes', sponsor: 'Brainport' },
    { id: 'nc24', name: 'Feyenoord 25/26 Forma', price: 80.00, logo: 'https://img.icons8.com/color/240/feyenoord.png', c1: '#ed1c24', c2: '#ffffff', style: 'split', sponsor: 'EuroParcs' },
    { id: 'nc25', name: 'Benfica 25/26 Forma', price: 85.00, logo: 'https://img.icons8.com/color/240/sl-benfica.png', c1: '#ed1c24', c2: '#ffffff', sponsor: 'Emirates' },
    { id: 'nc26', name: 'Porto 25/26 Forma', price: 85.00, logo: 'https://img.icons8.com/color/240/fc-porto.png', c1: '#ffffff', c2: '#004a99', style: 'stripes', sponsor: 'Betano' },
    { id: 'nc27', name: 'Sporting CP 25/26', price: 82.00, logo: 'https://img.icons8.com/color/240/sporting-lisbon.png', c1: '#008040', c2: '#ffffff', style: 'stripes', sponsor: 'Betano' },
    { id: 'nc28', name: 'Galatasaray 25/26', price: 80.00, logo: 'https://img.icons8.com/color/240/galatasaray.png', c1: '#a50021', c2: '#fdb912', style: 'split', sponsor: 'Sixt' },
    { id: 'nc29', name: 'Fenerbahce 25/26', price: 80.00, logo: 'https://img.icons8.com/color/240/fenerbahce.png', c1: '#002d72', c2: '#f0e000', style: 'stripes', sponsor: 'OtoKoc' },
    { id: 'nc30', name: 'Besiktas 25/26 Forma', price: 80.00, logo: 'https://img.icons8.com/color/240/besiktas.png', c1: '#ffffff', c2: '#000000', style: 'stripes', sponsor: 'Beko' },

    // O'zbek Klublari
    { id: 'uz1', name: 'Mashal 25/26 Forma', price: 40.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#0052a5', c2: '#ffffff', sponsor: 'MASHAL' },
    { id: 'uz2', name: 'Dinamo Samarqand', price: 45.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#ffd700', c2: '#0033a0', sponsor: 'DINAMO' },
    { id: 'uz3', name: 'Xorazm 25/26 Forma', price: 40.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#008000', c2: '#ffffff', sponsor: 'XORAZM' },
    { id: 'uz4', name: 'Aral 25/26 Forma', price: 40.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#1b4d82', c2: '#ffffff', sponsor: 'ARAL' },
    { id: 'uz5', name: 'Turon 25/26 Forma', price: 45.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#d32f2f', c2: '#ffffff', sponsor: 'TURON' },
    { id: 'uz6', name: 'Yangiyer 25/26 Forma', price: 40.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#2e7d32', c2: '#ffffff', sponsor: 'YANGIYER' },
    { id: 'uz7', name: 'G‘ijduvon 25/26 Forma', price: 40.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#0288d1', c2: '#ffffff', sponsor: 'GIJDUVON' },
    { id: 'uz8', name: 'Istiqlol 25/26 Forma', price: 45.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#ffd700', c2: '#1b4d82', style: 'stripes', sponsor: 'ISTIQLOL' },
    { id: 'uz9', name: 'Zomin 25/26 Forma', price: 40.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#f44336', c2: '#ffffff', sponsor: 'ZOMIN' },
    { id: 'uz10', name: 'Sherdor 25/26 Forma', price: 40.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#ff9800', c2: '#ffffff', sponsor: 'SHERDOR' },
    { id: 'uz11', name: 'Olimpik 25/26 Forma', price: 50.00, logo: 'https://img.icons8.com/color/240/football2.png', c1: '#ffffff', c2: '#0d47a1', style: 'split', sponsor: 'OLIMPIK' }
];

const nationalsData = [
    // Asl Terma Jamoalar
    { id: 'n1', name: 'Argentina 25/26 Forma', price: 110.00, logo: 'https://flagcdn.com/w320/ar.png', c1: '#ffffff', c2: '#43a1d5', style: 'stripes', sponsor: 'AFA' },
    { id: 'n2', name: 'Fransiya 25/26 Forma', price: 100.00, logo: 'https://flagcdn.com/w320/fr.png', c1: '#002395', c2: '#ffffff', sponsor: 'FRANCE' },
    { id: 'n3', name: 'Braziliya 25/26 Forma', price: 95.00, logo: 'https://flagcdn.com/w320/br.png', c1: '#fedf00', c2: '#009b3a', sponsor: 'BRASIL' },
    { id: 'n4', name: 'Portugaliya 25/26 Forma', price: 105.00, logo: 'https://flagcdn.com/w320/pt.png', c1: '#e42518', c2: '#046a38', style: 'split', sponsor: 'FPF' },
    { id: 'n5', name: 'Angliya 25/26 Forma', price: 90.00, logo: 'https://flagcdn.com/w320/gb-eng.png', c1: '#ffffff', c2: '#000040', sponsor: 'ENGLAND' },
    { id: 'n6', name: 'Germaniya 25/26 Forma', price: 92.00, logo: 'https://flagcdn.com/w320/de.png', c1: '#ffffff', c2: '#000000', sponsor: 'GERMANY' },
    { id: 'n7', name: 'Ispaniya 25/26 Forma', price: 90.00, logo: 'https://flagcdn.com/w320/es.png', c1: '#c60b1e', c2: '#ffc400', sponsor: 'ESPAÑA' },
    { id: 'n8', name: 'Italiya 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/it.png', c1: '#0064a8', c2: '#ffffff', sponsor: 'ITALIA' },
    { id: 'n9', name: 'Niderlandiya 25/26', price: 88.00, logo: 'https://flagcdn.com/w320/nl.png', c1: '#f36c21', c2: '#000000', sponsor: 'NEDERLAND' },
    { id: 'n10', name: 'Belgiya 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/be.png', c1: '#e30613', c2: '#000000', sponsor: 'BELGIUM' },

    // Yangi qo'shilgan Terma Jamoalar
    { id: 'nn1', name: 'Mexico 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/mx.png', c1: '#006341', c2: '#ffffff', sponsor: 'MEXICO' },
    { id: 'nn2', name: 'USA 25/26 Forma', price: 90.00, logo: 'https://flagcdn.com/w320/us.png', c1: '#ffffff', c2: '#3c3b6e', sponsor: 'USA' },
    { id: 'nn3', name: 'Canada 25/26 Forma', price: 80.00, logo: 'https://flagcdn.com/w320/ca.png', c1: '#ff0000', c2: '#ffffff', sponsor: 'CANADA' },
    { id: 'nn4', name: 'Colombia 25/26 Forma', price: 88.00, logo: 'https://flagcdn.com/w320/co.png', c1: '#fcd116', c2: '#003893', sponsor: 'COLOMBIA' },
    { id: 'nn5', name: 'Chile 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/cl.png', c1: '#d52b1e', c2: '#ffffff', sponsor: 'CHILE' },
    { id: 'nn6', name: 'Peru 25/26 Forma', price: 80.00, logo: 'https://flagcdn.com/w320/pe.png', c1: '#ffffff', c2: '#d91023', style: 'split', sponsor: 'PERU' },
    { id: 'nn7', name: 'Ecuador 25/26 Forma', price: 80.00, logo: 'https://flagcdn.com/w320/ec.png', c1: '#ffdd00', c2: '#00205b', sponsor: 'ECUADOR' },
    { id: 'nn8', name: 'Paraguay 25/26 Forma', price: 82.00, logo: 'https://flagcdn.com/w320/py.png', c1: '#d52b1e', c2: '#ffffff', style: 'stripes', sponsor: 'PARAGUAY' },
    { id: 'nn9', name: 'Venezuela 25/26 Forma', price: 80.00, logo: 'https://flagcdn.com/w320/ve.png', c1: '#800020', c2: '#ffffff', sponsor: 'VENEZUELA' },
    { id: 'nn10', name: 'Morocco 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/ma.png', c1: '#c1272d', c2: '#006233', sponsor: 'MAROC' },
    { id: 'nn11', name: 'Algeria 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/dz.png', c1: '#ffffff', c2: '#006233', split: 'split', sponsor: 'ALGERIA' },
    { id: 'nn12', name: 'Tunisia 25/26 Forma', price: 80.00, logo: 'https://flagcdn.com/w320/tn.png', c1: '#e70013', c2: '#ffffff', sponsor: 'TUNISIA' },
    { id: 'nn13', name: 'Egypt 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/eg.png', c1: '#ce1126', c2: '#ffffff', sponsor: 'EGYPT' },
    { id: 'nn14', name: 'Nigeria 25/26 Forma', price: 88.00, logo: 'https://flagcdn.com/w320/ng.png', c1: '#008751', c2: '#ffffff', sponsor: 'NIGERIA' },
    { id: 'nn15', name: 'Cameroon 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/cm.png', c1: '#007a5e', c2: '#ce1126', sponsor: 'CAMEROON' },
    { id: 'nn16', name: 'Ghana 25/26 Forma', price: 85.00, logo: 'https://flagcdn.com/w320/gh.png', c1: '#ffffff', c2: '#000000', sponsor: 'GHANA' },
    { id: 'nn17', name: 'Senegal 25/26 Forma', price: 88.00, logo: 'https://flagcdn.com/w320/sn.png', c1: '#ffffff', c2: '#00853f', sponsor: 'SENEGAL' },
    { id: 'nn18', name: 'Ivory Coast 25/26', price: 82.00, logo: 'https://flagcdn.com/w320/ci.png', c1: '#f77f00', c2: '#ffffff', sponsor: 'CÔTE D\'IVOIRE' },
    { id: 'nn19', name: 'Mali 25/26 Forma', price: 80.00, logo: 'https://flagcdn.com/w320/ml.png', c1: '#ffffff', c2: '#fcd116', sponsor: 'MALI' },
    { id: 'nn20', name: 'South Africa 25/26', price: 85.00, logo: 'https://flagcdn.com/w320/za.png', c1: '#007749', c2: '#ffb81c', sponsor: 'SOUTH AFRICA' },
    { id: 'nn21', name: 'China 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/cn.png', c1: '#ee1c25', c2: '#ffff00', sponsor: 'CHINA' },
    { id: 'nn22', name: 'India 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/in.png', c1: '#0000ff', c2: '#ffffff', sponsor: 'INDIA' },
    { id: 'nn23', name: 'Thailand 25/26 Forma', price: 80.00, logo: 'https://flagcdn.com/w320/th.png', c1: '#00247d', c2: '#ed1c24', sponsor: 'THAILAND' },
    { id: 'nn24', name: 'Vietnam 25/26 Forma', price: 78.00, logo: 'https://flagcdn.com/w320/vn.png', c1: '#da251d', c2: '#ffff00', sponsor: 'VIETNAM' },
    { id: 'nn25', name: 'Indonesia 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/id.png', c1: '#ff0000', c2: '#ffffff', sponsor: 'INDONESIA' },
    { id: 'nn26', name: 'Malaysia 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/my.png', c1: '#ffd100', c2: '#000000', sponsor: 'MALAYSIA' },
    { id: 'nn27', name: 'Iraq 25/26 Forma', price: 78.00, logo: 'https://flagcdn.com/w320/iq.png', c1: '#007a3d', c2: '#ffffff', sponsor: 'IRAQ' },
    { id: 'nn28', name: 'Syria 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/sy.png', c1: '#ce1126', c2: '#ffffff', sponsor: 'SYRIA' },
    { id: 'nn29', name: 'Jordan 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/jo.png', c1: '#ffffff', c2: '#ce1126', sponsor: 'JORDAN' },
    { id: 'nn30', name: 'UAE 25/26 Forma', price: 80.00, logo: 'https://flagcdn.com/w320/ae.png', c1: '#ffffff', c2: '#000000', sponsor: 'UAE' },
    { id: 'nn31', name: 'Oman 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/om.png', c1: '#ed1b24', c2: '#ffffff', sponsor: 'OMAN' },
    { id: 'nn32', name: 'Kuwait 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/kw.png', c1: '#007a3d', c2: '#ffffff', sponsor: 'KUWAIT' },
    { id: 'nn33', name: 'Bahrain 25/26 Forma', price: 75.00, logo: 'https://flagcdn.com/w320/bh.png', c1: '#ce1126', c2: '#ffffff', sponsor: 'BAHRAIN' }
];

// Holatlar (State)
let cart = JSON.parse(localStorage.getItem('ekits_cart')) || [];
let isDark = localStorage.getItem('ekits_theme') !== 'light';

// DOM Elementlari
const clubsGrid = document.getElementById('clubs-grid');
const nationalsGrid = document.getElementById('nationals-grid');
const cartBadge = document.getElementById('cart-badge');
const cartItemsContainer = document.getElementById('cart-items-container');
const totalCountEl = document.getElementById('total-count');
const totalPriceEl = document.getElementById('total-price');
const toastEl = document.getElementById('toast');

// API orqali rasmni avtomatik tortadigan funksiya
async function loadRealisticKitObject(searchTerm, imgElement) {
    try {
        // Mahalliy o'zbekcha nomlarni xalqaro inglizcha nomlarga o'g'irish (API topishi uchun)
        let searchName = searchTerm.replace(' 25/26 Forma', '').replace(' 25/26', '').trim();
        const dictionary = {
            'Fransiya': 'France', 'Braziliya': 'Brazil', 'Portugaliya': 'Portugal',
            'Angliya': 'England', 'Germaniya': 'Germany', 'Ispaniya': 'Spain',
            'Italiya': 'Italy', 'Niderlandiya': 'Netherlands', 'Belgiya': 'Belgium',
            'B. Dortmund': 'Borussia Dortmund', 'Man United': 'Man United',
            'E. Frankfurt': 'Eintracht Frankfurt'
        };
        if(dictionary[searchName]) searchName = dictionary[searchName];

        const response = await fetch(`https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=${encodeURIComponent(searchName)}`);
        const data = await response.json();
        
        // Agar API da 10/10 tayyor photorealistik forma (strTeamJersey) topilsa
        if (data && data.teams && data.teams[0] && data.teams[0].strTeamJersey) {
            imgElement.src = data.teams[0].strTeamJersey;
            imgElement.style.opacity = '1';
            // Placeholder eslatmani olib tashlash
            const parent = imgElement.parentElement;
            const placeholderInfo = parent.querySelector('.placeholder-info');
            if(placeholderInfo) placeholderInfo.remove();
        } else {
            // Agar topilmasa va user URL bermagan bo'lsa (Boshqa rasm ishlatsa ruxsat)
            if(!imgElement.src || imgElement.src.includes('placehold.co')){
                imgElement.src = 'https://loremflickr.com/400/500/football,jersey/all?lock=' + Math.floor(Math.random() * 100);
            }
        }
    } catch (e) {
        console.error('Rasmni yuklashda xatolik:', e);
    }
}

// === 1. Render Funksiyalari ===
function renderProducts(data, container) {
    container.innerHTML = '';
    data.forEach((product, index) => {
        // Animatsiya navbati bilan chiqishi uchun
        const delay = index * 0.1;
        
        const card = document.createElement('div');
        card.className = 'product-card glass';
        card.style.animationDelay = `${delay}s`;
        
        // Asosiy rasmni aniqlash
        let initialSrc = product.img || '';
        let showPlaceholder = initialSrc === '';

        card.innerHTML = `
            <div class="img-container" style="background: transparent; padding: 1rem; position: relative; display: flex; align-items: center; justify-content: center; height: 260px;">
                <img id="kit-img-${product.id}" src="${initialSrc}" alt="${product.name}" style="width: 100%; height: 260px; object-fit: contain; filter: drop-shadow(0 15px 20px rgba(0,0,0,0.4)); opacity: ${showPlaceholder ? '0' : '1'}; transition: opacity 0.5s;" onerror="this.onerror=null; this.src='https://loremflickr.com/400/500/football,jersey/all'; this.style.opacity='1';">
                
                ${showPlaceholder ? `
                <div class="placeholder-info" style="position: absolute; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.05); border-radius: 12px; color: #888; font-size: 0.9rem; text-align: center; flex-direction: column;">
                    <i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; margin-bottom: 10px; color: var(--primary-color);"></i>
                    <span>Tizimdan qidirilmoqda...</span>
                </div>` : ''}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <div class="actions-container" id="action-${product.id}">
                    <button class="btn-primary" onclick="addToCart('${product.id}')">
                        <i class="fa-solid fa-cart-shopping"></i> Savatga qo'shish
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(card);
        
        // Agar maxsus URL berilmagan bo'lsa, avtomatik API orqali haqiqiy formani izlash
        if (showPlaceholder) {
            const imgElement = card.querySelector(`#kit-img-${product.id}`);
            loadRealisticKitObject(product.name, imgElement);
        }
    });

    updateProductButtons();
}

function updateProductButtons() {
    const allProducts = [...clubsData, ...nationalsData];
    allProducts.forEach(product => {
        const actionContainer = document.getElementById(`action-${product.id}`);
        if (!actionContainer) return;

        const cartItem = cart.find(item => item.id === product.id);

        if (cartItem) {
            actionContainer.innerHTML = `
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="changeQty('${product.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-display">${cartItem.quantity}</span>
                    <button class="qty-btn" onclick="changeQty('${product.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                </div>
            `;
            // Hover animatsiyasini qo'shish uchun faollashtirish
            actionContainer.style.animation = 'pop 0.3s ease';
        } else {
            actionContainer.innerHTML = `
                <button class="btn-primary" onclick="addToCart('${product.id}')">
                    <i class="fa-solid fa-cart-plus"></i> Savatga qo'shish
                </button>
            `;
        }
    });
}

function renderCartPage() {
    let totalCount = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="empty-cart-msg"><i class="fa-solid fa-box-open fa-2x" style="margin-bottom:1rem; opacity:0.5; display:block"></i>Savatingiz hozircha bo'sh...</div>`;
    } else {
        cartItemsContainer.innerHTML = '';
        cart.forEach((item, index) => {
            totalCount += item.quantity;
            totalPrice += item.price * item.quantity;

            const cartItemEl = document.createElement('div');
            cartItemEl.className = 'cart-item';
            cartItemEl.style.animationDelay = `${index * 0.1}s`;

            cartItemEl.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} / dona</div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls" style="width: 120px;">
                        <button class="qty-btn" onclick="changeQty('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });
    }

    cartBadge.innerText = totalCount;
    totalCountEl.innerText = `${totalCount} ta`;
    totalPriceEl.innerText = totalPrice.toFixed(2);
}

// === 2. Savatcha Mantig'i (Logic) ===
window.addToCart = function (id) {
    const product = [...clubsData, ...nationalsData].find(p => p.id === id);
    if (!product) return;

    cart.push({ ...product, quantity: 1 });
    saveCart();

    showToast(`${product.name.substring(0, 15)}... savatga qo'shildi!`);

    // Qaytadan chizish
    updateProductButtons();
    renderCartPage();
    animateBadge();
};

window.changeQty = function (id, delta) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex === -1) return;

    cart[itemIndex].quantity += delta;

    if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
        showToast("Mahsulot savatdan o'chirildi", "danger");
    }

    saveCart();
    updateProductButtons();
    renderCartPage();
    animateBadge();
};

function saveCart() {
    localStorage.setItem('ekits_cart', JSON.stringify(cart));
}

function animateBadge() {
    cartBadge.style.animation = 'none';
    cartBadge.offsetHeight; /* trigger reflow */
    cartBadge.style.animation = 'pop 0.3s ease';
}

function showToast(message, type = 'success') {
    toastEl.innerText = message;
    toastEl.style.background = type === 'danger' ? 'var(--danger)' : 'var(--success)';
    toastEl.classList.add('show');

    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}

// === 3. Navigatsiya (Router) ===
const navBtns = document.querySelectorAll('.nav-btn, .cart-btn-nav');
const pages = document.querySelectorAll('.page-section');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');

        // Update active class on buttons
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        if (btn.classList.contains('nav-btn')) btn.classList.add('active');

        // Change page
        pages.forEach(page => {
            page.classList.remove('active');
            if (page.id === target) {
                page.classList.add('active');
            }
        });

        // Tepadagi sahifaga qaytish
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// === 4. Dark/Light Mode ===
const themeToggleBtn = document.getElementById('theme-toggle');

function applyTheme(dark) {
    if (dark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('ekits_theme', dark ? 'dark' : 'light');
}

themeToggleBtn.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme(isDark);
});

// === 5. Checkout (Pay) Tugmasi ===
document.getElementById('pay-btn').addEventListener('click', (e) => {
    e.preventDefault();
    if (cart.length === 0) {
        showToast("Savatingiz bo'sh. Xarid qilish uchun mahsulot qo'shing!", "danger");
        return;
    }

    const cardNumber = document.getElementById('card-number').value;
    if (cardNumber.length < 16) {
        showToast("Iltimos, karta raqamini to'liq kiriting!", "danger");
        return;
    }

    // To'lov muvaffaqiyatli
    showToast("To'lov muvaffaqiyatli amalga oshirildi! Tashakkur!");
    cart = [];
    saveCart();
    document.getElementById('card-number').value = '';
    renderCartPage();
    updateProductButtons();
});

// Card number formating
document.getElementById('card-number').addEventListener('input', function (e) {
    let target = e.target, position = target.selectionEnd, length = target.value.length;
    target.value = target.value.replace(/[^\d]/g, '').replace(/(.{4})/g, '$1 ').trim();
    target.selectionEnd = position += ((target.value.charAt(position - 1) === ' ' && target.value.charAt(length - 1) !== ' ' && length !== target.value.length) ? 1 : 0);
});

// Settings o'chirish
document.getElementById('clear-data-btn').addEventListener('click', () => {
    if (confirm("Barcha ma'lumotlar o'chiriladi. Ishonchingiz komilmi?")) {
        localStorage.clear();
        cart = [];
        showToast("Ma'lumotlar tozalandi!");
        setTimeout(() => location.reload(), 1000);
    }
});

// Initialize Settings
const reduceAnimations = document.getElementById('reduce-animations');
reduceAnimations.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.style.setProperty('--animate-duration', '0s');
    } else {
        document.body.style.removeProperty('--animate-duration');
    }
});

// Dastlabki Render
applyTheme(isDark);
renderProducts(clubsData, clubsGrid);
renderProducts(nationalsData, nationalsGrid);
renderCartPage();
