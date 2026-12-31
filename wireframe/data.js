// Statická data ukázky (vše z pohledu uživatele Honza1). h = stáří příspěvku v hodinách.
const D={me:'Honza1',
    // Profily: bio = text, hl = výběry ze storíček, photo = číslo ukázkové fotky, css = vlastní styl
    users:{
        Honza1:{bio:'Vyvíjím hry po večerech.'},
        Petr2:{bio:'Kreslím postavy a levely.',photo:21,bg:'linear-gradient(160deg,#3b2a8c,#c2417a 55%,#b4641a)'},
        Václav3:{bio:'Kolega z práce, hudba a hry.',hl:['Koncerty','Setup','Víkend']},
        Marek4:{bio:'Programátor a tester.',hl:['Buildy','Bugy','Playtesty'],photo:42,css:true},
        Klára5:{bio:'Pixel art animace a ilustrace pro indie hry.',hl:['Tilesety','Animace','Skici']},
        Tomáš6:{bio:'Tvořím synthwave, chiptune a zvukové efekty.',hl:['Synthy','Studio','Dema']},
        Lucie7:{bio:'Retro konzole, deskovky a herní fotografie.',hl:['Konzole','Deskovky','Fotomód']}
    },
    groups:[{id:'k',name:'Kamarádi',color:'var(--green)',users:['Petr2','Marek4']},{id:'c',name:'Kolegové',color:'var(--blue)',users:['Václav3']}],
    friends:['Petr2','Marek4'],
    tags:{'#gamedev':'--amber','#indiegamedev':'--pink','#videogames':'--teal','#pixelart':'--green','#synthwave':'--blue','#sounddesign':'--ac','#retro':'--amber','#virtualphotography':'--pink'},
    posts:[
        {id:1,by:'Petr2',t:'post',h:2,imgs:3,cap:'Dokončil jsem první lesní lokaci do naší plošinovky. Hodně času zabralo hlavně nasvícení a mlha v pozadí.',tags:['#gamedev','#indiegamedev','#videogames'],com:'Game development',lm:9,gr:7},
        {id:2,by:'Marek4',t:'status',h:5,tx:'Po týdnu ladění fyziky se konečně držíme stabilně na 60 FPS i při větších explozích.',lm:4,gr:3},
        {id:3,by:'Václav3',t:'music',h:24,song:'Pixel Sunrise – Chiptune Collective',tx:'Večerní playlist k programování a kreslení.',lm:4,gr:2},
        {id:4,by:'Honza1',t:'post',h:26,imgs:2,cap:'První skici hlavní postavy a pár variant barevné palety.',tags:['#gamedev'],com:'Game development',lm:6,gr:9},
        {id:5,by:'Petr2',t:'status',h:48,tx:'Učíte se raději nový engine na malých game jamech, nebo rovnou na větším projektu?',tags:['#indiegamedev'],lm:5,gr:8},
        {id:6,by:'Marek4',t:'music',h:50,song:'Level Up Loop – 8bit Orchestra',lm:1,gr:1},
        {id:7,by:'Václav3',t:'post',h:120,imgs:4,cap:'Pár fotek z víkendové výstavy herního designu.',tags:['#videogames'],lm:8,gr:4},
        {id:8,by:'Petr2',t:'status',h:144,tx:'Konečně mám pocit, že hlavní menu působí čistě a přehledně.',lm:5,gr:5},
        {id:9,by:'Klára5',t:'post',h:6,imgs:3,cap:'Ukázka 16×16 tilesetu pro podzemní jeskyně, tentokrát v chladnější paletě.',tags:['#pixelart','#gamedev'],com:'Pixel art & Ilustrace',lm:14,gr:12},
        {id:10,by:'Tomáš6',t:'music',h:12,song:'Neon Alley – Midnight Synth',tx:'Nový synth motiv pro noční menu a úvodní obrazovku.',tags:['#synthwave','#sounddesign'],com:'Herní audio',lm:11,gr:9},
        {id:11,by:'Lucie7',t:'post',h:18,imgs:2,cap:'Pár záběrů z fotomódu včerejšího hraní – zlatá hodinka v horách.',tags:['#retro','#virtualphotography'],com:'Retro & Herní foto',lm:16,gr:10}],
    com:{
        1:[{by:'Honza1',tx:'Ta mlha v pozadí tomu dodává super hloubku!',l:3,h:1},{by:'Petr2',tx:'Díky! Zkoušel jsem tři vrstvy paralaxu, tahle sedla nejlíp.',l:2,h:1,pin:1},{by:'Marek4',tx:'Naživo v buildu to vypadá ještě líp.',l:7,h:2},{by:'Václav3',tx:'Moc povedená barevná atmosféra.',l:5,h:.5}],
        2:[{by:'Petr2',tx:'Super práce, 60 FPS je znát hned při prvním skoku.',l:4,h:4},{by:'Honza1',tx:'Konečně můžeme přidat víc částicových efektů.',l:2,h:3}],
        3:[{by:'Marek4',tx:'Tohle se při kódování poslouchá skvěle.',l:2,h:20}],
        4:[{by:'Petr2',tx:'Druhá varianta palety má nejlepší kontrast proti pozadí.',l:4,h:20}],
        5:[{by:'Marek4',tx:'Za mě jednoznačně víkendový game jam, člověk se nebojí experimentovat.',l:6,h:40}],
        9:[{by:'Tomáš6',tx:'Ty přechody mezi kameny jsou krásně čisté, v čem kreslíš?',l:5,h:4}],
        10:[{by:'Václav3',tx:'Skvělý analogový bas, hned bych to dal do traileru.',l:4,h:8}],
        11:[{by:'Klára5',tx:'Parádní kompozice na druhém snímku!',l:6,h:12}]},
    notif:['Petr2 a Marek4 dali like na tvůj příspěvek.','Václav3 ti poslal žádost o přátelství.'],
    chats:[['Petr2','Posílám nový návrh hlavního menu.','12:40'],['Marek4','Zítra večer dáme další playtest?','11:05'],['Václav3','Díky za tip na ten chiptune soundtrack.','včera'],['Kamarádi','Marek4: Kdo jde v pátek na pivo?','včera']]};
