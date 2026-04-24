/* ========================================================
   DATA UNSUR (118 Unsur Lengkap)
======================================================== */
const ELEMENTS = [
  {z:1,sym:"H",name:"Hidrogen",nameEn:"Hydrogen",cat:"nonmetal",period:1,group:1,mass:1.008,melt:14.01,boil:20.28,density:0.0000899,electro:2.2,radius:53,ionization:1312,config:"1s¹",shells:[1],phase:"gas",desc:"Unsur paling ringan dan paling melimpah di alam semesta. Bahan bakar bintang melalui fusi nuklir. Digunakan dalam sel bahan bakar hidrogen masa depan."},
  {z:2,sym:"He",name:"Helium",nameEn:"Helium",cat:"noble",period:1,group:18,mass:4.0026,melt:null,boil:4.22,density:0.0001785,electro:null,radius:31,ionization:2372,config:"1s²",shells:[2],phase:"gas",desc:"Gas mulia paling ringan. Digunakan dalam balon cuaca, pendingin MRI superkonduktor, dan teknik selam laut dalam. Tidak dapat terbakar."},
  {z:3,sym:"Li",name:"Lithium",nameEn:"Lithium",cat:"alkali",period:2,group:1,mass:6.94,melt:453.69,boil:1615,density:0.534,electro:0.98,radius:167,ionization:520,config:"[He] 2s¹",shells:[2,1],phase:"solid",desc:"Logam alkali teringan. Jantung dari revolusi energi modern: digunakan dalam baterai lithium-ion untuk smartphone hingga mobil listrik (EV)."},
  {z:4,sym:"Be",name:"Berilium",nameEn:"Beryllium",cat:"alkaline",period:2,group:2,mass:9.0122,melt:1560,boil:2742,density:1.85,electro:1.57,radius:112,ionization:900,config:"[He] 2s²",shells:[2,2],phase:"solid",desc:"Logam langka, ringan namun sangat kaku. Digunakan dalam cermin Teleskop Luar Angkasa James Webb dan komponen roket antariksa. Sangat beracun jika terhirup."},
  {z:5,sym:"B",name:"Boron",nameEn:"Boron",cat:"metalloid",period:2,group:13,mass:10.81,melt:2349,boil:4200,density:2.34,electro:2.04,radius:87,ionization:800,config:"[He] 2s² 2p¹",shells:[2,3],phase:"solid",desc:"Metaloid keras hitam legam. Digunakan dalam serat boron untuk material komposit pesawat tempur dan kaca borosilikat tahan panas."},
  {z:6,sym:"C",name:"Karbon",nameEn:"Carbon",cat:"nonmetal",period:2,group:14,mass:12.011,melt:3823,boil:4098,density:2.267,electro:2.55,radius:77,ionization:1086,config:"[He] 2s² 2p²",shells:[2,4],phase:"solid",desc:"Unsur paling fundamental bagi kehidupan. Hadir dalam bentuk berlian, grafit, hingga material futuristik seperti Graphene dan Carbon Nanotubes."},
  {z:7,sym:"N",name:"Nitrogen",nameEn:"Nitrogen",cat:"nonmetal",period:2,group:15,mass:14.007,melt:63.15,boil:77.36,density:0.0012506,electro:3.04,radius:75,ionization:1402,config:"[He] 2s² 2p³",shells:[2,5],phase:"gas",desc:"Membentuk 78% atmosfer Bumi. Komponen esensial asam amino (DNA). Nitrogen cair sangat penting sebagai kriogenik super dingin di lab dan industri."},
  {z:8,sym:"O",name:"Oksigen",nameEn:"Oxygen",cat:"nonmetal",period:2,group:16,mass:15.999,melt:54.36,boil:90.20,density:0.001429,electro:3.44,radius:73,ionization:1314,config:"[He] 2s² 2p⁴",shells:[2,6],phase:"gas",desc:"Esensial untuk pembakaran dan respirasi seluler. Oksigen cair (LOX) adalah bahan bakar utama pendorong roket raksasa untuk misi antariksa."},
  {z:9,sym:"F",name:"Fluor",nameEn:"Fluorine",cat:"halogen",period:2,group:17,mass:18.998,melt:53.53,boil:85.03,density:0.001696,electro:3.98,radius:64,ionization:1681,config:"[He] 2s² 2p⁵",shells:[2,7],phase:"gas",desc:"Unsur paling elektronegatif dan reaktif! Mampu membakar air dan kaca. Senyawanya menciptakan panci anti-lengket (Teflon) dan pengayaan uranium."},
  {z:10,sym:"Ne",name:"Neon",nameEn:"Neon",cat:"noble",period:2,group:18,mass:20.180,melt:24.56,boil:27.07,density:0.0008999,electro:null,radius:38,ionization:2081,config:"[He] 2s² 2p⁶",shells:[2,8],phase:"gas",desc:"Gas mulia yang menciptakan ikon estetika Cyberpunk: Lampu Neon merah-oranye terang. Digunakan juga dalam laser dan tabung vakum."},
  {z:11,sym:"Na",name:"Natrium",nameEn:"Sodium",cat:"alkali",period:3,group:1,mass:22.990,melt:370.87,boil:1156,density:0.968,electro:0.93,radius:190,ionization:496,config:"[Ne] 3s¹",shells:[2,8,1],phase:"solid",desc:"Logam sangat reaktif yang meledak jika kena air, menghasilkan api kuning. Kritis untuk impuls saraf. NaCl adalah garam meja."},
  {z:12,sym:"Mg",name:"Magnesium",nameEn:"Magnesium",cat:"alkaline",period:3,group:2,mass:24.305,melt:923,boil:1363,density:1.738,electro:1.31,radius:160,ionization:738,config:"[Ne] 3s²",shells:[2,8,2],phase:"solid",desc:"Terbakar dengan cahaya putih yang membutakan (kembang api, suar militer). Paduan magnesium sangat ringan, dipakai di mobil balap dan laptop premium."},
  {z:13,sym:"Al",name:"Aluminium",nameEn:"Aluminum",cat:"post-transition",period:3,group:13,mass:26.982,melt:933.47,boil:2792,density:2.698,electro:1.61,radius:143,ionization:578,config:"[Ne] 3s² 3p¹",shells:[2,8,3],phase:"solid",desc:"Tulang punggung industri penerbangan modern. Ringan, anti-karat, dan bisa didaur ulang tanpa henti. Permukaannya dilindungi lapisan oksida safir transparan."},
  {z:14,sym:"Si",name:"Silikon",nameEn:"Silicon",cat:"metalloid",period:3,group:14,mass:28.085,melt:1687,boil:3538,density:2.329,electro:1.90,radius:117,ionization:786,config:"[Ne] 3s² 3p²",shells:[2,8,4],phase:"solid",desc:"Jantung Era Digital. Metaloid semikonduktor yang menggerakkan seluruh chip komputer (CPU/GPU) dunia dan panel surya penyerap energi matahari."},
  {z:15,sym:"P",name:"Fosfor",nameEn:"Phosphorus",cat:"nonmetal",period:3,group:15,mass:30.974,melt:317.25,boil:553.7,density:1.82,electro:2.19,radius:115,ionization:1012,config:"[Ne] 3s² 3p³",shells:[2,8,5],phase:"solid",desc:"Ditemukan pertama kali dari urine. Fosfor putih menyala di ruang gelap (glow-in-the-dark) & terbakar spontan. Komponen utama DNA dan tulang kita."},
  {z:16,sym:"S",name:"Belerang",nameEn:"Sulfur",cat:"nonmetal",period:3,group:16,mass:32.06,melt:388.36,boil:717.87,density:2.067,electro:2.58,radius:103,ionization:1000,config:"[Ne] 3s² 3p⁴",shells:[2,8,6],phase:"solid",desc:"Kristal kuning ikonik gunung berapi. Bau khas neraka/belerang pekat. Esensial untuk vulkanisasi ban karet, mesiu kuno, dan produksi asam sulfat industri."},
  {z:17,sym:"Cl",name:"Klor",nameEn:"Chlorine",cat:"halogen",period:3,group:17,mass:35.45,melt:171.65,boil:239.11,density:0.003214,electro:3.16,radius:99,ionization:1251,config:"[Ne] 3s² 3p⁵",shells:[2,8,7],phase:"gas",desc:"Gas kuning-hijau pencekik (senjata kimia PD1). Namun, dalam dosis terkontrol ia menyelamatkan miliaran nyawa dengan mensterilkan air minum dan kolam."},
  {z:18,sym:"Ar",name:"Argon",nameEn:"Argon",cat:"noble",period:3,group:18,mass:39.948,melt:83.80,boil:87.30,density:0.001784,electro:null,radius:71,ionization:1521,config:"[Ne] 3s² 3p⁶",shells:[2,8,8],phase:"gas",desc:"Gas mulia super malas (inert) yang mengisi hampir 1% udara Bumi. Dipakai sebagai pelindung saat mengelas logam titanium eksotis dan mengisi bohlam bola lampu."},
  {z:19,sym:"K",name:"Kalium",nameEn:"Potassium",cat:"alkali",period:4,group:1,mass:39.098,melt:336.53,boil:1032,density:0.862,electro:0.82,radius:243,ionization:419,config:"[Ar] 4s¹",shells:[2,8,8,1],phase:"solid",desc:"Logam sangat lunak, bisa dipotong pisau. Meledak menghasilkan nyala ungu jika menyentuh air. Menjaga detak jantung manusia agar tetap berirama."},
  {z:20,sym:"Ca",name:"Kalsium",nameEn:"Calcium",cat:"alkaline",period:4,group:2,mass:40.078,melt:1115,boil:1757,density:1.54,electro:1.00,radius:194,ionization:590,config:"[Ar] 4s²",shells:[2,8,8,2],phase:"solid",desc:"Pembangun kerangka kapur dunia—dari karang samudra hingga tulang dan gigi manusia. Membentuk marmer elegan dan semen konstruksi modern."},
  {z:21,sym:"Sc",name:"Skandium",nameEn:"Scandium",cat:"transition",period:4,group:3,mass:44.956,melt:1814,boil:3109,density:2.985,electro:1.36,radius:184,ionization:633,config:"[Ar] 3d¹ 4s²",shells:[2,8,9,2],phase:"solid",desc:"Emas ringan dunia kedirgantaraan. Sedikit skandium pada aluminium membuatnya seringan plastik tapi sekuat titanium untuk pesawat tempur MiG."},
  {z:22,sym:"Ti",name:"Titanium",nameEn:"Titanium",cat:"transition",period:4,group:4,mass:47.867,melt:1941,boil:3560,density:4.506,electro:1.54,radius:176,ionization:659,config:"[Ar] 3d² 4s²",shells:[2,8,10,2],phase:"solid",desc:"Rasio kekuatan-terhadap-berat tertinggi! Menolak korosi bahkan di air laut. Material jet supersonik (SR-71 Blackbird), kapal selam nuklir, dan implan cyborg."},
  {z:23,sym:"V",name:"Vanadium",nameEn:"Vanadium",cat:"transition",period:4,group:5,mass:50.942,melt:2183,boil:3680,density:6.0,electro:1.63,radius:171,ionization:651,config:"[Ar] 3d³ 4s²",shells:[2,8,11,2],phase:"solid",desc:"Menjadikan baja sangat keras dan tahan guncangan mekanis (baja perkakas / kunci inggris). Cairannya di dalam larutan bisa berwarna ungu, hijau, biru, atau kuning indah."},
  {z:24,sym:"Cr",name:"Kromium",nameEn:"Chromium",cat:"transition",period:4,group:6,mass:51.996,melt:2180,boil:2944,density:7.15,electro:1.66,radius:166,ionization:653,config:"[Ar] 3d⁵ 4s¹",shells:[2,8,13,1],phase:"solid",desc:"Rahasia baja tahan karat (Stainless Steel). Lapisan krom memberi kilau cermin memukau di mobil klasik dan motor Harley. Penentu warna darah merpati pada Batu Rubi."},
  {z:25,sym:"Mn",name:"Mangan",nameEn:"Manganese",cat:"transition",period:4,group:7,mass:54.938,melt:1519,boil:2334,density:7.3,electro:1.55,radius:161,ionization:717,config:"[Ar] 3d⁵ 4s²",shells:[2,8,13,2],phase:"solid",desc:"Terkandung bintil-bintil raksasa di dasar samudra. Digunakan dalam baterai Alkaline sehari-hari dan membuat rel kereta api luar biasa kuat tanpa patah."},
  {z:26,sym:"Fe",name:"Besi",nameEn:"Iron",cat:"transition",period:4,group:8,mass:55.845,melt:1811,boil:3134,density:7.874,electro:1.83,radius:156,ionization:762,config:"[Ar] 3d⁶ 4s²",shells:[2,8,14,2],phase:"solid",desc:"Tulang punggung Peradaban Manusia. Mengisi inti Bumi yang cair, menciptakan perisai magnet pelindung planet kita. Unsur berat terakhir yang dibentuk bintang (Fusi)."},
  {z:27,sym:"Co",name:"Kobalt",nameEn:"Cobalt",cat:"transition",period:4,group:9,mass:58.933,melt:1768,boil:3200,density:8.9,electro:1.88,radius:152,ionization:760,config:"[Ar] 3d⁷ 4s²",shells:[2,8,15,2],phase:"solid",desc:"Elemen kritis pembuat Superalloy mesin turbin jet yang membara. Jantung dari evolusi baterai Lithium kendaraan listrik masa depan. Warna biru kaca kuno."},
  {z:28,sym:"Ni",name:"Nikel",nameEn:"Nickel",cat:"transition",period:4,group:10,mass:58.693,melt:1728,boil:3186,density:8.908,electro:1.91,radius:149,ionization:737,config:"[Ar] 3d⁸ 4s²",shells:[2,8,16,2],phase:"solid",desc:"Tahan korosi oksidasi ekstrem. Koin logam, dawai gitar elektrik cemerlang, dan inti dari kawah meteorit luar angkasa."},
  {z:29,sym:"Cu",name:"Tembaga",nameEn:"Copper",cat:"transition",period:4,group:11,mass:63.546,melt:1357.77,boil:2835,density:8.96,electro:1.90,radius:145,ionization:745,config:"[Ar] 3d¹⁰ 4s¹",shells:[2,8,18,1],phase:"solid",desc:"Jaringan saraf listrik planet kita. Konduktivitas tingkat tinggi. Berubah menjadi patina hijau mistis jika teroksidasi waktu (seperti Patung Liberty)."},
  {z:30,sym:"Zn",name:"Seng",nameEn:"Zinc",cat:"transition",period:4,group:12,mass:65.38,melt:692.68,boil:1180,density:7.134,electro:1.65,radius:142,ionization:906,config:"[Ar] 3d¹⁰ 4s²",shells:[2,8,18,2],phase:"solid",desc:"Logam pelindung yang mengorbankan dirinya sendiri (Galvanisasi) agar besi tidak berkarat. Penting bagi sistem imun tubuh manusia (katalis 300+ enzim)."},
  {z:31,sym:"Ga",name:"Galium",nameEn:"Gallium",cat:"post-transition",period:4,group:13,mass:69.723,melt:302.91,boil:2477,density:5.91,electro:1.81,radius:136,ionization:579,config:"[Ar] 3d¹⁰ 4s² 4p¹",shells:[2,8,18,3],phase:"solid",desc:"Bisa meleleh bagai sihir hanya dengan suhu telapak tangan manusia (29.8°C). Komponen krusial LED biru terang dan perangkat semikonduktor militer generasi canggih."},
  {z:32,sym:"Ge",name:"Germanium",nameEn:"Germanium",cat:"metalloid",period:4,group:14,mass:72.630,melt:1211.40,boil:3106,density:5.323,electro:2.01,radius:125,ionization:762,config:"[Ar] 3d¹⁰ 4s² 4p²",shells:[2,8,18,4],phase:"solid",desc:"Semikonduktor pendiri Era Elektronik sebelum digantikan Silikon. Kini memicu era kabel fiber optik internet antarbenua berkecepatan cahaya."},
  {z:33,sym:"As",name:"Arsen",nameEn:"Arsenic",cat:"metalloid",period:4,group:15,mass:74.922,melt:1090,boil:887,density:5.727,electro:2.18,radius:114,ionization:947,config:"[Ar] 3d¹⁰ 4s² 4p³",shells:[2,8,18,5],phase:"solid",desc:"Dikenal sebagai 'Raja Racun' favorit para pembunuh sejarah karena tak berbau dan berasa. Ironisnya kini diandalkan untuk menyempurnakan laser gallium arsenide."},
  {z:34,sym:"Se",name:"Selenium",nameEn:"Selenium",cat:"nonmetal",period:4,group:16,mass:78.971,melt:494,boil:958,density:4.81,electro:2.55,radius:103,ionization:941,config:"[Ar] 3d¹⁰ 4s² 4p⁴",shells:[2,8,18,6],phase:"solid",desc:"Mampu menghantarkan listrik saat disinari cahaya (Fotokonduktif). Jantung mesin fotokopi dan sel fotolistrik kamera legendaris."},
  {z:35,sym:"Br",name:"Brom",nameEn:"Bromine",cat:"halogen",period:4,group:17,mass:79.904,melt:265.8,boil:332.0,density:3.1028,electro:2.96,radius:114,ionization:1140,config:"[Ar] 3d¹⁰ 4s² 4p⁵",shells:[2,8,18,7],phase:"liquid",desc:"Satu dari dua elemen yang berwujud cair di suhu ruang. Cairan merah darah pekat dan sangat berbau mencekik. Bahan retardant penahan api yang luar biasa."},
  {z:36,sym:"Kr",name:"Kripton",nameEn:"Krypton",cat:"noble",period:4,group:18,mass:83.798,melt:115.79,boil:119.93,density:0.003733,electro:null,radius:88,ionization:1351,config:"[Ar] 3d¹⁰ 4s² 4p⁶",shells:[2,8,18,8],phase:"gas",desc:"Bukan kelemahan Superman! Gas bercahaya putih-hijau di tabung neon. Laser fluorida Kripton digunakan untuk mencetak sirkuit mikrochip dengan presisi nanometer."},
  {z:37,sym:"Rb",name:"Rubidium",nameEn:"Rubidium",cat:"alkali",period:5,group:1,mass:85.468,melt:312.46,boil:961,density:1.532,electro:0.82,radius:265,ionization:403,config:"[Kr] 5s¹",shells:[2,8,18,8,1],phase:"solid",desc:"Logam lembut dengan reaktivitas gila yang langsung terbakar oleh kelembapan udara. Material inti untuk penelitian fisika Kondensat Bose-Einstein (materi terdingin di alam semesta)."},
  {z:38,sym:"Sr",name:"Stronsium",nameEn:"Strontium",cat:"alkaline",period:5,group:2,mass:87.62,melt:1050,boil:1655,density:2.64,electro:0.95,radius:219,ionization:550,config:"[Kr] 5s²",shells:[2,8,18,8,2],phase:"solid",desc:"Pencipta warna merah crimson terang pada kembang api mewah. Sayangnya, isotop Sr-90 dari ledakan nuklir terserap ke tulang manusia menggantikan kalsium."},
  {z:39,sym:"Y",name:"Itrium",nameEn:"Yttrium",cat:"transition",period:5,group:3,mass:88.906,melt:1799,boil:3609,density:4.472,electro:1.22,radius:212,ionization:600,config:"[Kr] 4d¹ 5s²",shells:[2,8,18,9,2],phase:"solid",desc:"Otak di balik warna merah layar TV tabung kuno. Kini jadi komponen vital superkonduktor suhu tinggi (YBCO) yang bisa levitasi mengambang di atas magnet."},
  {z:40,sym:"Zr",name:"Zirkonium",nameEn:"Zirconium",cat:"transition",period:5,group:4,mass:91.224,melt:2128,boil:4682,density:6.506,electro:1.33,radius:206,ionization:640,config:"[Kr] 4d² 5s²",shells:[2,8,18,10,2],phase:"solid",desc:"Transparan terhadap tembakan partikel neutron! Karenanya wajib digunakan sebagai pipa bungkus bahan bakar uranium di dalam inti Reaktor Nuklir."},
  {z:41,sym:"Nb",name:"Niobium",nameEn:"Niobium",cat:"transition",period:5,group:5,mass:92.906,melt:2750,boil:5017,density:8.57,electro:1.6,radius:198,ionization:652,config:"[Kr] 4d⁴ 5s¹",shells:[2,8,18,12,1],phase:"solid",desc:"Didinginkan dengan helium cair, ia menjadi elektromagnet superkonduktor super kuat yang dipakai di mesin penumbuk partikel terbesar (LHC CERN) dan scanner MRI rumah sakit."},
  {z:42,sym:"Mo",name:"Molibdenum",nameEn:"Molybdenum",cat:"transition",period:5,group:6,mass:95.95,melt:2896,boil:4912,density:10.22,electro:2.16,radius:190,ionization:685,config:"[Kr] 4d⁵ 5s¹",shells:[2,8,18,13,1],phase:"solid",desc:"Katalis rahasia di kilang minyak yang menghilangkan polusi belerang kotor. Menjaga ketajaman dan kekuatan pedang samurai atau tank baja perang saat suhu ekstrem."},
  {z:43,sym:"Tc",name:"Teknesium",nameEn:"Technetium",cat:"transition",period:5,group:7,mass:98,melt:2430,boil:4538,density:11.5,electro:1.9,radius:183,ionization:702,config:"[Kr] 4d⁵ 5s²",shells:[2,8,18,13,2],phase:"solid",desc:"Unsur 'Hantu' radioaktif sintetik pertama buatan manusia. Tidak ada di alam karena meluruh cepat. Pelacak andalan dalam injeksi medis (pencitraan nuklir tulang/jantung)."},
  {z:44,sym:"Ru",name:"Ruthenium",nameEn:"Ruthenium",cat:"transition",period:5,group:8,mass:101.07,melt:2607,boil:4423,density:12.37,electro:2.2,radius:178,ionization:711,config:"[Kr] 4d⁷ 5s¹",shells:[2,8,18,15,1],phase:"solid",desc:"Logam mulia eksotis pelapis sakelar memori di hardisk komputermu, mengizinkan penyimpanan terabyte data di piringan magnetik super kecil."},
  {z:45,sym:"Rh",name:"Rhodium",nameEn:"Rhodium",cat:"transition",period:5,group:9,mass:102.91,melt:2237,boil:3968,density:12.41,electro:2.28,radius:173,ionization:720,config:"[Kr] 4d⁸ 5s¹",shells:[2,8,18,16,1],phase:"solid",desc:"Sering menjadi logam termahal di Bumi (mengalahkan Emas). Penghancur maut polusi beracun knalpot mobil melalui keajaiban catalytic converter."},
  {z:46,sym:"Pd",name:"Paladium",nameEn:"Palladium",cat:"transition",period:5,group:10,mass:106.42,melt:1828.05,boil:3236,density:12.023,electro:2.20,radius:169,ionization:805,config:"[Kr] 4d¹⁰",shells:[2,8,18,18],phase:"solid",desc:"Spons ajaib yang bisa 'memakan' dan menyaring gas hidrogen murni hingga 900x volumenya sendiri! Emas putih perhiasan mahal merupakan campuran dari paladium."},
  {z:47,sym:"Ag",name:"Perak",nameEn:"Silver",cat:"transition",period:5,group:11,mass:107.87,melt:1234.93,boil:2435,density:10.49,electro:1.93,radius:165,ionization:731,config:"[Kr] 4d¹⁰ 5s¹",shells:[2,8,18,18,1],phase:"solid",desc:"Raja penghantar listrik & penolak panas paling absolut sejagat! Ion perak juga sanggup mencabik sel mikroba, membuatnya jadi pembunuh bakteri kuno dan canggih."},
  {z:48,sym:"Cd",name:"Kadmium",nameEn:"Cadmium",cat:"transition",period:5,group:12,mass:112.41,melt:594.22,boil:1040,density:8.65,electro:1.69,radius:161,ionization:868,config:"[Kr] 4d¹⁰ 5s²",shells:[2,8,18,18,2],phase:"solid",desc:"Racun senyap. Pencipta pigmen kuning cerah lukisan Van Gogh dan andalan baterai Ni-Cd retro. Jika terminum limbahnya, tulang manusia rapuh dan hancur (Penyakit Itai-Itai)."},
  {z:49,sym:"In",name:"Indium",nameEn:"Indium",cat:"post-transition",period:5,group:13,mass:114.82,melt:429.75,boil:2345,density:7.31,electro:1.78,radius:156,ionization:558,config:"[Kr] 4d¹⁰ 5s² 5p¹",shells:[2,8,18,18,3],phase:"solid",desc:"Darahnya industri Layar Sentuh. Oksida timah indium (ITO) memancarkan listrik tembus pandang, membuat usapan jari di layar smartphone-mu bisa merespon ajaib."},
  {z:50,sym:"Sn",name:"Timah",nameEn:"Tin",cat:"post-transition",period:5,group:14,mass:118.71,melt:505.08,boil:2875,density:7.265,electro:1.96,radius:145,ionization:709,config:"[Kr] 4d¹⁰ 5s² 5p²",shells:[2,8,18,18,4],phase:"solid",desc:"Mengawali Zaman Perunggu pemicu evolusi manusia (jika dicampur tembaga). Jika ditekuk timah murni, dia akan 'menjerit' karena pergeseran kristalnya."},
  {z:51,sym:"Sb",name:"Antimon",nameEn:"Antimony",cat:"metalloid",period:5,group:15,mass:121.76,melt:903.78,boil:1908,density:6.697,electro:2.05,radius:133,ionization:834,config:"[Kr] 4d¹⁰ 5s² 5p³",shells:[2,8,18,18,5],phase:"solid",desc:"Elemen kosmetik kuno Cleopatra kini berevolusi jadi bahan super penolak api (flame retardant) yang disemprotkan di jok mobil dan kasur busa rumah kita."},
  {z:52,sym:"Te",name:"Telurium",nameEn:"Tellurium",cat:"metalloid",period:5,group:16,mass:127.60,melt:722.66,boil:1261,density:6.24,electro:2.1,radius:123,ionization:869,config:"[Kr] 4d¹⁰ 5s² 5p⁴",shells:[2,8,18,18,6],phase:"solid",desc:"Metaloid langka pencipta aliansi panel surya tipis (CdTe) paling efisien penyedot sinar fusi matahari. Kalau tersentuh pekerja pabrik, nafasnya akan berbau bawang putih kronis."},
  {z:53,sym:"I",name:"Iodin",nameEn:"Iodine",cat:"halogen",period:5,group:17,mass:126.90,melt:386.85,boil:457.4,density:4.933,electro:2.66,radius:140,ionization:1008,config:"[Kr] 4d¹⁰ 5s² 5p⁵",shells:[2,8,18,18,7],phase:"solid",desc:"Kristal abu-abu yang menyublim jadi uap ungu mistis. Cairannya dipakai mengolesi luka robek berdarah. Kunci hormon tiroid pencegah manusia terkena stunting idiot."},
  {z:54,sym:"Xe",name:"Xenon",nameEn:"Xenon",cat:"noble",period:5,group:18,mass:131.29,melt:161.40,boil:165.03,density:0.005894,electro:null,radius:108,ionization:1170,config:"[Kr] 4d¹⁰ 5s² 5p⁶",shells:[2,8,18,18,8],phase:"gas",desc:"Gas propelan utama jet Pendorong Ion pada satelit luar angkasa canggih Starlink. Jika disetrum arusnya menghasilkan kilat cahaya paling terang penyilau bioskop IMAX."},
  {z:55,sym:"Cs",name:"Sesium",nameEn:"Cesium",cat:"alkali",period:6,group:1,mass:132.91,melt:301.59,boil:944,density:1.873,electro:0.79,radius:298,ionization:376,config:"[Xe] 6s¹",shells:[2,8,18,18,8,1],phase:"solid",desc:"Logam gila ini mencair di suhu ruang dan bereaksi fatal dengan es! Getaran kuantum atomik 9,192,631,770 per detiknya mendefinisikan standar JAM ATOM GPS GPS seluruh bumi."},
  {z:56,sym:"Ba",name:"Barium",nameEn:"Barium",cat:"alkaline",period:6,group:2,mass:137.33,melt:1000,boil:2170,density:3.51,electro:0.89,radius:253,ionization:503,config:"[Xe] 6s²",shells:[2,8,18,18,8,2],phase:"solid",desc:"Bubuk putih minuman susu logam berat. Rela ditelan pasien agar pencernaannya menyala terang saat ditembak radiasi X-Ray rontgen perut."},
  {z:57,sym:"La",name:"Lantanum",nameEn:"Lanthanum",cat:"lanthanide",period:6,group:null,mass:138.91,melt:1193,boil:3737,density:6.162,electro:1.10,radius:240,ionization:538,config:"[Xe] 5d¹ 6s²",shells:[2,8,18,18,9,2],phase:"solid",desc:"Pembuka gerbang zona Langka (Rare-Earth). Mampu mengunci hidrogen raksasa dalam baterai mobil Hybrid legendaris Prius. Membantu teleskop optik memfokus bintang jauh."},
  {z:58,sym:"Ce",name:"Serium",nameEn:"Cerium",cat:"lanthanide",period:6,group:null,mass:140.12,melt:1068,boil:3716,density:6.77,electro:1.12,radius:235,ionization:534,config:"[Xe] 4f¹ 5d¹ 6s²",shells:[2,8,18,19,9,2],phase:"solid",desc:"Lantanida terbanyak pencetus percikan api di roda korek gas (Ferrocerium). Ditaruh juga di dalam dinding oven pemanggang modern untuk membersihkan lemak gosong sendiri."},
  {z:59,sym:"Pr",name:"Praseodimium",nameEn:"Praseodymium",cat:"lanthanide",period:6,group:null,mass:140.91,melt:1208,boil:3793,density:6.77,electro:1.13,radius:239,ionization:527,config:"[Xe] 4f³ 6s²",shells:[2,8,18,21,8,2],phase:"solid",desc:"Satu dari \"Kembar Hijau\" logam langka pembentuk perisai kacamata las yang bisa menyerap sinar kuning membutakan. Komponen mesin jet siluman tempur."},
  {z:60,sym:"Nd",name:"Neodimium",nameEn:"Neodymium",cat:"lanthanide",period:6,group:null,mass:144.24,melt:1297,boil:3347,density:7.01,electro:1.14,radius:229,ionization:533,config:"[Xe] 4f⁴ 6s²",shells:[2,8,18,22,8,2],phase:"solid",desc:"Sang Pembuat Gaya Tarik Magnet Terkuat Sejagad! Tanpa NdFeB tidak ada dinamo turbin angin raksasa, motor tesla brutal EV, hingga bass kencang headphone mahalmu."},
  {z:61,sym:"Pm",name:"Prometium",nameEn:"Promethium",cat:"lanthanide",period:6,group:null,mass:145,melt:1315,boil:3273,density:7.26,electro:1.13,radius:236,ionization:540,config:"[Xe] 4f⁵ 6s²",shells:[2,8,18,23,8,2],phase:"solid",desc:"Tidak wujud di bumi alami. Bersinar hijau angker dari sisa abu bom nuklir reaktor. Dipakai sebagai Baterai Atom abadi kecil satelit pengintai dan alat pacu jantung."},
  {z:62,sym:"Sm",name:"Samarium",nameEn:"Samarium",cat:"lanthanide",period:6,group:null,mass:150.36,melt:1345,boil:2067,density:7.52,electro:1.17,radius:229,ionization:545,config:"[Xe] 4f⁶ 6s²",shells:[2,8,18,24,8,2],phase:"solid",desc:"Pembuat magnet tangguh tahan panas neraka (Samarium-Kobalt). Rudal balistik siluman bergantung pada daya magnet ini meski bodinya terbakar bergesekan udara atmosfer."},
  {z:63,sym:"Eu",name:"Europium",nameEn:"Europium",cat:"lanthanide",period:6,group:null,mass:151.96,melt:1099,boil:1802,density:5.244,electro:null,radius:233,ionization:547,config:"[Xe] 4f⁷ 6s²",shells:[2,8,18,25,8,2],phase:"solid",desc:"Pembawa Warna Biru & Merah. Layar smartphone memukau warna-warni meminjam pijar fluoresens europium. Euro-Dollar Eropa ditaburi ini untuk deteksi sinar anti-palsu."},
  {z:64,sym:"Gd",name:"Gadolinium",nameEn:"Gadolinium",cat:"lanthanide",period:6,group:null,mass:157.25,melt:1585,boil:3546,density:7.90,electro:1.20,radius:237,ionization:593,config:"[Xe] 4f⁷ 5d¹ 6s²",shells:[2,8,18,25,9,2],phase:"solid",desc:"Injeksi cairan radiologi pelacak pembuluh darah saat masuk mesin pindai MRI rumah sakit. Unsur ini jadi hangat memanas seketika ketika memasuki medan magnetik besar."},
  {z:65,sym:"Tb",name:"Terbium",nameEn:"Terbium",cat:"lanthanide",period:6,group:null,mass:158.93,melt:1629,boil:3503,density:8.23,electro:null,radius:221,ionization:566,config:"[Xe] 4f⁹ 6s²",shells:[2,8,18,27,8,2],phase:"solid",desc:"Kunci warna hijau zamrud terang di LCD. Jika dicampur besi jadi material Terfenol-D yang bisa menyusut/mengembang fisik menakjubkan tiap disentuh gelombang magnet (speaker pelat rahasia)."},
  {z:66,sym:"Dy",name:"Disprosium",nameEn:"Dysprosium",cat:"lanthanide",period:6,group:null,mass:162.50,melt:1680,boil:2840,density:8.540,electro:1.22,radius:228,ionization:573,config:"[Xe] 4f¹⁰ 6s²",shells:[2,8,18,28,8,2],phase:"solid",desc:"Dosis steroid pendongkrak pertahanan magnet mobil listrik supaya tidak loyo mati mendadak saat dinamo terbakar panas dipacu tinggi berjam-jam."},
  {z:67,sym:"Ho",name:"Holmium",nameEn:"Holmium",cat:"lanthanide",period:6,group:null,mass:164.93,melt:1734,boil:2993,density:8.79,electro:1.23,radius:226,ionization:581,config:"[Xe] 4f¹¹ 6s²",shells:[2,8,18,29,8,2],phase:"solid",desc:"Raja Momen Magnetik tertinggi semua benda Bumi. Diolesi pada ujung kutub MRI penembus atom otak medis dan pemicu pemotong tumor mata laser dokter."},
  {z:68,sym:"Er",name:"Erbium",nameEn:"Erbium",cat:"lanthanide",period:6,group:null,mass:167.26,melt:1802,boil:3141,density:9.066,electro:1.24,radius:226,ionization:589,config:"[Xe] 4f¹² 6s²",shells:[2,8,18,30,8,2],phase:"solid",desc:"Tanpa Erbium, internet dunia mati lamban. Penguat doping kabel serat fiber optik bawah laut transatlantik agar laser sinyal WiFimu bisa membelah benua tanpa pudar energinya."},
  {z:69,sym:"Tm",name:"Tulium",nameEn:"Thulium",cat:"lanthanide",period:6,group:null,mass:168.93,melt:1818,boil:2223,density:9.32,electro:1.25,radius:222,ionization:597,config:"[Xe] 4f¹³ 6s²",shells:[2,8,18,31,8,2],phase:"solid",desc:"Super langka! Diradiasi dalam reaktor berubah menjadi pil sakti Tm-170, baterai pancar Sinar X-ray mesin rontgen portabel saku untuk memeriksa tulang patah tanpa stopkontak listrik."},
  {z:70,sym:"Yb",name:"Iterbium",nameEn:"Ytterbium",cat:"lanthanide",period:6,group:null,mass:173.04,melt:1097,boil:1469,density:6.90,electro:null,radius:222,ionization:603,config:"[Xe] 4f¹⁴ 6s²",shells:[2,8,18,32,8,2],phase:"solid",desc:"Pusat jantung pencipta JAM KUANTUM OPTIK terekstrem umat manusia; hanya akan meleset satu hitungan detik tiap seluruh alam semesta mulai kiamat (ribuan miliaran tahun)."},
  {z:71,sym:"Lu",name:"Lutesium",nameEn:"Lutetium",cat:"lanthanide",period:6,group:null,mass:174.97,melt:1925,boil:3675,density:9.841,electro:1.27,radius:217,ionization:524,config:"[Xe] 4f¹⁴ 5d¹ 6s²",shells:[2,8,18,32,9,2],phase:"solid",desc:"Terkeras dan terberat di antara lantanida langka mahal harganya. Digunakan kristalnya sebagai pelacak PET SCAN kanker akurat 3D hingga penentu umur jatuhnya meteor purba raksasa."},
  {z:72,sym:"Hf",name:"Hafnium",nameEn:"Hafnium",cat:"transition",period:6,group:4,mass:178.49,melt:2506,boil:4876,density:13.31,electro:1.3,radius:208,ionization:659,config:"[Xe] 4f¹⁴ 5d² 6s²",shells:[2,8,18,32,10,2],phase:"solid",desc:"Vampir pelahap tembakan Partikel Neutron reaktor atom. Tiang batang raksasa rem darurat untuk memadamkan ledakan reaksi berantai fusi pabrik listrik Nuklir."},
  {z:73,sym:"Ta",name:"Tantalum",nameEn:"Tantalum",cat:"transition",period:6,group:5,mass:180.95,melt:3290,boil:5731,density:16.69,electro:1.5,radius:200,ionization:761,config:"[Xe] 4f¹⁴ 5d³ 6s²",shells:[2,8,18,32,11,2],phase:"solid",desc:"Menolak diuraikan asam keras paling korosif. Ditimbun sebagai kapasitor serbuk ajaib mungil di jeroan micro-chip jutaan Apple/Samsung di sakumu."},
  {z:74,sym:"W",name:"Wolfram",nameEn:"Tungsten",cat:"transition",period:6,group:6,mass:183.84,melt:3695,boil:5828,density:19.3,electro:2.36,radius:193,ionization:770,config:"[Xe] 4f¹⁴ 5d⁴ 6s²",shells:[2,8,18,32,12,2],phase:"solid",desc:"Suhu pelelehan paling Gila Panas! Filamen pijar bohlam Edison sejarah hingga proyektil penetrasi cangkang baja senapan Mesin Penembus Tank Lapis Baja (Penembus Kinetik)."},
  {z:75,sym:"Re",name:"Renium",nameEn:"Rhenium",cat:"transition",period:6,group:7,mass:186.21,melt:3459,boil:5869,density:21.02,electro:1.9,radius:188,ionization:760,config:"[Xe] 4f¹⁴ 5d⁵ 6s²",shells:[2,8,18,32,13,2],phase:"solid",desc:"Dicampur dalam sayap pemotong turbin mesin pendorong pesawat Jet Tempur Super Cepat F-35 agar tidak leleh menguap terpanggang hawa semburan Plasma roket."},
  {z:76,sym:"Os",name:"Osmium",nameEn:"Osmium",cat:"transition",period:6,group:8,mass:190.23,melt:3306,boil:5285,density:22.59,electro:2.2,radius:185,ionization:840,config:"[Xe] 4f¹⁴ 5d⁶ 6s²",shells:[2,8,18,32,14,2],phase:"solid",desc:"Zat Material TERBERAT PALING PADAT Sejagad Raya Alam Semesta (2x lebih berat dari batu peluru emas hitam)! Keras gila tak berkarat menghiasi mata ballpoin mahal raja-raja kaligrafi."},
  {z:77,sym:"Ir",name:"Iridium",nameEn:"Iridium",cat:"transition",period:6,group:9,mass:192.22,melt:2719,boil:4403,density:22.56,electro:2.2,radius:180,ionization:880,config:"[Xe] 4f¹⁴ 5d⁷ 6s²",shells:[2,8,18,32,15,2],phase:"solid",desc:"Sisa Abu Serbuk Bintang Luar Angkasa pencabut nyawa purba. Jejak debunya di bebatuan bumi bukti kuat Hantaman Asteroid raksasa pemusnah total kerajaan Dinosaurus T-Rex (K-Pg Event)."},
  {z:78,sym:"Pt",name:"Platinum",nameEn:"Platinum",cat:"transition",period:6,group:10,mass:195.08,melt:2041.35,boil:4098,density:21.45,electro:2.28,radius:177,ionization:870,config:"[Xe] 4f¹⁴ 5d⁹ 6s¹",shells:[2,8,18,32,17,1],phase:"solid",desc:"Emas Putih Murni Anti-Noda. Jantung Fuel Cell ajaib perombak Gas Hidrogen mobil jadi uap H2O tanpa bakar api polusi kotor pembawa zaman mesin Energi Hijau murni."},
  {z:79,sym:"Au",name:"Emas",nameEn:"Gold",cat:"transition",period:6,group:11,mass:196.97,melt:1337.33,boil:3129,density:19.30,electro:2.54,radius:174,ionization:890,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s¹",shells:[2,8,18,32,18,1],phase:"solid",desc:"Raja Uang Abadi tahan karat oksigen Bumi sejak peradaban Firaun. Harta karun kabel emas pelindung sirkuit radioaktif satelit emas ruang angkasa, Apollo hingga baju visior astronot penangkal silau mentari galaksi."},
  {z:80,sym:"Hg",name:"Raksa",nameEn:"Mercury",cat:"transition",period:6,group:12,mass:200.59,melt:234.32,boil:629.88,density:13.534,electro:2.00,radius:171,ionization:1007,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s²",shells:[2,8,18,32,18,2],phase:"liquid",desc:"Setan Perak Mematikan Terminator T-1000! Metal yang aneh wujud cair misterius beracun memakan saraf otak manusia pengukur tekanan barometer sihir masa lalu penambang miskin emas ilegal."},
  {z:81,sym:"Tl",name:"Talium",nameEn:"Thallium",cat:"post-transition",period:6,group:13,mass:204.38,melt:577,boil:1746,density:11.85,electro:1.62,radius:156,ionization:589,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹",shells:[2,8,18,32,18,3],phase:"solid",desc:"Serbuk Dosa mematikan Racun Agatah Christie tanpa jejak warna dan bau menipu detektif CIA PD 2 penumbang agen spionase KGB era racun rahasia perang dingin tikus-tikus bawah ranjang."},
  {z:82,sym:"Pb",name:"Timbal",nameEn:"Lead",cat:"post-transition",period:6,group:14,mass:207.2,melt:600.61,boil:2022,density:11.34,electro:2.33,radius:154,ionization:716,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²",shells:[2,8,18,32,18,4],phase:"solid",desc:"Tembok perisai tameng terakhir umat manusia sang penahan sinar gamma maut Reaktor Chernobyl, mesin sinar Rontgen X-ray Superman pelindung mandul, peluru gotri masa lalu Roma Kuno yang bikin penduduk idiot."},
  {z:83,sym:"Bi",name:"Bismut",nameEn:"Bismuth",cat:"post-transition",period:6,group:15,mass:208.98,melt:544.7,boil:1837,density:9.78,electro:2.02,radius:143,ionization:703,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³",shells:[2,8,18,32,18,5],phase:"solid",desc:"Logam magis pembuat formasi struktur kristal labirin kubus warna-warni pelangi hologram alami nan cantik pengganti timah peluru ramah lingkungan obat penyembuh mual lambung merah Pepto-Bismol."},
  {z:84,sym:"Po",name:"Polonium",nameEn:"Polonium",cat:"post-transition",period:6,group:16,mass:209,melt:527,boil:1235,density:9.32,electro:2.0,radius:135,ionization:812,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴",shells:[2,8,18,32,18,6],phase:"solid",desc:"Nyala racun radiasi pemusnah alfa mematikan KGB meminum teh sianida penemu Marie Curie hadiah Nobel hingga membakar satelit gelap rahasia luar angkasa."},
  {z:85,sym:"At",name:"Astatin",nameEn:"Astatine",cat:"halogen",period:6,group:17,mass:210,melt:575,boil:610,density:7,electro:2.2,radius:127,ionization:920,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵",shells:[2,8,18,32,18,7],phase:"solid",desc:"Hantu yang menghilang wujud 28 gram seluruh benua sekejap memudar hitungan detik dicari pencabut tumor ganas radio-terapi medis presisi genetik penumpas sel iblis mati kanker otak rahasia masa depan."},
  {z:86,sym:"Rn",name:"Radon",nameEn:"Radon",cat:"noble",period:6,group:18,mass:222,melt:202,boil:211.45,density:0.00973,electro:null,radius:120,ionization:1037,config:"[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶",shells:[2,8,18,32,18,8],phase:"gas",desc:"Mimpi buruk pembunuh tak kasat mata terhirup dari sela fondasi batuan gelap rumah bawah tanah penyumbang rekor radiasi maut kanker perokok tiada asap bau belaka tak terlihat menembus pelindung dinding semen."},
  {z:87,sym:"Fr",name:"Fransium",nameEn:"Francium",cat:"alkali",period:7,group:1,mass:223,melt:300,boil:950,density:1.87,electro:0.7,radius:348,ionization:380,config:"[Rn] 7s¹",shells:[2,8,18,32,18,8,1],phase:"solid",desc:"Juara Logam Tergila jika mencium air! Meledak dahsyat radioaktif menghancurkan dirinya sendiri kilat fana hanya ada satu sendok debunya tersebar seluas semesta Bumi."},
  {z:88,sym:"Ra",name:"Radium",nameEn:"Radium",cat:"alkaline",period:7,group:2,mass:226,melt:973,boil:2010,density:5.5,electro:0.9,radius:283,ionization:509,config:"[Rn] 7s²",shells:[2,8,18,32,18,8,2],phase:"solid",desc:"Sihir cahaya pendar Gadis Pabrik Arloji Angker bersinar menembus hitam pekat malam penggerogot rahang gigi tengkorak abad sejarah Curie berujung senjata anti pelacak penghancur tumor sumsum kanker maut Ra-223."},
  {z:89,sym:"Ac",name:"Aktinium",nameEn:"Actinium",cat:"actinide",period:7,group:null,mass:227,melt:1323,boil:3471,density:10.07,electro:1.1,radius:260,ionization:499,config:"[Rn] 6d¹ 7s²",shells:[2,8,18,32,18,9,2],phase:"solid",desc:"Bercahaya Biru Spektral hantu udara mengionisasi ruang oksigen penyala Alpha pemutus rantai sel mutasi kanker rahasia penembak tepat mikroskopis kemo Ac-225 antibodi masa depan canggih medis presisi."},
  {z:90,sym:"Th",name:"Torium",nameEn:"Thorium",cat:"actinide",period:7,group:null,mass:232.04,melt:2115,boil:5061,density:11.72,electro:1.3,radius:237,ionization:587,config:"[Rn] 6d² 7s²",shells:[2,8,18,32,18,10,2],phase:"solid",desc:"Dewa Thor Palu masa depan Reaktor Umat Manusia aman tanpa ledak tanpa kiamat limbah atom penggerak lampu kemah menyala kuno masa lalu yang disulap energi fusi garam cair listrik tiada batas aman."},
  {z:91,sym:"Pa",name:"Protaktinium",nameEn:"Protactinium",cat:"actinide",period:7,group:null,mass:231.04,melt:1841,boil:4300,density:15.37,electro:1.5,radius:243,ionization:568,config:"[Rn] 5f² 6d¹ 7s²",shells:[2,8,18,32,20,9,2],phase:"solid",desc:"Pengukur kalender mesin waktu lautan detektif iklim es masa lalu meneliti purba sedimen misteri asal letupan Uranium terkurung limbah reaktor kiamat beracun ekstrem."},
  {z:92,sym:"U",name:"Uranium",nameEn:"Uranium",cat:"actinide",period:7,group:null,mass:238.03,melt:1405.3,boil:4404,density:19.1,electro:1.38,radius:175,ionization:598,config:"[Rn] 5f³ 6d¹ 7s²",shells:[2,8,18,32,21,9,2],phase:"solid",desc:"Tuhan Api Reaktor Pencipta Energi Mega Watt Pembangkit Listrik Dunia belah rantai atom sekaligus Mesin Monster Pembakar Hiroshima Oppenheimer pemicu peradaban bom kiamat kaca hijau antik Uranium Glass pendar rahasia."},
  {z:93,sym:"Np",name:"Neptunium",nameEn:"Neptunium",cat:"actinide",period:7,group:null,mass:237,melt:917,boil:4273,density:20.2,electro:1.36,radius:175,ionization:605,config:"[Rn] 5f⁴ 6d¹ 7s²",shells:[2,8,18,32,22,9,2],phase:"solid",desc:"Gerbang Transuranium alien awal sintesis manusia penangkap pancar detektor neutron pemonitor Reaktor plutonium misteri pencipta isotop super langka plutonium-238 tenaga satelit baterai antariksa luar dewa laut planet."},
  {z:94,sym:"Pu",name:"Plutonium",nameEn:"Plutonium",cat:"actinide",period:7,group:null,mass:244,melt:912.5,boil:3501,density:19.816,electro:1.28,radius:175,ionization:585,config:"[Rn] 5f⁶ 7s²",shells:[2,8,18,32,24,8,2],phase:"solid",desc:"Demon Core Jantung Kiamat Hulu Ledak Nuklir perisai merah peluru bumi pembunuh masal Fat Man tapi sekaligus malaikat Baterai RTG pemanas Voyager meraba debu dingin tepian benua bintang galaksi lain."},
  {z:95,sym:"Am",name:"Amerisium",nameEn:"Americium",cat:"actinide",period:7,group:null,mass:243,melt:1449,boil:2880,density:13.69,electro:1.3,radius:175,ionization:578,config:"[Rn] 5f⁷ 7s²",shells:[2,8,18,32,25,8,2],phase:"solid",desc:"Penyelamat nyawa manusia penjaga rumah penanda alarm asap kebakaran penyiram pancar asap hitam sirine api penembus detektor berkat sihir peluruhan alfa menolong dunia tiap waktu dalam boks plastik atap rumahmu."},
  {z:96,sym:"Cm",name:"Kurium",nameEn:"Curium",cat:"actinide",period:7,group:null,mass:247,melt:1613,boil:3383,density:13.51,electro:1.3,radius:174,ionization:581,config:"[Rn] 5f⁷ 6d¹ 7s²",shells:[2,8,18,32,25,9,2],phase:"solid",desc:"Spektrometer Alpha X-Ray Laser Pendarat robot Rover Mars Curium mencicipi debu bebatuan planet Merah Alien penjelajah angkasa baterai panas nuklir misteri radiasi galaksi tinggi tiada tara penemu Curie legendaris."},
  {z:97,sym:"Bk",name:"Berkelium",nameEn:"Berkelium",cat:"actinide",period:7,group:null,mass:247,melt:1259,boil:2900,density:14.78,electro:1.3,radius:170,ionization:601,config:"[Rn] 5f⁹ 7s²",shells:[2,8,18,32,27,8,2],phase:"solid",desc:"Eksperimen laboratorium hantu target partikel hancur rahasia pencipta peluru balok elemen fiksi berat dunia sintesis fusi elemen Tennesine super berat memecah tabel periodik manusia perbatasan sihir modern sains Berkeleys."},
  {z:98,sym:"Cf",name:"Kalifornium",nameEn:"Californium",cat:"actinide",period:7,group:null,mass:251,melt:1173,boil:1743,density:15.1,electro:1.3,radius:169,ionization:608,config:"[Rn] 5f¹⁰ 7s²",shells:[2,8,18,32,28,8,2],phase:"solid",desc:"Pendeteksi BOM Emas Cair paling mahal sedunia miliaran penembak triliun peluru Neutron membedah logam emas palsu pelacak ranjau ledak bumi mendeteksi peluru nuklir tambang bawah tanah menyembuhkan tumor leher serviks ganas."},
  {z:99,sym:"Es",name:"Einsteinium",nameEn:"Einsteinium",cat:"actinide",period:7,group:null,mass:252,melt:1133,boil:1269,density:8.84,electro:1.3,radius:null,ionization:619,config:"[Rn] 5f¹¹ 7s²",shells:[2,8,18,32,29,8,2],phase:"solid",desc:"Kalkulus Debu kiamat lahir dari rahim jamur asap bom Hidrogen Megaton Pertama Bumi penghancur samudera atol karang penemu jenius fusi teori Einstein E=mc2 pelacak ilmu murni tanpa akhir akselerator misteri kelam dewa Fisika."},
  {z:100,sym:"Fm",name:"Fermium",nameEn:"Fermium",cat:"actinide",period:7,group:null,mass:257,melt:1125,boil:null,density:null,electro:1.3,radius:null,ionization:627,config:"[Rn] 5f¹² 7s²",shells:[2,8,18,32,30,8,2],phase:"solid",desc:"Fusi hantu tak berwujud debu pelacak bayang abu nuklir Fermi pencipta arsitek bom Chicago pile tumpukan rahasia penutup akhir limit penciptaan partikel penangkap alam semesta peluruhan misteri teori kuantum atom limit reaktor alam."},
  {z:101,sym:"Md",name:"Mendelevium",nameEn:"Mendelevium",cat:"actinide",period:7,group:null,mass:258,melt:1100,boil:null,density:null,electro:1.3,radius:null,ionization:635,config:"[Rn] 5f¹³ 7s²",shells:[2,8,18,32,31,8,2],phase:"solid",desc:"Sujud Dewa Alkimia bapak Tabel Periodik Mendeleev terukir abadi. Penghitung jejak jejak perkasanya diracik hanya dengan setetes demi tetes hitung cacah 1 atom di siklotron penabrak atom buatan rekayasa peramal rahasia alam dunia."},
  {z:102,sym:"No",name:"Nobelium",nameEn:"Nobelium",cat:"actinide",period:7,group:null,mass:259,melt:1100,boil:null,density:null,electro:1.3,radius:null,ionization:642,config:"[Rn] 5f¹⁴ 7s²",shells:[2,8,18,32,32,8,2],phase:"solid",desc:"Perebutan Tahta Raja Ilmuwan pemicu intrik KGB Amerika Swedia rebutan hak klaim rahasia dunia Nobel sang Dinamit pendiri penghargaan dewa dewa akal sehat sains dunia fiksi bayang peluruhan kilat partikel raksasa alfa."},
  {z:103,sym:"Lr",name:"Lawrensium",nameEn:"Lawrencium",cat:"actinide",period:7,group:3,mass:262,melt:1900,boil:null,density:null,electro:1.3,radius:null,ionization:470,config:"[Rn] 5f¹⁴ 7s² 7p¹",shells:[2,8,18,32,32,8,3],phase:"solid",desc:"Aktinida penutup saga radioaktif terakhir penjaga batas peluruhan raksasa sang Ernest Lawrence pencipta akselerator mesin tabrakan partikel pemutar atom misteri alam penembus dewa fisika inti dunia tak kasat."},
  {z:104,sym:"Rf",name:"Rutherfordium",nameEn:"Rutherfordium",cat:"transition",period:7,group:4,mass:267,melt:2400,boil:5800,density:23.2,electro:null,radius:null,ionization:580,config:"[Rn] 5f¹⁴ 6d² 7s²",shells:[2,8,18,32,32,10,2],phase:"solid",desc:"Titan Super Berat pertama Transaktinida sang penemu inti proton planet atom Rutherford. Meledak belah fusi buatan detik mili-sekon tanpa ampun misteri relativitas pelacakan waktu alam fana tak bertahan di realitas alam kita."},
  {z:105,sym:"Db",name:"Dubnium",nameEn:"Dubnium",cat:"transition",period:7,group:5,mass:268,melt:null,boil:null,density:29.3,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d³ 7s²",shells:[2,8,18,32,32,11,2],phase:"solid",desc:"Tahta Perang Dingin Kimia berdarah JINR rahasia nuklir Rusia soviet merobek sejarah klaim Amerika. Penabrak ion raksasa fusi berat langka peluruh alfa pembongkar rahasia energi inti bintang berat membelah teori masa modern kiamat fisika."},
  {z:106,sym:"Sg",name:"Seaborgium",nameEn:"Seaborgium",cat:"transition",period:7,group:6,mass:271,melt:null,boil:null,density:35,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d⁴ 7s²",shells:[2,8,18,32,32,12,2],phase:"solid",desc:"Sang Plankton Abadi Dewa Nuklir Glenn Seaborg terukir saat jasadnya masih hidup menyentuh emas sejarah. Unsur magis bayang-bayang ketiadaan wujud peluruhan hantu berat merobek tatanan relativistik tabel sihir fisika masa purba bintang berat."},
  {z:107,sym:"Bh",name:"Bohrium",nameEn:"Bohrium",cat:"transition",period:7,group:7,mass:272,melt:null,boil:null,density:37.1,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d⁵ 7s²",shells:[2,8,18,32,32,13,2],phase:"solid",desc:"Niels Bohr Kuantum Arsitek Alam penabrak bismut peluru krom tembakan maut GSI sihir berat menguap detik milidetik super berat langka rahasia energi ikat atom pengikat masa fusi buatan dewa fisika murni absolut."},
  {z:108,sym:"Hs",name:"Hassium",nameEn:"Hassium",cat:"transition",period:7,group:8,mass:277,melt:null,boil:null,density:40.7,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d⁶ 7s²",shells:[2,8,18,32,32,14,2],phase:"solid",desc:"Densitas Iblis Kerapatan Paling Hancur Mampat Berat Alam Semesta fiksi (bila stabil). Membentuk gas tetroksida volatile meniru Osmium penembus pelacak kimia ekstrem Jerman detektor atom batas penciptaan dewa transisi baris raksasa inti bumi alien hitam."},
  {z:109,sym:"Mt",name:"Meitnerium",nameEn:"Meitnerium",cat:"unknown",period:7,group:9,mass:276,melt:null,boil:null,density:37.4,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d⁷ 7s²",shells:[2,8,18,32,32,15,2],phase:"solid",desc:"Penemu Fisi Nuklir Bunda Belah Atom Rahasia kiamat tanpa tahta Lise Meitner merobek sejarah pencipta peluru penabrak bismut besi misteri kilat fana bayangan ilmu murni terberat peluruhan waktu fana super langka tabrakan dewi fusi batas akal gila partikel alfa."},
  {z:110,sym:"Ds",name:"Darmstadtium",nameEn:"Darmstadtium",cat:"unknown",period:7,group:10,mass:281,melt:null,boil:null,density:34.8,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d⁸ 7s²",shells:[2,8,18,32,32,16,2],phase:"solid",desc:"Kota Sihir Jerman GSI Darmstadt pelebur baja memutar peluru timah nikel tabrakan kilat penangkap elemen berat menembus wujud bayang-bayang ketiadaan sepersekian detik menghilang tanpa bekas teori pulau stabilitas utopia fiksi ilmiah dewa fisika pembelah inti partikel akselerator magnet absolut maut."},
  {z:111,sym:"Rg",name:"Roentgenium",nameEn:"Roentgenium",cat:"unknown",period:7,group:11,mass:282,melt:null,boil:null,density:28.7,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d⁹ 7s²",shells:[2,8,18,32,32,17,2],phase:"solid",desc:"Penembus Dinding Kaca Tulang Manusia pemancar X-Ray Roentgen pengabadi sejarah tabrakan bismut iblis nikel fusi elemen mata uang mulia terakhir dunia fana super berat kilat fana bayang-bayang ketiadaan limit cipta masa waktu absolut fiksi fisika dewa akal fusi berat kiamat partikel peluruh milidetik atom bayang fana alam fiksi."},
  {z:112,sym:"Cn",name:"Kopernikium",nameEn:"Copernicium",cat:"transition",period:7,group:12,mass:285,melt:null,boil:null,density:23.7,electro:null,radius:null,ionization:1155,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s²",shells:[2,8,18,32,32,18,2],phase:"solid",desc:"Heliosentris Bapak Galaksi Matahari Copernicus membalik tatanan ilmu rahasia fusi efek relativistik gila orbital merapat merubah wujud padat ke gas mulia khayal ajaib kimia fana super berat misteri fusi alam dunia akselerator bayang fana sihir absolut sains inti raksasa."},
  {z:113,sym:"Nh",name:"Nihonium",nameEn:"Nihonium",cat:"unknown",period:7,group:13,mass:286,melt:700,boil:1430,density:16,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹",shells:[2,8,18,32,32,18,3],phase:"solid",desc:"Matahari Terbit Pedang Asia RIKEN Jepang penakluk tahta elemen sintesis fusi pembelah tabrakan peluru atom Bismut Seng rahasia samurai pulau fusi fisika absolut peluruh ajaib ketiadaan wujud pelacak milidetik fana dewa pembelah inti berat atom pulau batas limit fana sains modern masa waktu fisika alfa alfa kiamat alfa."},
  {z:114,sym:"Fl",name:"Flerovium",nameEn:"Flerovium",cat:"unknown",period:7,group:14,mass:289,melt:200,boil:380,density:14,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²",shells:[2,8,18,32,32,18,4],phase:"solid",desc:"Titik Pusat Pulau Stabilitas Kunci Utopia Fiksi Rusia Dubna Flerov peluru Kalsium ajaib penabrak raksasa Plutonium bayangan fiksi logam atau gas mulia gas? Misteri relativistik membingungkan hukum alam murni kimia fana super berat batas akhir alam ilmu akal rahasia fusi cipta alam kiamat pembelah atom alfa raksasa waktu absolut fana."},
  {z:115,sym:"Mc",name:"Moskovium",nameEn:"Moscovium",cat:"unknown",period:7,group:15,mass:290,melt:700,boil:1400,density:13.5,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³",shells:[2,8,18,32,32,18,5],phase:"solid",desc:"Mitos Alien UFO Bob Lazar Elemen Sihir Gravitasi fiksi Area 51 penabrak Kalsium Amerisium Rusia Dubna Moskow peluruh alfa fana mili detik kilat cahaya teori pembelok ruang waktu misteri batas sains fusi akselerator pembelah partikel dewa pencipta elemen tak kasat fana kiamat nuklir bayangan alam realita fisika atom super batas rahasia alam akhir tabel alfa limit alfa."},
  {z:116,sym:"Lv",name:"Livermorium",nameEn:"Livermorium",cat:"unknown",period:7,group:16,mass:293,melt:709,boil:1085,density:12.9,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴",shells:[2,8,18,32,32,18,6],phase:"solid",desc:"Raksasa Amerika Kolaborasi Dubna LLNL penabrak raksasa Kurium fusi Kalsium kilat cahaya pencari batas akhir realita elemen berat fisika misteri waktu alfa bayang wujud rahasia sains murni akselerator atom limit fana alam pencipta peluruh kiamat alfa alfa absolut pulau fusi stabilitas rahasia dewa pembelah fiksi alfa."},
  {z:117,sym:"Ts",name:"Tennesin",nameEn:"Tennessine",cat:"unknown",period:7,group:17,mass:294,melt:700,boil:883,density:7.2,electro:null,radius:null,ionization:null,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵",shells:[2,8,18,32,32,18,7],phase:"solid",desc:"Peluru Berkelium Magis rahasia lab Oak Ridge penabrak Rusia fusi langka halogen monster berat fiksi padat teori relativistik membingungkan wujud kimia bayang mili detik pulau sihir fusi stabilitas sains dewa akselerator partikel pembelah inti akhir tabel alfa fana kiamat alfa waktu rahasia pencipta wujud fana alam batas raksasa inti alfa absolut."},
  {z:118,sym:"Og",name:"Oganesson",nameEn:"Oganesson",cat:"noble",period:7,group:18,mass:294,melt:325,boil:450,density:4.9,electro:null,radius:null,ionization:860,config:"[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶",shells:[2,8,18,32,32,18,8],phase:"solid",desc:"SANG RAJA AKHIR ALAM SEMESTA. Unsur terberat limit penciptaan tuhan tabrakan magis Kalsium target Kalifornia Yuri Oganessian manusia penemu hidup legenda batas ujung gas mulia aneh padat anomali relativistik hancur milidetik alfa rahasia fusi pulau waktu fana kiamat tabel sihir elemen batas dewa batas akal manusia!"}
];

const POSITIONS = {
  1:[1,1],2:[1,18],
  3:[2,1],4:[2,2],5:[2,13],6:[2,14],7:[2,15],8:[2,16],9:[2,17],10:[2,18],
  11:[3,1],12:[3,2],13:[3,13],14:[3,14],15:[3,15],16:[3,16],17:[3,17],18:[3,18],
  19:[4,1],20:[4,2],21:[4,3],22:[4,4],23:[4,5],24:[4,6],25:[4,7],26:[4,8],27:[4,9],28:[4,10],29:[4,11],30:[4,12],31:[4,13],32:[4,14],33:[4,15],34:[4,16],35:[4,17],36:[4,18],
  37:[5,1],38:[5,2],39:[5,3],40:[5,4],41:[5,5],42:[5,6],43:[5,7],44:[5,8],45:[5,9],46:[5,10],47:[5,11],48:[5,12],49:[5,13],50:[5,14],51:[5,15],52:[5,16],53:[5,17],54:[5,18],
  55:[6,1],56:[6,2],57:[6,3],72:[6,4],73:[6,5],74:[6,6],75:[6,7],76:[6,8],77:[6,9],78:[6,10],79:[6,11],80:[6,12],81:[6,13],82:[6,14],83:[6,15],84:[6,16],85:[6,17],86:[6,18],
  87:[7,1],88:[7,2],89:[7,3],104:[7,4],105:[7,5],106:[7,6],107:[7,7],108:[7,8],109:[7,9],110:[7,10],111:[7,11],112:[7,12],113:[7,13],114:[7,14],115:[7,15],116:[7,16],117:[7,17],118:[7,18],
  58:[9,4],59:[9,5],60:[9,6],61:[9,7],62:[9,8],63:[9,9],64:[9,10],65:[9,11],66:[9,12],67:[9,13],68:[9,14],69:[9,15],70:[9,16],71:[9,17],
  90:[10,4],91:[10,5],92:[10,6],93:[10,7],94:[10,8],95:[10,9],96:[10,10],97:[10,11],98:[10,12],99:[10,13],100:[10,14],101:[10,15],102:[10,16],103:[10,17]
};

const CAT_COLORS = {
  alkali:'#ff2a2a',
  alkaline:'#ff7b00',
  lanthanide:'#b565ff',
  actinide:'#ff007f',
  transition:'#00e5ff',
  'post-transition':'#4d4dff',
  metalloid:'#00ffaa',
  nonmetal:'#ffd500',
  halogen:'#ff5500',
  noble:'#0088ff',
  unknown:'#6b7280'
};

const CAT_NAMES = { alkali:'Logam Alkali', alkaline:'Logam Alkali Tanah', lanthanide:'Lantanida', actinide:'Aktinida', transition:'Logam Transisi', 'post-transition':'Logam Post-Transisi', metalloid:'Metaloid', nonmetal:'Nonlogam', halogen:'Halogen', noble:'Gas Mulia', unknown:'Tidak Diketahui' };

/* ========================================================
   MEMBANGUN TABEL & ANIMASI AWAL
======================================================== */
function buildTable() {
  const table = document.getElementById('periodic-table');
  const totalRows = 10;
  const totalCols = 18;
  const grid = Array.from({length: totalRows}, () => Array(totalCols).fill(null));

  ELEMENTS.forEach(el => { const pos = POSITIONS[el.z]; if (pos) grid[pos[0]-1][pos[1]-1] = el; });

  const labels = { '6,3': '57–71<br>Lan.', '7,3': '89–103<br>Act.' };

  for (let r = 0; r < totalRows; r++) {
    if (r === 7) {
      for (let c = 0; c < totalCols; c++) {
        const spacer = document.createElement('div'); spacer.className = 'element-cell spacer'; spacer.style.height = '14px'; spacer.style.aspectRatio = 'auto'; table.appendChild(spacer);
      } continue;
    }

    for (let c = 0; c < totalCols; c++) {
      const key = `${r+1},${c+1}`;
      if (labels[key]) {
        const label = document.createElement('div'); label.className = 'element-cell lan-act-label'; label.innerHTML = labels[key]; table.appendChild(label); continue;
      }

      const el = grid[r][c];
      if (!el) { const spacer = document.createElement('div'); spacer.className = 'element-cell spacer'; table.appendChild(spacer); continue; }

      const cell = document.createElement('div');
      cell.className = 'element-cell';
      cell.dataset.z = el.z;
      cell.dataset.cat = el.cat;
      
      const color = CAT_COLORS[el.cat] || CAT_COLORS.unknown;
      cell.style.setProperty('--el-color', color);
      cell.style.setProperty('--el-color-dim', color + '40');
      
      // Delay entrance animation based on atomic number
      cell.style.animationDelay = `${el.z * 0.015}s`;

      cell.innerHTML = `
        <div class="el-number">${el.z}</div>
        <div class="el-symbol">${el.sym}</div>
        <div class="el-name-always">${el.name}</div>
        <div class="el-mass">${el.mass}</div>
      `;

      // 3D Parallax Hover Effect
      cell.addEventListener('mousemove', e => {
        const rect = cell.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xPct = (x / rect.width - 0.5) * 40; 
        const yPct = -(y / rect.height - 0.5) * 40;
        cell.style.transform = `perspective(1000px) rotateX(${yPct}deg) rotateY(${xPct}deg) scale(1.15) translateZ(30px)`;
      });

      cell.addEventListener('mouseleave', () => {
        cell.style.transform = ''; // reset to CSS default
      });

      cell.addEventListener('click', () => openModal(el));
      
      // Dimming effect for others
      cell.addEventListener('mouseenter', () => { table.classList.add('is-hovering'); });
      cell.addEventListener('mouseleave', () => { table.classList.remove('is-hovering'); });

      table.appendChild(cell);
    }
  }
  updateTemperaturePhase(298);
}

/* ========================================================
   MODAL SUPER GACOR & ANIMASI BOHR
======================================================== */
let currentEl = null;
let bohrAnimId;
let animTime = 0;

function animateValue(obj, start, end, duration) {
  if(!end || isNaN(end)) { obj.innerHTML = "???"; return; }
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    // easing out
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    let val = (progress * (end - start) + start);
    // keep formatting
    obj.innerHTML = (end < 1) ? val.toExponential(2) : Math.floor(val);
    if (progress < 1) { window.requestAnimationFrame(step); } 
    else { obj.innerHTML = end; }
  };
  window.requestAnimationFrame(step);
}

function openModal(el) {
  currentEl = el;
  const overlay = document.getElementById('modal-overlay');
  const color = CAT_COLORS[el.cat] || CAT_COLORS.unknown;

  const modal = document.getElementById('modal-content');
  modal.style.setProperty('--el-color', color);
  modal.style.setProperty('--el-color-dim', color + '66');

  document.getElementById('modal-atomic-num').textContent = "Z = " + el.z;
  document.getElementById('modal-sym').textContent = el.sym;
  document.getElementById('modal-el-name').textContent = el.name;
  document.getElementById('modal-category').textContent = CAT_NAMES[el.cat] || el.cat;

  document.getElementById('m-number').textContent = el.z;
  document.getElementById('m-mass').textContent = el.mass;
  document.getElementById('m-period').textContent = el.period;
  document.getElementById('m-group').textContent = el.group || 'N/A';
  
  let phaseText = el.phase === 'solid' ? '🟢 Padat (Solid)' : el.phase === 'liquid' ? '🟠 Cair (Liquid)' : '🔵 Gas (Gas)';
  document.getElementById('m-phase').textContent = phaseText;
  document.getElementById('m-config').innerHTML = (el.config || '—').replace(/([spdf])/g, "<span style='color:var(--el-color)'>$1</span>");

  document.getElementById('m-electro').textContent = el.electro || 'N/A';
  document.getElementById('m-density').textContent = el.density ? (el.density < 0.1 ? el.density.toExponential(2) : el.density) : 'N/A';

  // Number Counter Animations
  animateValue(document.getElementById('m-melt'), 0, el.melt, 1500);
  animateValue(document.getElementById('m-boil'), 0, el.boil, 1500);
  animateValue(document.getElementById('m-radius'), 0, el.radius, 1500);
  animateValue(document.getElementById('m-ionization'), 0, el.ionization, 1500);

  document.getElementById('modal-desc').innerHTML = `<strong>ANALISIS DATA:</strong><br><span style="color:var(--el-color)">>>> </span> ${el.desc}`;

  // Shell visual
  const shellVis = document.getElementById('shell-visual');
  shellVis.innerHTML = '';
  el.shells.forEach((count, i) => {
    if (i > 0) {
      const arrow = document.createElement('span'); arrow.className = 'shell-arrow'; arrow.textContent = '»'; shellVis.appendChild(arrow);
    }
    const badge = document.createElement('div'); badge.className = 'shell-badge'; badge.textContent = count; shellVis.appendChild(badge);
  });

  switchTab('info', document.querySelector('.modal-tab'));
  overlay.style.display = 'flex';
}

function closeModal(e) {
  if (e.target === document.getElementById('modal-overlay') || e.target.classList.contains('modal-close')) {
    document.getElementById('modal-overlay').style.display = 'none';
    if(bohrAnimId) cancelAnimationFrame(bohrAnimId);
  }
}

function switchTab(tab, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  if (btn) btn.classList.add('active');
  
  if (tab === 'structure' && currentEl) {
    if(bohrAnimId) cancelAnimationFrame(bohrAnimId);
    animTime = 0;
    startBohrAnimation();
  } else {
    if(bohrAnimId) cancelAnimationFrame(bohrAnimId);
  }
}

/* LIVE BOHR ANIMATION - GACOR EDITION */
function startBohrAnimation() {
  const canvas = document.getElementById('bohr-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = 300, H = 300, cx = W/2, cy = H/2;
  const el = currentEl;
  const color = CAT_COLORS[el.cat] || CAT_COLORS.unknown;
  
  const shells = el.shells || [2];
  const maxShells = shells.length;
  const maxR = 135;

  function draw() {
    animTime += 0.015;
    
    // Trail effect instead of clearRect
    ctx.fillStyle = 'rgba(0, 5, 15, 0.2)';
    ctx.fillRect(0, 0, W, H);

    // Draw Nucleus Pulsing
    const pulse = Math.sin(animTime * 5) * 2;
    const nucR = 12 + pulse;
    
    const nucGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, nucR * 3);
    nucGlow.addColorStop(0, '#fff');
    nucGlow.addColorStop(0.3, color);
    nucGlow.addColorStop(1, 'transparent');
    
    ctx.beginPath();
    ctx.arc(cx, cy, nucR * 3, 0, Math.PI*2);
    ctx.fillStyle = nucGlow;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, nucR, 0, Math.PI*2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    ctx.fillStyle = '#000';
    ctx.font = `bold ${nucR > 13 ? 12 : 10}px Orbitron`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(el.sym, cx, cy);

    // Draw Shells & Orbiting Electrons
    shells.forEach((count, i) => {
      const r = (maxR / maxShells) * (i + 1);

      // Orbit line
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI*2);
      ctx.strokeStyle = color + '22';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Electron Speed based on shell (outer shells slower)
      const speed = (0.5 + (maxShells - i) * 0.5);

      for (let e = 0; e < count; e++) {
        // Base angle evenly spaced, plus time multiplied by speed
        const angle = ((2 * Math.PI * e) / count) + (animTime * speed);
        const ex = cx + r * Math.cos(angle);
        const ey = cy + r * Math.sin(angle);

        // Electron Body
        const eGlow = ctx.createRadialGradient(ex, ey, 0, ex, ey, 6);
        eGlow.addColorStop(0, '#fff');
        eGlow.addColorStop(0.5, color);
        eGlow.addColorStop(1, 'transparent');
        
        ctx.beginPath();
        ctx.arc(ex, ey, 6, 0, Math.PI*2);
        ctx.fillStyle = eGlow;
        ctx.fill();
      }
    });

    bohrAnimId = requestAnimationFrame(draw);
  }
  
  // Clear fully before starting loop
  ctx.clearRect(0,0,W,H);
  draw();
}

/* ========================================================
   KURSOR, BACKGROUND & KONTROL (UPDATED DENGAN EFEK FLUID)
======================================================== */
document.addEventListener('mousemove', e => {
  const glow = document.getElementById('cursor-glow');
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

let currentFilter = 'all';

document.getElementById('search').addEventListener('input', function() {
  updateDisplay(this.value.toLowerCase().trim(), currentFilter);
});

function setFilter(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.legend-item').forEach(l => l.classList.remove('active-filter'));
  if (btn) btn.classList.add('active-filter');
  updateDisplay(document.getElementById('search').value.toLowerCase().trim(), cat);
}

function updateDisplay(q, cat) {
  let count = 0;
  document.querySelectorAll('.element-cell:not(.spacer):not(.lan-act-label)').forEach(cell => {
    const el = ELEMENTS.find(e => e.z === parseInt(cell.dataset.z));
    if (!el) return;

    const matchSearch = !q || el.sym.toLowerCase().includes(q) || el.name.toLowerCase().includes(q) || el.z.toString().includes(q);
    const matchCat = cat === 'all' || el.cat === cat;

    if (matchSearch && matchCat) {
      cell.classList.remove('dimmed');
      count++;
    } else {
      cell.classList.add('dimmed');
    }
  });
  document.getElementById('selected-count').textContent = count;
}

function updateTemperaturePhase(temp) {
  document.getElementById('temp-display').textContent = temp + ' K';
  ELEMENTS.forEach(el => {
    const cell = document.querySelector(`[data-z="${el.z}"]`);
    if (!cell) return;
    let phase = (!el.melt && !el.boil) ? el.phase : (el.boil && temp >= el.boil) ? 'gas' : (el.melt && temp >= el.melt) ? 'liquid' : 'solid';
    
    // Gacor phase logic
    cell.style.boxShadow = '';
    if(phase === 'gas') cell.style.boxShadow = 'inset 0 0 20px rgba(0,255,255,0.3)';
    if(phase === 'liquid') cell.style.boxShadow = 'inset 0 0 20px rgba(255,100,0,0.3)';
  });
}

document.getElementById('temp-slider').addEventListener('input', function() { updateTemperaturePhase(parseInt(this.value)); });

/* FUNGSI EFEK FLUID/AIR INTERAKTIF */
function initBg() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  
  function resize() {
    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // 1. Array untuk partikel background statis (debu kosmik)
  const bgParticles = Array.from({length: 60}, () => ({
    x: Math.random() * canvas.width, 
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    vx: (Math.random() - 0.5) * 0.3, 
    vy: (Math.random() - 0.5) * 0.3,
    hue: Math.random() > 0.5 ? 190 : 340
  }));

  // 2. Array untuk efek cairan/fluida dari kursor
  let fluidDrops = [];
  let lastMouse = { x: canvas.width / 2, y: canvas.height / 2 };

  window.addEventListener('mousemove', e => {
    // Hitung kecepatan pergerakan mouse
    const dx = e.clientX - lastMouse.x;
    const dy = e.clientY - lastMouse.y;
    const speed = Math.sqrt(dx * dx + dy * dy);

    // Pancarkan air hanya jika mouse bergerak
    if (speed > 1) {
      // Buat beberapa tetesan sekaligus agar terlihat kental & menyatu
      const dropsCount = Math.min(Math.floor(speed / 2), 5) + 2; 
      for(let i = 0; i < dropsCount; i++) {
        fluidDrops.push({
          x: e.clientX + (Math.random() - 0.5) * 15,
          y: e.clientY + (Math.random() - 0.5) * 15,
          vx: dx * 0.15 + (Math.random() - 0.5) * 2, // Terbawa arah kursor
          vy: dy * 0.15 + (Math.random() - 0.5) * 2,
          radius: Math.random() * 15 + 20 + (speed * 0.1), // Ukuran dinamis
          life: 1,
          hue: 180 + Math.random() * 30 // Warna Cyan ke Biru Air
        });
      }
    }
    lastMouse.x = e.clientX;
    lastMouse.y = e.clientY;
  });

  function animate() {
    // Bersihkan canvas setiap frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // --- RENDER BACKGROUND DEBU KOSMIK ---
    ctx.globalCompositeOperation = 'source-over';
    bgParticles.forEach(p => {
      // Efek menjauh dari kursor (Parallax tipis)
      const dx = lastMouse.x - p.x, dy = lastMouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if(dist < 120) { p.x -= dx * 0.015; p.y -= dy * 0.015; }

      p.x += p.vx; p.y += p.vy;
      // Looping jika keluar layar
      if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;

      ctx.beginPath(); 
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, 0.4)`;
      ctx.fill();
    });

    // --- RENDER EFEK AIR / FLUIDA KURSOR ---
    // Gunakan 'screen' agar warna partikel cairan yang menumpuk jadi menyala (Metaball effect)
    ctx.globalCompositeOperation = 'screen'; 
    for (let i = 0; i < fluidDrops.length; i++) {
      let drop = fluidDrops[i];

      // Fisika air
      drop.x += drop.vx;
      drop.y += drop.vy;
      drop.vx *= 0.85; // Friksi air melambat
      drop.vy *= 0.85;
      drop.radius *= 0.93; // Air perlahan menyusut
      drop.life -= 0.015;  // Transparansi memudar

      // Hapus jika sudah terlalu kecil atau tak terlihat
      if (drop.life <= 0 || drop.radius < 1) {
        fluidDrops.splice(i, 1);
        i--;
        continue;
      }

      // Buat gradasi membulat agar terlihat seperti cairan yang bersinar
      const grad = ctx.createRadialGradient(drop.x, drop.y, 0, drop.x, drop.y, drop.radius);
      grad.addColorStop(0, `hsla(${drop.hue}, 100%, 60%, ${drop.life})`);
      grad.addColorStop(0.3, `hsla(${drop.hue}, 100%, 50%, ${drop.life * 0.6})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.beginPath();
      ctx.arc(drop.x, drop.y, drop.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }
  animate();
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal({target: document.getElementById('modal-overlay')}); });

buildTable();
initBg();