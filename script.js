
const CLUBS=[
{name:"Flamengo",crest:"🔴⚫",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:92,base:66,state:"RJ",division:"A"},
{name:"Palmeiras",crest:"🟢",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:91,base:67,state:"SP",division:"A"},
{name:"Botafogo",crest:"⭐",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:84,base:64,state:"RJ",division:"A"},
{name:"Atlético-MG",crest:"⚫⚪",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:84,base:64,state:"MG",division:"A"},
{name:"Fluminense",crest:"🍷",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:82,base:63,state:"RJ",division:"A"},
{name:"Vasco da Gama",crest:"⚫⚪",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:81,base:62,state:"RJ",division:"A"},
{name:"São Paulo",crest:"🔺",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:85,base:65,state:"SP",division:"A"},
{name:"Corinthians",crest:"⚫⚪",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:85,base:64,state:"SP",division:"A"},
{name:"Grêmio",crest:"🔵",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:82,base:63,state:"RS",division:"A"},
{name:"Internacional",crest:"🔴",league:"Brasileirão Série A",country:"Brasil",level:5,prestige:82,base:63,state:"RS",division:"A"},
{name:"Santos",crest:"⚪⚫",league:"Brasileirão Série A",country:"Brasil",level:4,prestige:84,base:61,state:"SP",division:"A"},
{name:"Athletico-PR",crest:"🌪️",league:"Brasileirão Série A",country:"Brasil",level:4,prestige:78,base:61,state:"PR",division:"A"},
{name:"Cruzeiro",crest:"🔵",league:"Brasileirão Série A",country:"Brasil",level:4,prestige:80,base:61,state:"MG",division:"A"},
{name:"Benfica",crest:"🦅",league:"Liga Portugal",country:"Portugal",level:5,prestige:90,base:68},
{name:"Porto",crest:"🐉",league:"Liga Portugal",country:"Portugal",level:5,prestige:89,base:68},
{name:"Sporting",crest:"🦁",league:"Liga Portugal",country:"Portugal",level:5,prestige:88,base:67},
{name:"Real Madrid",crest:"👑",league:"La Liga",country:"Espanha",level:5,prestige:100,base:75},
{name:"Barcelona",crest:"🔵🔴",league:"La Liga",country:"Espanha",level:5,prestige:98,base:74},
{name:"Atlético de Madrid",crest:"🔴⚪",league:"La Liga",country:"Espanha",level:5,prestige:94,base:72},
{name:"Manchester City",crest:"🩵",league:"Premier League",country:"Inglaterra",level:5,prestige:99,base:76},
{name:"Liverpool",crest:"🔴",league:"Premier League",country:"Inglaterra",level:5,prestige:97,base:75},
{name:"Arsenal",crest:"🔴",league:"Premier League",country:"Inglaterra",level:5,prestige:96,base:74},
{name:"Manchester United",crest:"🔴",league:"Premier League",country:"Inglaterra",level:5,prestige:96,base:73},
{name:"Bayern de Munique",crest:"🔴",league:"Bundesliga",country:"Alemanha",level:5,prestige:99,base:75},
{name:"Borussia Dortmund",crest:"🟡",league:"Bundesliga",country:"Alemanha",level:5,prestige:91,base:71},
{name:"PSG",crest:"🔵",league:"Ligue 1",country:"França",level:5,prestige:97,base:74},
{name:"Inter de Milão",crest:"⚫🔵",league:"Serie A",country:"Itália",level:5,prestige:95,base:73},
{name:"Milan",crest:"🔴⚫",league:"Serie A",country:"Itália",level:5,prestige:93,base:71},
{name:"Juventus",crest:"⚫",league:"Serie A",country:"Itália",level:5,prestige:94,base:72},
{name:"Villarreal",crest:"🟡",league:"La Liga",country:"Espanha",level:4,prestige:82,base:67},
{name:"Krasnodar",crest:"🟢",league:"Liga Russa",country:"Rússia",level:3,prestige:73,base:62}
];

// Clubes adicionais para ampliar o universo inicial de divisões nacionais.
CLUBS.push(
{name:"Coritiba",crest:"🟢",league:"Brasileirão Série A",country:"Brasil",level:4,prestige:78,base:61,state:"PR",division:"A"},
{name:"Goiás",crest:"🟢",league:"Brasileirão Série B",country:"Brasil",level:4,prestige:76,base:60,state:"GO",division:"B"},
{name:"Ceará",crest:"⚫",league:"Brasileirão Série B",country:"Brasil",level:4,prestige:77,base:61,state:"CE",division:"B"},
{name:"Sport",crest:"🔴⚫",league:"Brasileirão Série B",country:"Brasil",level:4,prestige:78,base:61,state:"PE",division:"B"},
{name:"América-MG",crest:"🟢",league:"Brasileirão Série B",country:"Brasil",level:4,prestige:74,base:59,state:"MG",division:"B"},
{name:"Vila Nova",crest:"🔴",league:"Brasileirão Série B",country:"Brasil",level:3,prestige:69,base:57,state:"GO",division:"B"},
{name:"Novorizontino",crest:"🟡",league:"Brasileirão Série B",country:"Brasil",level:3,prestige:66,base:57,state:"SP",division:"B"},
{name:"Remo",crest:"🔵",league:"Brasileirão Série A",country:"Brasil",level:3,prestige:72,base:57,state:"PA",division:"A"},
{name:"Náutico",crest:"🔴⚪",league:"Brasileirão Série B",country:"Brasil",level:3,prestige:72,base:57,state:"PE",division:"B"},
{name:"Ponte Preta",crest:"⚫⚪",league:"Brasileirão Série B",country:"Brasil",level:3,prestige:71,base:57,state:"SP",division:"B"},
{name:"Figueirense",crest:"⚫⚪",league:"Brasileirão Série C",country:"Brasil",level:3,prestige:70,base:56,state:"SC",division:"C"},
{name:"CSA",crest:"🔵",league:"Brasileirão Série D",country:"Brasil",level:3,prestige:68,base:55},
{name:"Ypiranga-RS",crest:"🟢",league:"Brasileirão Série C",country:"Brasil",level:2,prestige:61,base:53,state:"RS",division:"C"},
{name:"Bangu",crest:"🔴⚪",league:"Brasileirão Série D",country:"Brasil",level:2,prestige:61,base:52},
{name:"Portuguesa-RJ",crest:"🔴🟢",league:"Brasileirão Série D",country:"Brasil",level:2,prestige:60,base:52},
{name:"Madureira",crest:"🟡🔵",league:"Brasileirão Série D",country:"Brasil",level:2,prestige:58,base:51},
{name:"Brasiliense",crest:"🟡",league:"Brasileirão Série D",country:"Brasil",level:2,prestige:62,base:53},
{name:"Leicester City",crest:"🦊",league:"Championship",country:"Inglaterra",level:4,prestige:80,base:66},
{name:"Leeds United",crest:"⚪",league:"Championship",country:"Inglaterra",level:4,prestige:82,base:67},
{name:"Southampton",crest:"🔴⚪",league:"Championship",country:"Inglaterra",level:4,prestige:79,base:65},
{name:"Hamburgo",crest:"🔵",league:"2. Bundesliga",country:"Alemanha",level:4,prestige:80,base:65},
{name:"Schalke 04",crest:"🔵",league:"2. Bundesliga",country:"Alemanha",level:4,prestige:78,base:64},
{name:"Parma",crest:"🟡🔵",league:"Serie B",country:"Itália",level:4,prestige:78,base:65},
{name:"Sampdoria",crest:"🔵",league:"Serie B",country:"Itália",level:3,prestige:76,base:63},
{name:"Bordeaux",crest:"🔵",league:"Ligue 2",country:"França",level:3,prestige:74,base:62},
{name:"Zaragoza",crest:"🔵⚪",league:"LaLiga 2",country:"Espanha",level:3,prestige:74,base:62},
{name:"Marítimo",crest:"🔴🟢",league:"Liga Portugal 2",country:"Portugal",level:3,prestige:70,base:59},
{name:"Tondela",crest:"🟢🟡",league:"Liga Portugal 2",country:"Portugal",level:3,prestige:65,base:57},
{name:"Académico de Viseu",crest:"⚫⚪",league:"Liga Portugal 2",country:"Portugal",level:3,prestige:62,base:56},
{name:"De Graafschap",crest:"🔵⚪",league:"Eerste Divisie",country:"Países Baixos",level:3,prestige:64,base:57},
{name:"ADO Den Haag",crest:"🟡🟢",league:"Eerste Divisie",country:"Países Baixos",level:3,prestige:68,base:59},
{name:"FC Eindhoven",crest:"🔵",league:"Eerste Divisie",country:"Países Baixos",level:2,prestige:54,base:52},
{name:"Gimnasia y Esgrima",crest:"⚪🔵",league:"Primera Nacional",country:"Argentina",level:3,prestige:67,base:57},
{name:"San Martín de Tucumán",crest:"🔴⚪",league:"Primera Nacional",country:"Argentina",level:3,prestige:65,base:56}
);


const INTERNATIONAL_EXPANSION=[
 ['Al-Hilal','🔵','Roshn Saudi League','Arábia Saudita',5,94,73],
 ['Al-Nassr','🟡','Roshn Saudi League','Arábia Saudita',5,92,72],
 ['Al-Ittihad','⚫🟡','Roshn Saudi League','Arábia Saudita',5,88,69],
 ['Al-Ahli','🟢','Roshn Saudi League','Arábia Saudita',5,87,68],
 ['Colo-Colo','⚪⚫','Liga de Primera','Chile',4,82,63],
 ['Universidad de Chile','🔵','Liga de Primera','Chile',4,80,62],
 ['Universidad Católica','⚪🔵','Liga de Primera','Chile',4,78,61],
 ['Alianza Lima','🔵⚪','Liga1','Peru',4,78,60],
 ['Universitario','🟡🔴','Liga1','Peru',4,79,61],
 ['Atlético Nacional','🟢⚪','Liga BetPlay DIMAYOR','Colômbia',4,82,63],
 ['Millonarios','🔵⚪','Liga BetPlay DIMAYOR','Colômbia',4,80,62],
 ['Inter Miami','🩷','Major League Soccer','Estados Unidos',5,88,68],
 ['LAFC','⚫🟡','Major League Soccer','Estados Unidos',4,84,65],
 ['Seattle Sounders','🟢🔵','Major League Soccer','Estados Unidos',4,82,64],
 ['Bolívar','🔵','División Profesional','Bolívia',4,78,60],
 ['The Strongest','🟡⚫','División Profesional','Bolívia',4,76,59],
 ['Olimpia','⚪⚫','Copa de Primera','Paraguai',4,82,63],
 ['Cerro Porteño','🔴🔵','Copa de Primera','Paraguai',4,81,62],
 ['LDU Quito','⚪🔴','LigaPro Serie A','Equador',4,83,64],
 ['Barcelona SC','🟡⚫','LigaPro Serie A','Equador',4,82,63],
 ['Caracas FC','🔴','Liga FUTVE','Venezuela',3,73,57],
 ['Deportivo Táchira','🟡⚫','Liga FUTVE','Venezuela',4,76,59],
 ['Peñarol','🟡⚫','Liga AUF Uruguaya','Uruguai',4,85,65],
 ['Nacional','🔵⚪🔴','Liga AUF Uruguaya','Uruguai',4,84,64]
];
INTERNATIONAL_EXPANSION.forEach(([name,crest,league,country,level,prestige,base])=>{
 if(!CLUBS.some(x=>x.name===name))CLUBS.push({name,crest,league,country,level,prestige,base,state:null});
});

// Banco internacional ampliado: níveis distintos para que o mercado mundial
// ofereça caminhos de carreira realistas, sem depender da nacionalidade.
const GLOBAL_CLUB_EXPANSION = [
 ['Boca Juniors','🔵🟡','Liga Profesional','Argentina',5,94,72],
 ['River Plate','⚪🔴','Liga Profesional','Argentina',5,95,73],
 ['Racing Club','🔵⚪','Liga Profesional','Argentina',4,86,67],
 ['Estudiantes','🔴⚪','Liga Profesional','Argentina',4,84,65],
 ['Independiente','🔴','Liga Profesional','Argentina',4,82,64],
 ['Lanús','🍷','Liga Profesional','Argentina',3,76,60],
 ['Rosario Central','🟡🔵','Liga Profesional','Argentina',3,76,60],
 ['Newells Old Boys','🔴⚫','Liga Profesional','Argentina',3,74,59],
 ['Defensor Sporting','🟣','Liga AUF Uruguaya','Uruguai',3,72,57],
 ['Liverpool Montevideo','🔵⚫','Liga AUF Uruguaya','Uruguai',3,73,58],
 ['Coquimbo Unido','🟡⚫','Liga de Primera','Chile',3,72,58],
 ['Palestino','🔴🟢','Liga de Primera','Chile',3,73,58],
 ['Everton de Viña','🔵🟡','Liga de Primera','Chile',3,70,57],
 ['Junior','🔴⚪','Liga BetPlay','Colômbia',4,78,61],
 ['América de Cali','🔴','Liga BetPlay','Colômbia',4,78,61],
 ['Independiente Medellín','🔴🔵','Liga BetPlay','Colômbia',3,75,59],
 ['Santa Fe','🔴⚪','Liga BetPlay','Colômbia',3,74,58],
 ['Sporting Cristal','🔵','Liga1','Peru',4,77,60],
 ['Melgar','🔴⚫','Liga1','Peru',3,72,57],
 ['Cienciano','🔴','Liga1','Peru',3,70,56],
 ['Guaraní','🟡⚫','Copa de Primera','Paraguai',3,74,59],
 ['Libertad','⚫⚪','Copa de Primera','Paraguai',4,79,61],
 ['Always Ready','🔴⚪','División Profesional','Bolívia',3,73,58],
 ['Blooming','🔵⚪','División Profesional','Bolívia',3,68,55],
 ['Emelec','🔵⚡','LigaPro Serie A','Equador',4,78,61],
 ['Universidad Católica Quito','🔵','LigaPro Serie A','Equador',3,73,58],
 ['Carabobo','🟡⚫','Liga FUTVE','Venezuela',3,69,55],
 ['Academia Puerto Cabello','🔵🟡','Liga FUTVE','Venezuela',3,67,54],
 ['Ajax','🔴⚪','Eredivisie','Países Baixos',5,91,70],
 ['PSV','🔴⚪','Eredivisie','Países Baixos',5,91,71],
 ['Feyenoord','🔴⚪','Eredivisie','Países Baixos',5,89,69],
 ['AZ Alkmaar','🔴⚪','Eredivisie','Países Baixos',4,82,65],
 ['Club Brugge','⚫🔵','Pro League','Bélgica',5,86,67],
 ['Anderlecht','🟣','Pro League','Bélgica',4,83,65],
 ['Genk','🔵','Pro League','Bélgica',4,80,64],
 ['Celtic','🟢⚪','Scottish Premiership','Escócia',5,88,68],
 ['Rangers','🔵','Scottish Premiership','Escócia',5,86,67],
 ['Galatasaray','🟡🔴','Süper Lig','Turquia',5,90,70],
 ['Fenerbahçe','🟡🔵','Süper Lig','Turquia',5,89,69],
 ['Beşiktaş','⚫⚪','Süper Lig','Turquia',4,84,66],
 ['Monterrey','🔵⚪','Liga MX','México',5,88,69],
 ['América do México','🟡🔵','Liga MX','México',5,90,70],
 ['Tigres UANL','🟡🔵','Liga MX','México',5,87,68],
 ['Chivas Guadalajara','🔴⚪','Liga MX','México',4,84,66],
 ['Urawa Red Diamonds','🔴','J1 League','Japão',4,81,64],
 ['Kashima Antlers','🔴','J1 League','Japão',4,80,63],
 ['Yokohama F. Marinos','🔵','J1 League','Japão',4,79,62],
 ['Vissel Kobe','⚫⚪','J1 League','Japão',4,82,64],
 ['Ulsan HD','🔵','K League 1','Coreia do Sul',4,79,62],
 ['Jeonbuk Hyundai','🟢','K League 1','Coreia do Sul',4,78,61],
 ['Al-Sadd','⚫⚪','Qatar Stars League','Catar',4,82,64],
 ['Al-Duhail','🔴','Qatar Stars League','Catar',4,80,63],
 ['Melbourne City','🔵','A-League','Austrália',3,74,59],
 ['Sydney FC','🔵','A-League','Austrália',3,73,58],
 ['Cruz Azul','🔵','Liga MX','México',4,85,66],
 ['Toronto FC','🔴','MLS','Canadá',3,74,59],
 ['Vancouver Whitecaps','🔵','MLS','Canadá',3,75,60],
 ['New York Red Bulls','🔴','MLS','Estados Unidos',4,79,63],
 ['Atlanta United','⚫🔴','MLS','Estados Unidos',4,78,62],
 ['Orlando City','🟣','MLS','Estados Unidos',3,75,60],
 ['Famalicão','🔵','Liga Portugal','Portugal',3,74,59],
 ['Braga','🔴⚪','Liga Portugal','Portugal',4,84,66],
 ['Vitória SC','⚫⚪','Liga Portugal','Portugal',3,77,61],
 ['Getafe','🔵','La Liga','Espanha',4,81,65],
 ['Real Sociedad','🔵⚪','La Liga','Espanha',4,87,68],
 ['Real Betis','🟢⚪','La Liga','Espanha',4,85,67],
 ['Girona','🔴⚪','La Liga','Espanha',4,83,66],
 ['Everton','🔵','Premier League','Inglaterra',4,84,67],
 ['Aston Villa','🍷','Premier League','Inglaterra',5,89,70],
 ['Newcastle United','⚫⚪','Premier League','Inglaterra',5,90,70],
 ['West Ham','🍷','Premier League','Inglaterra',4,83,66],
 ['Brighton','🔵⚪','Premier League','Inglaterra',4,84,67],
 ['Eintracht Frankfurt','🔴⚫','Bundesliga','Alemanha',4,85,67],
 ['RB Leipzig','🔴⚪','Bundesliga','Alemanha',5,89,70],
 ['Stuttgart','⚪🔴','Bundesliga','Alemanha',4,85,67],
 ['Leverkusen','🔴⚫','Bundesliga','Alemanha',5,92,71],
 ['Lille','🔴','Ligue 1','França',4,85,67],
 ['Marseille','🔵⚪','Ligue 1','França',5,89,69],
 ['Monaco','🔴⚪','Ligue 1','França',4,87,68],
 ['Lyon','🔵🔴','Ligue 1','França',4,85,67],
 ['Atalanta','🔵⚫','Serie A','Itália',5,88,69],
 ['Roma','🟡🔴','Serie A','Itália',5,90,70],
 ['Napoli','🔵','Serie A','Itália',5,92,71],
 ['Lazio','🩵','Serie A','Itália',4,86,68]
];
GLOBAL_CLUB_EXPANSION.forEach(([name,crest,league,country,level,prestige,base])=>{
 if(!CLUBS.some(c=>c.name===name)) CLUBS.push({name,crest,league,country,level,prestige,base,state:null});
});


// Cadastro brasileiro completo — participantes das Séries A, B, C e D de 2026 (156 clubes).
// A divisão é metadado de referência; os atributos esportivos do jogo são balanceados à parte.
const BRAZIL_2026_CLUBS = [{"name":"Athletico-PR","state":"PR","division":"A","level":4,"prestige":80,"base":62},{"name":"Atlético-MG","state":"MG","division":"A","level":5,"prestige":85,"base":65},{"name":"Bahia","state":"BA","division":"A","level":4,"prestige":80,"base":62},{"name":"Botafogo","state":"RJ","division":"A","level":5,"prestige":85,"base":66},{"name":"Chapecoense","state":"SC","division":"A","level":5,"prestige":68,"base":62},{"name":"Corinthians","state":"SP","division":"A","level":5,"prestige":86,"base":65},{"name":"Coritiba","state":"PR","division":"A","level":4,"prestige":74,"base":57},{"name":"Cruzeiro","state":"MG","division":"A","level":5,"prestige":82,"base":63},{"name":"Flamengo","state":"RJ","division":"A","level":5,"prestige":94,"base":70},{"name":"Fluminense","state":"RJ","division":"A","level":5,"prestige":84,"base":64},{"name":"Grêmio","state":"RS","division":"A","level":5,"prestige":83,"base":64},{"name":"Internacional","state":"RS","division":"A","level":5,"prestige":83,"base":64},{"name":"Mirassol","state":"SP","division":"A","level":5,"prestige":68,"base":62},{"name":"Palmeiras","state":"SP","division":"A","level":5,"prestige":94,"base":71},{"name":"Red Bull Bragantino","state":"SP","division":"A","level":5,"prestige":68,"base":62},{"name":"Remo","state":"PA","division":"A","level":5,"prestige":68,"base":62},{"name":"Santos","state":"SP","division":"A","level":4,"prestige":82,"base":61},{"name":"São Paulo","state":"SP","division":"A","level":5,"prestige":87,"base":66},{"name":"Vasco da Gama","state":"RJ","division":"A","level":5,"prestige":68,"base":62},{"name":"Vitória","state":"BA","division":"A","level":5,"prestige":68,"base":62},{"name":"América-MG","state":"MG","division":"B","level":4,"prestige":55,"base":54},{"name":"Athletic Club","state":"MG","division":"B","level":4,"prestige":55,"base":54},{"name":"Atlético-GO","state":"GO","division":"B","level":4,"prestige":55,"base":54},{"name":"Avaí","state":"SC","division":"B","level":4,"prestige":55,"base":54},{"name":"Botafogo-SP","state":"SP","division":"B","level":4,"prestige":55,"base":54},{"name":"Ceará","state":"CE","division":"B","level":4,"prestige":74,"base":57},{"name":"CRB","state":"AL","division":"B","level":4,"prestige":55,"base":54},{"name":"Criciúma","state":"SC","division":"B","level":4,"prestige":72,"base":56},{"name":"Cuiabá","state":"MT","division":"B","level":4,"prestige":55,"base":54},{"name":"Fortaleza","state":"CE","division":"B","level":4,"prestige":78,"base":59},{"name":"Goiás","state":"GO","division":"B","level":4,"prestige":73,"base":56},{"name":"Juventude","state":"RS","division":"B","level":4,"prestige":55,"base":54},{"name":"Londrina","state":"PR","division":"B","level":4,"prestige":55,"base":54},{"name":"Náutico","state":"PE","division":"B","level":3,"prestige":64,"base":51},{"name":"Novorizontino","state":"SP","division":"B","level":4,"prestige":55,"base":54},{"name":"Operário-PR","state":"PR","division":"B","level":4,"prestige":55,"base":54},{"name":"Ponte Preta","state":"SP","division":"B","level":3,"prestige":62,"base":51},{"name":"São Bernardo","state":"SP","division":"B","level":4,"prestige":55,"base":54},{"name":"Sport","state":"PE","division":"B","level":4,"prestige":74,"base":57},{"name":"Vila Nova","state":"GO","division":"B","level":4,"prestige":55,"base":54},{"name":"Amazonas","state":"AM","division":"C","level":3,"prestige":43,"base":46},{"name":"Anápolis","state":"GO","division":"C","level":3,"prestige":43,"base":46},{"name":"Barra-SC","state":"SC","division":"C","level":3,"prestige":43,"base":46},{"name":"Botafogo-PB","state":"PB","division":"C","level":3,"prestige":43,"base":46},{"name":"Brusque","state":"SC","division":"C","level":3,"prestige":43,"base":46},{"name":"Caxias","state":"RS","division":"C","level":3,"prestige":43,"base":46},{"name":"Confiança","state":"SE","division":"C","level":3,"prestige":43,"base":46},{"name":"Ferroviária","state":"SP","division":"C","level":3,"prestige":43,"base":46},{"name":"Figueirense","state":"SC","division":"C","level":3,"prestige":43,"base":46},{"name":"Floresta","state":"CE","division":"C","level":3,"prestige":43,"base":46},{"name":"Guarani","state":"SP","division":"C","level":3,"prestige":64,"base":52},{"name":"Inter de Limeira","state":"SP","division":"C","level":3,"prestige":43,"base":46},{"name":"Itabaiana","state":"SE","division":"C","level":3,"prestige":43,"base":46},{"name":"Ituano","state":"SP","division":"C","level":3,"prestige":43,"base":46},{"name":"Maranhão","state":"MA","division":"C","level":3,"prestige":43,"base":46},{"name":"Maringá","state":"PR","division":"C","level":3,"prestige":43,"base":46},{"name":"Paysandu","state":"PA","division":"C","level":3,"prestige":65,"base":52},{"name":"Santa Cruz","state":"PE","division":"C","level":3,"prestige":65,"base":51},{"name":"Volta Redonda","state":"RJ","division":"C","level":1,"prestige":30,"base":41},{"name":"Ypiranga-RS","state":"RS","division":"C","level":3,"prestige":43,"base":46},{"name":"Nacional-AM","state":"AM","division":"D","level":2,"prestige":32,"base":39},{"name":"Manaus","state":"AM","division":"D","level":2,"prestige":32,"base":39},{"name":"Manauara","state":"AM","division":"D","level":2,"prestige":32,"base":39},{"name":"GAS","state":"RR","division":"D","level":2,"prestige":32,"base":39},{"name":"Monte Roraima","state":"RR","division":"D","level":2,"prestige":32,"base":39},{"name":"São Raimundo-RR","state":"RR","division":"D","level":2,"prestige":32,"base":39},{"name":"Independência","state":"AC","division":"D","level":2,"prestige":32,"base":39},{"name":"Galvez","state":"AC","division":"D","level":2,"prestige":32,"base":39},{"name":"Humaitá","state":"AC","division":"D","level":2,"prestige":32,"base":39},{"name":"Porto Velho","state":"RO","division":"D","level":2,"prestige":32,"base":39},{"name":"Guaporé","state":"RO","division":"D","level":2,"prestige":32,"base":39},{"name":"Araguaína","state":"TO","division":"D","level":2,"prestige":32,"base":39},{"name":"Gama","state":"DF","division":"D","level":2,"prestige":32,"base":39},{"name":"Brasiliense","state":"DF","division":"D","level":2,"prestige":32,"base":39},{"name":"Luverdense","state":"MT","division":"D","level":2,"prestige":32,"base":39},{"name":"Primavera-MT","state":"MT","division":"D","level":2,"prestige":32,"base":39},{"name":"Inhumas","state":"GO","division":"D","level":2,"prestige":32,"base":39},{"name":"Aparecidense","state":"GO","division":"D","level":2,"prestige":32,"base":39},{"name":"Capital-DF","state":"DF","division":"D","level":2,"prestige":32,"base":39},{"name":"Ceilândia","state":"DF","division":"D","level":2,"prestige":32,"base":39},{"name":"Mixto","state":"MT","division":"D","level":2,"prestige":32,"base":39},{"name":"Operário-MT","state":"MT","division":"D","level":2,"prestige":32,"base":39},{"name":"União-MT","state":"MT","division":"D","level":2,"prestige":32,"base":39},{"name":"Goiatuba","state":"GO","division":"D","level":2,"prestige":32,"base":39},{"name":"Trem","state":"AP","division":"D","level":2,"prestige":32,"base":39},{"name":"Oratório","state":"AP","division":"D","level":2,"prestige":32,"base":39},{"name":"Tuna Luso","state":"PA","division":"D","level":2,"prestige":32,"base":39},{"name":"Águia de Marabá","state":"PA","division":"D","level":2,"prestige":32,"base":39},{"name":"Tocantinópolis","state":"TO","division":"D","level":2,"prestige":32,"base":39},{"name":"Imperatriz","state":"MA","division":"D","level":2,"prestige":32,"base":39},{"name":"Sampaio Corrêa-MA","state":"MA","division":"D","level":2,"prestige":32,"base":39},{"name":"Moto Club","state":"MA","division":"D","level":2,"prestige":32,"base":39},{"name":"IAPE","state":"MA","division":"D","level":2,"prestige":32,"base":39},{"name":"Maracanã","state":"CE","division":"D","level":2,"prestige":32,"base":39},{"name":"Iguatu","state":"CE","division":"D","level":2,"prestige":32,"base":39},{"name":"Parnahyba","state":"PI","division":"D","level":2,"prestige":32,"base":39},{"name":"Ferroviário","state":"CE","division":"D","level":2,"prestige":32,"base":39},{"name":"Tirol","state":"CE","division":"D","level":2,"prestige":32,"base":39},{"name":"Atlético-CE","state":"CE","division":"D","level":2,"prestige":32,"base":39},{"name":"Altos","state":"PI","division":"D","level":2,"prestige":32,"base":39},{"name":"Piauí","state":"PI","division":"D","level":2,"prestige":32,"base":39},{"name":"Fluminense-PI","state":"PI","division":"D","level":2,"prestige":32,"base":39},{"name":"ABC","state":"RN","division":"D","level":2,"prestige":32,"base":39},{"name":"América-RN","state":"RN","division":"D","level":2,"prestige":32,"base":39},{"name":"Laguna","state":"RN","division":"D","level":2,"prestige":32,"base":39},{"name":"Sousa","state":"PB","division":"D","level":2,"prestige":32,"base":39},{"name":"Maguary","state":"PE","division":"D","level":2,"prestige":32,"base":39},{"name":"Central","state":"PE","division":"D","level":2,"prestige":32,"base":39},{"name":"Retrô","state":"PE","division":"D","level":2,"prestige":32,"base":39},{"name":"Decisão","state":"PE","division":"D","level":2,"prestige":32,"base":39},{"name":"Serra Branca","state":"PB","division":"D","level":2,"prestige":32,"base":39},{"name":"Treze","state":"PB","division":"D","level":2,"prestige":32,"base":39},{"name":"Lagarto","state":"SE","division":"D","level":2,"prestige":32,"base":39},{"name":"Sergipe","state":"SE","division":"D","level":2,"prestige":32,"base":39},{"name":"ASA","state":"AL","division":"D","level":2,"prestige":32,"base":39},{"name":"CSA","state":"AL","division":"D","level":2,"prestige":32,"base":39},{"name":"CSE","state":"AL","division":"D","level":2,"prestige":32,"base":39},{"name":"Jacuipense","state":"BA","division":"D","level":2,"prestige":32,"base":39},{"name":"Atlético de Alagoinhas","state":"BA","division":"D","level":2,"prestige":32,"base":39},{"name":"Juazeirense","state":"BA","division":"D","level":2,"prestige":32,"base":39},{"name":"Uberlândia","state":"MG","division":"D","level":2,"prestige":32,"base":39},{"name":"Betim","state":"MG","division":"D","level":2,"prestige":32,"base":39},{"name":"CRAC","state":"GO","division":"D","level":2,"prestige":32,"base":39},{"name":"ABECAT","state":"GO","division":"D","level":2,"prestige":32,"base":39},{"name":"Operário-MS","state":"MS","division":"D","level":2,"prestige":32,"base":39},{"name":"Ivinhema","state":"MS","division":"D","level":2,"prestige":32,"base":39},{"name":"Porto-BA","state":"BA","division":"D","level":2,"prestige":32,"base":39},{"name":"Rio Branco-ES","state":"ES","division":"D","level":2,"prestige":32,"base":39},{"name":"Vitória-ES","state":"ES","division":"D","level":2,"prestige":32,"base":39},{"name":"Real Noroeste","state":"ES","division":"D","level":2,"prestige":32,"base":39},{"name":"Tombense","state":"MG","division":"D","level":2,"prestige":32,"base":39},{"name":"Democrata GV","state":"MG","division":"D","level":2,"prestige":32,"base":39},{"name":"Madureira","state":"RJ","division":"D","level":1,"prestige":28,"base":39},{"name":"Portuguesa-RJ","state":"RJ","division":"D","level":2,"prestige":32,"base":39},{"name":"America-RJ","state":"RJ","division":"D","level":2,"prestige":32,"base":39},{"name":"Portuguesa-SP","state":"SP","division":"D","level":2,"prestige":32,"base":39},{"name":"Água Santa","state":"SP","division":"D","level":2,"prestige":32,"base":39},{"name":"Pouso Alegre","state":"MG","division":"D","level":2,"prestige":32,"base":39},{"name":"Nova Iguaçu","state":"RJ","division":"D","level":1,"prestige":29,"base":40},{"name":"Sampaio Corrêa-RJ","state":"RJ","division":"D","level":2,"prestige":32,"base":39},{"name":"Maricá","state":"RJ","division":"D","level":2,"prestige":32,"base":39},{"name":"XV de Piracicaba","state":"SP","division":"D","level":2,"prestige":32,"base":39},{"name":"Noroeste","state":"SP","division":"D","level":2,"prestige":32,"base":39},{"name":"Velo Clube","state":"SP","division":"D","level":2,"prestige":32,"base":39},{"name":"Cianorte","state":"PR","division":"D","level":2,"prestige":32,"base":39},{"name":"FC Cascavel","state":"PR","division":"D","level":2,"prestige":32,"base":39},{"name":"Santa Catarina","state":"SC","division":"D","level":2,"prestige":32,"base":39},{"name":"Joinville","state":"SC","division":"D","level":2,"prestige":32,"base":39},{"name":"Guarany de Bagé","state":"RS","division":"D","level":2,"prestige":32,"base":39},{"name":"São Luiz","state":"RS","division":"D","level":2,"prestige":32,"base":39},{"name":"Blumenau","state":"SC","division":"D","level":2,"prestige":32,"base":39},{"name":"Marcílio Dias","state":"SC","division":"D","level":2,"prestige":32,"base":39},{"name":"São Joseense","state":"PR","division":"D","level":2,"prestige":32,"base":39},{"name":"Azuriz","state":"PR","division":"D","level":2,"prestige":32,"base":39},{"name":"São José-RS","state":"RS","division":"D","level":2,"prestige":32,"base":39},{"name":"Brasil de Pelotas","state":"RS","division":"D","level":2,"prestige":32,"base":39},{"name":"Inter de Lages","state":"SC","division":"Estadual","level":1,"prestige":25,"base":36},{"name":"Olaria","state":"RJ","division":"Estadual","level":1,"prestige":25,"base":36},{"name":"Madureira","state":"RJ","division":"D","level":1,"prestige":28,"base":39},{"name":"Volta Redonda","state":"RJ","division":"C","level":1,"prestige":30,"base":41},{"name":"Nova Iguaçu","state":"RJ","division":"D","level":1,"prestige":29,"base":40},
{name:"Bahia",crest:"⚽",league:"Brasileirão Série A",country:"Brasil",state:"BA",division:"A",level:5,prestige:78,base:62},
{name:"Chapecoense",crest:"⚽",league:"Brasileirão Série A",country:"Brasil",state:"SC",division:"A",level:5,prestige:78,base:62},
{name:"Mirassol",crest:"⚽",league:"Brasileirão Série A",country:"Brasil",state:"SP",division:"A",level:5,prestige:78,base:62},
{name:"Red Bull Bragantino",crest:"⚽",league:"Brasileirão Série A",country:"Brasil",state:"SP",division:"A",level:5,prestige:78,base:62},
{name:"Vitória",crest:"⚽",league:"Brasileirão Série A",country:"Brasil",state:"BA",division:"A",level:5,prestige:78,base:62},
{name:"Athletic Club",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"MG",division:"B",level:4,prestige:65,base:57},
{name:"Atlético-GO",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"GO",division:"B",level:4,prestige:65,base:57},
{name:"Avaí",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"SC",division:"B",level:4,prestige:65,base:57},
{name:"Botafogo-SP",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"SP",division:"B",level:4,prestige:65,base:57},
{name:"CRB",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"AL",division:"B",level:4,prestige:65,base:57},
{name:"Criciúma",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"SC",division:"B",level:4,prestige:65,base:57},
{name:"Cuiabá",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"MT",division:"B",level:4,prestige:65,base:57},
{name:"Fortaleza",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"CE",division:"B",level:4,prestige:65,base:57},
{name:"Juventude",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"RS",division:"B",level:4,prestige:65,base:57},
{name:"Londrina",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"PR",division:"B",level:4,prestige:65,base:57},
{name:"Operário-PR",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"PR",division:"B",level:4,prestige:65,base:57},
{name:"São Bernardo",crest:"⚽",league:"Brasileirão Série B",country:"Brasil",state:"SP",division:"B",level:4,prestige:65,base:57},
{name:"Amazonas",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"AM",division:"C",level:3,prestige:52,base:51},
{name:"Anápolis",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"GO",division:"C",level:3,prestige:52,base:51},
{name:"Barra",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"SC",division:"C",level:3,prestige:52,base:51},
{name:"Botafogo-PB",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"PB",division:"C",level:3,prestige:52,base:51},
{name:"Brusque",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"SC",division:"C",level:3,prestige:52,base:51},
{name:"Caxias",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"RS",division:"C",level:3,prestige:52,base:51},
{name:"Confiança",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"SE",division:"C",level:3,prestige:52,base:51},
{name:"Ferroviária",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"SP",division:"C",level:3,prestige:52,base:51},
{name:"Floresta",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"CE",division:"C",level:3,prestige:52,base:51},
{name:"Guarani",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"SP",division:"C",level:3,prestige:52,base:51},
{name:"Inter de Limeira",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"SP",division:"C",level:3,prestige:52,base:51},
{name:"Itabaiana",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"SE",division:"C",level:3,prestige:52,base:51},
{name:"Ituano",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"SP",division:"C",level:3,prestige:52,base:51},
{name:"Maranhão",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"MA",division:"C",level:3,prestige:52,base:51},
{name:"Maringá",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"PR",division:"C",level:3,prestige:52,base:51},
{name:"Paysandu",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"PA",division:"C",level:3,prestige:52,base:51},
{name:"Santa Cruz",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"PE",division:"C",level:3,prestige:52,base:51},
{name:"Volta Redonda",crest:"⚽",league:"Brasileirão Série C",country:"Brasil",state:"RJ",division:"C",level:3,prestige:52,base:51}];
const normalizeClubName = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 .toLowerCase().replace(/[^a-z0-9]/g,'');
const CLUB_NAME_ALIASES = {
 'atleticomineiro':'atleticomg','atleticoparanaense':'athleticopr',
 'santosfc':'santos','vascodagamasaf':'vascodagama',
 'operarioferroviario':'operariopr','operariovarzeagrandense':'operariomt',
 'america':'americamg','athletic':'athleticclub','barrafc':'barrasc',
 'guaranicampinas':'guarani','amazonasfc':'amazonas',
 'nacional':'nacionalam','portuguesa':'portuguesasp'
};
function canonicalClubName(n){
 const k=normalizeClubName(n);
 return CLUB_NAME_ALIASES[k]||k;
}
for(const item of BRAZIL_2026_CLUBS){
 const key=canonicalClubName(item.name);
 let existing=CLUBS.find(c=>c.country==='Brasil'&&canonicalClubName(c.name)===key);
 const crest='⚽';
 if(existing){
   existing.state=item.state; existing.division=item.division;
   // Explicitly retain low ratings for the five user-selected small clubs.
   existing.level=item.level; existing.prestige=item.prestige; existing.base=item.base;
   existing.league=item.division==='Estadual'?'Estadual':`Brasileirão Série ${item.division}`;
 }else{
   CLUBS.push({name:item.name,crest,league:item.division==='Estadual'?'Estadual':`Brasileirão Série ${item.division}`,
     country:'Brasil',state:item.state,division:item.division,level:item.level,prestige:item.prestige,base:item.base});
 }
}



const USER_LOW_TIER_CLUBS={
 'Inter de Lages':{state:'SC',division:'Estadual',level:1,prestige:25,base:36,league:'Estadual'},
 'Madureira':{state:'RJ',division:'D',level:1,prestige:28,base:39,league:'Brasileirão Série D'},
 'Olaria':{state:'RJ',division:'Estadual',level:1,prestige:25,base:36,league:'Estadual'},
 'Volta Redonda':{state:'RJ',division:'C',level:1,prestige:30,base:41,league:'Brasileirão Série C'},
 'Nova Iguaçu':{state:'RJ',division:'D',level:1,prestige:29,base:40,league:'Brasileirão Série D'}
};
for(const [name,data] of Object.entries(USER_LOW_TIER_CLUBS)){
 let club=CLUBS.find(c=>c.country==='Brasil'&&canonicalClubName(c.name)===canonicalClubName(name));
 if(club)Object.assign(club,data);
 else CLUBS.push({name,country:'Brasil',crest:'⚽',...data});
}

const STATE_BY_CLUB={'Flamengo':'RJ','Botafogo':'RJ','Fluminense':'RJ','Bangu':'RJ','Portuguesa-RJ':'RJ','Madureira':'RJ','Palmeiras':'SP','São Paulo':'SP','Corinthians':'SP','Santos':'SP','Novorizontino':'SP','Ponte Preta':'SP','Atlético-MG':'MG','Cruzeiro':'MG','América-MG':'MG','Grêmio':'RS','Internacional':'RS','Ypiranga-RS':'RS','Athletico-PR':'PR','Coritiba':'PR','Figueirense':'SC','Goiás':'GO','Vila Nova':'GO','Ceará':'CE','Sport':'PE','Náutico':'PE','Remo':'PA','CSA':'AL','Brasiliense':'DF'};
CLUBS.forEach(c=>{if(c.country==='Brasil')c.state=STATE_BY_CLUB[c.name]||c.state||null;});
const EXTRA_STATE_CLUBS=[
['Atlético-GO','🔴⚫','GO','Brasileirão Série A',4,77,61],['Bahia','🔵🔴','BA','Brasileirão Série A',4,80,63],['Vitória','🔴⚫','BA','Brasileirão Série A',4,75,59],['Fortaleza','🔵🔴','CE','Brasileirão Série A',4,82,64],['Paysandu','🔵⚪','PA','Brasileirão Série B',3,73,58],['Amazonas','🟡⚫','AM','Brasileirão Série B',3,63,55],['Rio Branco-AC','🔴⚪','AC','Campeonato Acreano',2,53,49],['CRB','🔴⚪','AL','Brasileirão Série B',3,67,56],['Trem','🔴⚫','AP','Campeonato Amapaense',2,48,47],['Gama','🟢','DF','Campeonato Brasiliense',2,59,51],['Rio Branco-ES','🔴⚪','ES','Campeonato Capixaba',2,54,49],['Desportiva Ferroviária','🟡🔴','ES','Campeonato Capixaba',2,53,48],['Sampaio Corrêa','🟡🟢','MA','Brasileirão Série C',3,65,54],['Cuiabá','🟢','MT','Brasileirão Série B',3,69,57],['Operário-MS','⚫⚪','MS','Campeonato Sul-Mato-Grossense',2,51,48],['Botafogo-PB','⚫⚪','PB','Brasileirão Série C',3,62,53],['River-PI','🔴⚪','PI','Campeonato Piauiense',2,50,47],['ABC','⚫⚪','RN','Brasileirão Série C',3,63,53],['Porto Velho','🔴⚫','RO','Campeonato Rondoniense',2,48,46],['São Raimundo-RR','🔵⚪','RR','Campeonato Roraimense',2,46,45],['Avaí','🔵⚪','SC','Brasileirão Série B',3,69,57],['Chapecoense','🟢','SC','Brasileirão Série B',3,68,56],['Confiança','🔵⚪','SE','Brasileirão Série C',2,59,51],['Tocantinópolis','🟢','TO','Campeonato Tocantinense',2,48,46]
];
EXTRA_STATE_CLUBS.forEach(([name,crest,state,league,level,prestige,base])=>{if(!CLUBS.some(c=>c.name===name))CLUBS.push({name,crest,state,league,country:'Brasil',level,prestige,base});});


// Localização dos clubes brasileiros cadastrados nesta versão.
const CLUB_STATES={
 'Flamengo':'RJ','Botafogo':'RJ','Fluminense':'RJ','Bangu':'RJ','Portuguesa-RJ':'RJ','Madureira':'RJ',
 'Vasco da Gama':'RJ','Palmeiras':'SP','São Paulo':'SP','Corinthians':'SP','Santos':'SP','Ponte Preta':'SP','Novorizontino':'SP',
 'Atlético-MG':'MG','Cruzeiro':'MG','América-MG':'MG','Grêmio':'RS','Internacional':'RS','Ypiranga-RS':'RS',
 'Athletico-PR':'PR','Coritiba':'PR','Figueirense':'SC','Ceará':'CE','Sport':'PE','Náutico':'PE',
 'Goiás':'GO','Vila Nova':'GO','Remo':'PA','CSA':'AL','Brasiliense':'DF'
};
CLUBS.forEach(c=>{if(c.country==='Brasil')c.state=CLUB_STATES[c.name]||c.state||'SP'});
const STATE_REGIONS={
 RJ:['RJ','ES','MG','SP'],SP:['SP','RJ','MG','PR','MS'],MG:['MG','RJ','ES','SP','GO'],
 ES:['ES','RJ','MG','BA'],RS:['RS','SC','PR'],SC:['SC','RS','PR'],PR:['PR','SC','SP','MS'],
 BA:['BA','SE','AL','PE','MG'],PE:['PE','PB','AL','CE','RN'],CE:['CE','RN','PB','PE','PI'],
 GO:['GO','DF','MG','MT','TO'],DF:['DF','GO','MG','BA'],PA:['PA','AP','TO','MA','AM'],
 AM:['AM','PA','RR','AC','RO'],AC:['AC','AM','RO'],AL:['AL','PE','SE','BA'],AP:['AP','PA','MA'],
 MA:['MA','PA','PI','TO'],MT:['MT','GO','MS','RO','PA'],MS:['MS','MT','GO','SP','PR'],
 PB:['PB','PE','RN','CE'],PI:['PI','CE','MA','BA'],RN:['RN','CE','PB'],RO:['RO','AC','AM','MT'],
 RR:['RR','AM','PA'],SE:['SE','BA','AL'],TO:['TO','GO','PA','MA','PI']
};
const ATTRIBUTES=['Finalização','Passe','Drible','Controle de bola','Velocidade','Força','Resistência','Marcação','Posicionamento','Visão de jogo'];
const COUNTRY_KITS={
 'Brasil':{main:'#168447',secondary:'#f5d32f',accent:'#ffffff',label:'BRASIL'},
 'Argentina':{main:'#79c9ed',secondary:'#ffffff',accent:'#f5d34b',label:'ARGENTINA'},
 'Portugal':{main:'#c51e35',secondary:'#176b45',accent:'#f4d36b',label:'PORTUGAL'},
 'Uruguai':{main:'#76c9e8',secondary:'#ffffff',accent:'#1b4d88',label:'URUGUAI'},
 'França':{main:'#173b79',secondary:'#ffffff',accent:'#d43b52',label:'FRANÇA'},
 'Inglaterra':{main:'#f5f5f5',secondary:'#d8233c',accent:'#244a9b',label:'INGLATERRA'},
 'Espanha':{main:'#c92532',secondary:'#f4c942',accent:'#b11c2c',label:'ESPANHA'},
 'Alemanha':{main:'#f2f2f2',secondary:'#202329',accent:'#d22b36',label:'ALEMANHA'},
 'Itália':{main:'#168c73',secondary:'#f7f7f7',accent:'#d8434e',label:'ITÁLIA'},
 'Estados Unidos':{main:'#1b3974',secondary:'#ffffff',accent:'#d52d45',label:'ESTADOS UNIDOS'}
};
const TEAM_COLORS={
 'Flamengo':'#e33b45','Palmeiras':'#31a66a','Botafogo':'#e9edf4','Atlético-MG':'#f0f0f0','Fluminense':'#b64a57','Vasco da Gama':'#eeeeee',
 'São Paulo':'#e94b55','Corinthians':'#f2f2f2','Grêmio':'#65b7e7','Internacional':'#ef454d','Santos':'#f1f1f1','Athletico-PR':'#d84343','Cruzeiro':'#5b9ee8',
 'Benfica':'#e23d4d','Porto':'#5c9ed8','Sporting':'#66b78b','Real Madrid':'#e8d18a','Barcelona':'#c94c68','Atlético de Madrid':'#e14b57',
 'Manchester City':'#78c9ed','Liverpool':'#e34a4a','Arsenal':'#e64d58','Manchester United':'#e64d58','Bayern de Munique':'#e94a52','Borussia Dortmund':'#f0d34a',
 'PSG':'#5d8fc9','Inter de Milão':'#5d9bd7','Milan':'#e54b52','Juventus':'#e9e9e9','Villarreal':'#e8d04e','Krasnodar':'#55a77b',
 'Coritiba':'#5ebc8b','Goiás':'#63b887','Ceará':'#f0f0f0','Sport':'#e64a55','América-MG':'#5ebc8b','Vila Nova':'#e64a55','Novorizontino':'#e9d04c',
 'Remo':'#5b8fd3','Náutico':'#e64a55','Ponte Preta':'#f0f0f0','Figueirense':'#eeeeee','CSA':'#5b8fd3','Ypiranga-RS':'#64b887',
 'Bangu':'#e64a55','Portuguesa-RJ':'#64b887','Madureira':'#e8d04e','Brasiliense':'#e8d04e','Leicester City':'#7d91d6','Leeds United':'#eeeeee',
 'Southampton':'#e64a55','Hamburgo':'#5b9bd5','Schalke 04':'#5b9bd5','Parma':'#e8d04e'
};
function teamColor(name){return TEAM_COLORS[name]||'#d6e0ed'}
function escapeHTML(v){return String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
function countryKit(country){return COUNTRY_KITS[country]||{main:'#3d668f',secondary:'#ffffff',accent:'#d8bd61',label:String(country||'SELEÇÃO').toUpperCase()}}
function jerseySVG(player){
 const kit=countryKit(player.country),num=Number(player.number)||10;
 const surname=escapeHTML((player.last||player.first||'CRAQUE').toUpperCase().slice(0,14));
 return `<svg viewBox="0 0 180 210" role="img" aria-label="Camisa ${num} de ${surname}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="kitShade" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${kit.main}"/><stop offset="1" stop-color="${kit.main}" stop-opacity=".72"/></linearGradient></defs><path d="M56 22 L30 34 L7 74 L34 91 L47 70 L44 187 Q90 202 136 187 L133 70 L146 91 L173 74 L150 34 L124 22 Q111 39 90 39 Q69 39 56 22Z" fill="url(#kitShade)" stroke="#ffffff" stroke-opacity=".35" stroke-width="2"/><path d="M56 22 Q70 48 90 48 Q110 48 124 22" fill="none" stroke="${kit.secondary}" stroke-width="8"/><path d="M30 34 L7 74 L34 91 L47 70 M150 34 L173 74 L146 91 L133 70" fill="none" stroke="${kit.secondary}" stroke-width="5"/><path d="M48 62 L132 62" stroke="${kit.secondary}" stroke-opacity=".55" stroke-width="3"/><rect x="78" y="67" width="24" height="20" rx="3" fill="${kit.accent}" stroke="#fff" stroke-opacity=".7"/><text x="90" y="81" font-size="9" text-anchor="middle" font-weight="900" fill="${kit.main}">${kit.label.slice(0,3)}</text><text x="90" y="139" font-size="59" text-anchor="middle" font-weight="900" fill="${kit.secondary}" stroke="#000" stroke-opacity=".12" stroke-width="1">${num}</text><text x="90" y="159" font-size="9" text-anchor="middle" font-weight="900" letter-spacing=".6" fill="${kit.secondary}">${surname}</text><path d="M45 183 Q90 196 135 183" fill="none" stroke="${kit.secondary}" stroke-opacity=".6" stroke-width="2"/></svg>`;
}

const POSITION_WEIGHTS={
 ATA:{'Finalização':1.5,'Passe':.7,'Drible':1.1,'Controle de bola':1.2,'Velocidade':1.1,'Força':.8,'Resistência':.8,'Marcação':.2,'Posicionamento':1.2,'Visão de jogo':.7},
 PE:{'Finalização':1.0,'Passe':.9,'Drible':1.4,'Controle de bola':1.2,'Velocidade':1.4,'Força':.6,'Resistência':.9,'Marcação':.3,'Posicionamento':.8,'Visão de jogo':.9},
 PD:{'Finalização':1.0,'Passe':.9,'Drible':1.4,'Controle de bola':1.2,'Velocidade':1.4,'Força':.6,'Resistência':.9,'Marcação':.3,'Posicionamento':.8,'Visão de jogo':.9},
 MEI:{'Finalização':.9,'Passe':1.4,'Drible':1.2,'Controle de bola':1.3,'Velocidade':.7,'Força':.5,'Resistência':.8,'Marcação':.4,'Posicionamento':1.0,'Visão de jogo':1.5},
 MC:{'Finalização':.6,'Passe':1.4,'Drible':.8,'Controle de bola':1.0,'Velocidade':.7,'Força':.8,'Resistência':1.2,'Marcação':1.0,'Posicionamento':1.1,'Visão de jogo':1.2},
 VOL:{'Finalização':.3,'Passe':1.1,'Drible':.5,'Controle de bola':.8,'Velocidade':.7,'Força':1.1,'Resistência':1.3,'Marcação':1.5,'Posicionamento':1.4,'Visão de jogo':1.0},
 ZAG:{'Finalização':.1,'Passe':.8,'Drible':.2,'Controle de bola':.5,'Velocidade':.7,'Força':1.4,'Resistência':1.0,'Marcação':1.6,'Posicionamento':1.5,'Visão de jogo':.7},
 LE:{'Finalização':.4,'Passe':.9,'Drible':.8,'Controle de bola':.8,'Velocidade':1.3,'Força':.8,'Resistência':1.4,'Marcação':1.2,'Posicionamento':1.1,'Visão de jogo':.7},
 LD:{'Finalização':.4,'Passe':.9,'Drible':.8,'Controle de bola':.8,'Velocidade':1.3,'Força':.8,'Resistência':1.4,'Marcação':1.2,'Posicionamento':1.1,'Visão de jogo':.7},
 GOL:{'Finalização':.05,'Passe':.5,'Drible':.05,'Controle de bola':.4,'Velocidade':.6,'Força':.8,'Resistência':.7,'Marcação':.3,'Posicionamento':1.5,'Visão de jogo':.8}
};
function overallCardTier(ovr){
 const n=Math.max(0,Math.min(99,Number(ovr)||0));
 if(n>=93)return {name:'Especial',key:'special'};
 if(n>=75)return {name:'Ouro',key:'gold'};
 if(n>=66)return {name:'Prata',key:'silver'};
 return {name:'Bronze',key:'bronze'};
}
function calculateRawOverall(attrs,pos){
 const w=POSITION_WEIGHTS[pos]||POSITION_WEIGHTS.ATA;
 let sum=0,total=0;Object.keys(w).forEach(k=>{sum+=(attrs[k]||40)*w[k];total+=w[k]});
 return Math.round(sum/total);
}
function overallFloor(age){return age>=33?25:58}
function calculateOverall(attrs,pos){
 const age=game?.player?.age??16;
 return Math.max(overallFloor(age),Math.min(99,calculateRawOverall(attrs,pos)+(game?.ovrModifier||0)));
}
function applyOverallToAttributes(delta){
 const p=game.player, attrs=game.attrs, weights=POSITION_WEIGHTS[p.pos]||POSITION_WEIGHTS.ATA;
 const before=p.ovr||calculateRawOverall(attrs,p.pos);
 const target=Math.min(99,before+Math.max(0,Number(delta)||0));
 // Clear legacy OVR modifiers: purchased growth must be visible in the underlying attributes.
 game.ovrModifier=0;
 let guard=0;
 while(calculateRawOverall(attrs,p.pos)<target&&guard++<1000){
  let bestKey=null,bestGain=-1,bestWeight=-1;
  for(const key of Object.keys(weights)){
   if((attrs[key]||40)>=99)continue;
   const current=calculateRawOverall(attrs,p.pos);
   attrs[key]=(attrs[key]||40)+1;
   const gain=calculateRawOverall(attrs,p.pos)-current;
   attrs[key]-=1;
   const weight=weights[key]||0;
   if(gain>bestGain||(gain===bestGain&&weight>bestWeight)){
    bestKey=key;bestGain=gain;bestWeight=weight;
   }
  }
  if(!bestKey)break;
  attrs[bestKey]=(attrs[bestKey]||40)+1;
 }
 p.ovr=Math.min(99,calculateRawOverall(attrs,p.pos));
 return p.ovr-before;
}
function applyOverallDelta(delta){
 const p=game.player, floor=overallFloor(p.age), before=p.ovr||58;
 // Keep the saved OVR and modifier aligned, then apply only a decline the player can afford.
 game.ovrModifier=before-calculateRawOverall(game.attrs,p.pos);
 let applied=delta;
 if(applied<0 && before+applied<floor) applied=0;
 const target=Math.max(floor,Math.min(99,before+applied));
 game.ovrModifier=target-calculateRawOverall(game.attrs,p.pos);
 p.ovr=target;
 return applied;
}
function clubMarketTier(club){
 const strength=Math.max(Number(club?.base)||40,Number(club?.prestige)||35);
 const level=Math.max(1,Number(club?.level)||1);
 return Math.max(.28,Math.min(2.8,Math.pow(Math.max(25,strength)/55,2.15)*(level>=5?1.16:level===4?1.04:level===3?.88:.72)));
}
function playerMarketValue(player,club,contractYears){
 const p=player||game?.player||{},c=club||CLUBS[game?.clubIndex]||{};
 const ovr=Math.max(35,Math.min(99,Number(p.ovr)||55));
 const age=Math.max(16,Number(p.age)||24);
 const peak=Math.max(ovr,Number(p.peak)||ovr);
 const potential=Math.max(0,Math.min(1,(peak-ovr)/18));
 const ageFactor=age<20?1.34:age<23?1.48:age<27?1.38:age<30?1.12:age<32?.82:age<34?.58:age<36?.34:.18;
 const quality=Math.pow(Math.max(0.2,(ovr-35)/45),3.05);
 const clubFactor=.72+clubMarketTier(c)*.34;
 const formFactor=Math.max(.72,Math.min(1.35,1+((game?.performanceRanking||50)-50)/180));
 const contractFactor=Math.max(.62,Math.min(1.28,1+(Math.max(0,Number(contractYears)||0)-2)*.09));
 const potentialFactor=1+potential*.42;
 const value=quality*ageFactor*clubFactor*formFactor*contractFactor*potentialFactor*42000000;
 return Math.max(15000,Math.round(value/5000)*5000);
}
function marketSalary(player,club,score){
 const p=player||game?.player||{},c=club||CLUBS[game?.clubIndex]||{};
 const ovr=Math.max(35,Math.min(99,Number(p.ovr)||Number(score)||55));
 const age=Math.max(16,Number(p.age)||24);
 const tier=clubMarketTier(c);
 const quality=Math.pow(Math.max(.25,(ovr-35)/48),2.45);
 const ageFactor=age<19?.58:age<22?.78:age<30?1:age<33?.88:age<36?.68:.42;
 const form=Math.max(.72,Math.min(1.32,1+((game?.performanceRanking||50)-50)/190));
 const potential=1+Math.max(0,(Number(p.peak)||ovr)-ovr)*.012;
 const monthly=650*tier+quality*145000*tier*ageFactor*form*potential;
 return Math.max(900,Math.round(monthly/100)*100);
}
function contractTerms(club,score,age=16){
 const playerOVR=game?.player?.ovr||score||60;
 const clubStrength=Math.max(club.base||50,club.prestige||50);
 let duration=2;
 if(clubStrength>=88&&playerOVR>=85)duration=5;
 else if(clubStrength>=82&&playerOVR>=80)duration=4;
 else if(clubStrength>=72&&playerOVR>=72)duration=4;
 else if(clubStrength>=62&&playerOVR>=65)duration=3;
 else if(playerOVR>=80&&clubStrength>=60)duration=3;
 if(age>=34)duration=Math.min(duration,2);
 if(age>=38)duration=1;
 const negotiationFactor=.94+Math.random()*.12;
 const salary=Math.round(marketSalary(game?.player||{ovr:playerOVR,age,peak:playerOVR+8},club,score)*negotiationFactor);
 const negotiatedDuration=Math.max(1,Math.min(5,duration));
 const startYear=game?.season||2026;
 return {salary,duration:negotiatedDuration,signingBonus:Math.round(salary*(1.1+playerOVR/75)*(0.9+Math.random()*.2)),appearanceBonus:Math.round(salary*(.04+playerOVR/1800)),goalBonus:Math.round(salary*(.03+playerOVR/1600)),startYear,endYear:startYear+negotiatedDuration,releaseClause:Math.round(playerMarketValue(game?.player||{ovr:playerOVR,age,peak:playerOVR+8},club,negotiatedDuration+1)*1.35)};
}function formatCash(n){
 const v=Math.round(Number(n)||0);
 if(v>=1000000000)return 'R$ '+(v/1000000000).toFixed(2).replace('.',',')+' bi';
 if(v>=1000000)return 'R$ '+(v/1000000).toFixed(2).replace('.',',')+' mi';
 if(v>=1000)return 'R$ '+(v/1000).toFixed(1).replace('.',',')+' mil';
 return 'R$ '+v.toLocaleString('pt-BR');
}

let game=null,offers=[];
const $=id=>document.getElementById(id);
const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const money=n=>n>=1000000?'€'+(n/1000000).toFixed(1).replace('.0','')+' mi':'€'+Math.round(n/1000)+' mil';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function clubFitForPlayer(club,ovr,performance=50){
 const gap=Math.abs((club.base||50)-ovr);
 const prestigeGap=Math.max(0,(club.prestige||50)-ovr*1.15);
 return Math.max(0,100-gap*2.25-prestigeGap*.35+performance*.12);
}
function show(id){document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));$(id).classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}
function showOffers(){
 let first=$('first').value.trim(),last=$('last').value.trim();
 if(!first||!last){alert('Preencha nome e sobrenome para continuar.');return}
 const chosen=[...document.querySelectorAll('#specialtyGrid input:checked')].map(x=>x.value);
 if(chosen.length!==3){alert('Escolha exatamente três atributos de destaque.');return}
 gameSetup={specialties:chosen,first,last,country:$('country').value,position:$('position').value};
 $('offers').style.display='none';$('trialPanel').style.display='block';
 $('trialResult').innerHTML=`<div class="notice">Atleta: <b>${esc(first)} ${esc(last)}</b> · País: <b>${esc($('country').selectedOptions[0].text)}</b><br>Especialidades: ${chosen.map(esc).join(' · ')}<br><br>A peneira avaliará domínio técnico, velocidade, resistência, leitura de jogo e comportamento sob pressão.</div>`;
 $('trialPanel').scrollIntoView({behavior:'smooth',block:'start'});
}
function runTrial(){
 const country=gameSetup?.country||$('country').value;
 const pos=gameSetup?.position||$('position').value;
 const chosen=gameSetup?.specialties||[];
 const baseAttrs={};ATTRIBUTES.forEach(a=>baseAttrs[a]=rand(36,52));
 chosen.forEach(a=>baseAttrs[a]=Math.min(75,baseAttrs[a]+rand(12,18)));
 const overall=Math.max(58,calculateOverall(baseAttrs,pos));
 const technical=(baseAttrs['Controle de bola']*.3+baseAttrs['Passe']*.2+baseAttrs['Drible']*.25+baseAttrs['Finalização']*.25);
 const physical=(baseAttrs['Velocidade']*.35+baseAttrs['Força']*.25+baseAttrs['Resistência']*.4);
 const tactical=(baseAttrs['Posicionamento']*.55+baseAttrs['Visão de jogo']*.45);
 const mentality=rand(38,78);
 const score=Math.round(technical*.38+physical*.25+tactical*.22+mentality*.15);
 gameSetup.attrs=baseAttrs;gameSetup.ovr=overall;gameSetup.trialScore=score;gameSetup.mentality=mentality;
 // Peneira limitada ao país selecionado. O estado não participa mais do filtro.
 const countryClubs=CLUBS.filter(c=>c.country===country);
 const compatible=countryClubs.filter(c=>c.base>=overall-24&&c.base<=overall+14);
 const pool=(compatible.length?compatible:countryClubs)
  .map(c=>({...c,fit:Math.abs((c.base||50)-overall)+Math.abs((c.prestige||50)-score)*.10+Math.random()*6}))
  .sort((a,b)=>a.fit-b.fit);
 offers=pool.slice(0,3);
 $('trialResult').innerHTML=`<div class="grid"><div class="card span4"><div class="eyebrow">Nota da peneira</div><div class="trial-score">${score}/100</div><span class="pill ${score>=70?'green':score>=55?'gold':''}">${score>=75?'Destaque':score>=60?'Bom desempenho':score>=48?'Potencial observado':'Precisa evoluir'}</span></div><div class="card span8"><b>Relatório dos avaliadores</b><div class="clubrow"><span>Técnica</span><b>${Math.round(technical)}/100</b></div><div class="clubrow"><span>Capacidade física</span><b>${Math.round(physical)}/100</b></div><div class="clubrow"><span>Leitura de jogo</span><b>${Math.round(tactical)}/100</b></div><div class="clubrow"><span>Comportamento sob pressão</span><b>${mentality}/100</b></div><div class="clubrow"><span>Overall inicial estimado</span><b>${overall}</b></div></div></div><p class="muted small">Os clubes abaixo pertencem ao país escolhido. O desempenho na peneira influencia o nível das equipes que demonstram interesse.</p>`;
 $('offerList').innerHTML=offers.map((c,i)=>{let terms=contractTerms(c,score,16);return `<div class="offer span4"><h3 class="club-name-mark large club-offer-heading" style="color:${teamColor(c.name)}">${clubBadgeHTML(c.name)}<span>${c.name}</span></h3><p>${c.league} · ${c.country}</p><div><span class="pill">Nível ${c.level}/5</span> <span class="pill gold">OVR médio ${c.base}</span></div><p>Prestígio: <strong>${c.prestige}/100</strong><br>Salário proposto: <strong>${formatCash(terms.salary)}/mês</strong><br>Contrato: <strong>${terms.duration} anos</strong><br>Luvas: <strong>${formatCash(terms.signingBonus)}</strong></p><button onclick="startCareer(${i})">Assinar contrato</button></div>`}).join('')||'<p>Nenhum clube cadastrado para este país. O banco de clubes precisa ser ampliado.</p>';
 $('offers').style.display='block';$('offers').scrollIntoView({behavior:'smooth',block:'start'});
}
function startCareer(i){
 const selectedOffer=offers[i],first=$('first').value.trim(),last=$('last').value.trim(),pos=$('position').value;
 if(!gameSetup?.attrs){alert('Realize a peneira antes de escolher um clube.');return}
 if(!selectedOffer){alert('Esta proposta não está mais disponível. Realize a peneira novamente.');return}
 // As ofertas são cópias usadas para ordenar/exibir os clubes. Recupera o registro original.
 const clubIndex=CLUBS.findIndex(club=>club.name===selectedOffer.name);
 if(clubIndex<0){alert('Não foi possível localizar este clube no cadastro. Atualize a página e tente novamente.');return}
 const c=CLUBS[clubIndex];
 const terms=contractTerms(c,gameSetup.trialScore,16);
 game={player:{first,last,country:$('country').value,pos,number:+$('number').value||10,foot:$('foot').value,age:16,ovr:gameSetup.ovr,peak:Math.min(99,Math.max(70,gameSetup.ovr+rand(12,25))),value:playerMarketValue({ovr:gameSetup.ovr,age:16,peak:Math.min(99,Math.max(70,gameSetup.ovr+rand(12,25)))},c,terms.duration),salary:terms.salary,apps:0,goals:0,assists:0,injuries:0,mentality:gameSetup.mentality,discipline:60,energy:80,morale:65,money:terms.signingBonus},
 club:c.name,clubIndex,clubYears:1,contract:terms.endYear,contractTerms:terms,primaryContract:{club:c.name,clubIndex,startYear:2026,endYear:terms.endYear,terms:{...terms}},season:2026,simDate:"2026-01-01",unemployed:false,nationalStats:{callups:0,apps:0,starts:0,subs:0,bench:0,minutes:0,goals:0,assists:0,titles:0,awards:[],history:[]},nationalSeasonStats:{apps:0,starts:0,subs:0,bench:0,minutes:0,goals:0,assists:0},nationalCallup:false,seasonStats:{apps:0,starts:0,subApps:0,squad:0,notSelected:0,minutes:0,goals:0,assists:0,rating:0},matches:[],history:[],trophies:[],careerAwards:[],offers:[],retired:false,
 rulesVersion:44,careerStartSeason:2026,purchasedStoreItems:[],storePurchaseHistory:[],storeDoneThisSeason:false,storeOptions:[],ovrModifier:0,advanceMode:+$('pace').value||1,batchRemaining:0,loan:null,decisionPending:true,seasonChoiceDone:false,transferWindowOpen:false,performanceBoost:0,injuryRisk:1,effectMatches:0,coachTrust:50,specialties:gameSetup.specialties,trialScore:gameSetup.trialScore,lifeChoices:[],usedSeasonChoices:[],choiceCycle:1,performanceRanking:50,careerEventLog:[],pendingMatch:null,pendingMatchEvent:null};
 game.attrs=gameSetup.attrs;game.ovrModifier=Math.max(0,58-calculateRawOverall(game.attrs,pos));game.player.ovr=Math.max(58,calculateOverall(game.attrs,pos));
 game.history.push({season:2026,age:16,club:c.name,apps:0,goals:0,assists:0,ovr:game.player.ovr});
 $('trialPanel').style.display='none';newSeason();saveCareer();render();show('career');openSeasonChoiceModal();
}
function makeAttrs(pos,b){
 let a={};ATTRIBUTES.forEach(k=>a[k]=b+rand(-4,5));return a;
}

function brazilTier(c){
 const tierFromLeague=(c.league.match(/Série ([ABCD])/i)||[])[1];
 if(tierFromLeague)return tierFromLeague.toUpperCase();
 if(c.country!=='Brasil')return null;
 return c.base>=62?'A':c.base>=58?'B':c.base>=54?'C':'D';
}

const COUNTRY_COMPETITION_CATALOG={
 'Portugal':{league:'Liga Portugal Betclic',games:34,cups:[['Taça de Portugal',5],['Taça da Liga (Allianz Cup)',3],['Supertaça Cândido de Oliveira',1]],continent:'UEFA'},
 'Arábia Saudita':{league:'Roshn Saudi League',games:34,cups:[['King’s Cup',5],['Saudi Super Cup',1]],continent:'AFC'},
 'Chile':{league:'Liga de Primera',games:30,cups:[['Copa Chile',6],['Supercopa de Chile',1],['Copa de la Liga',4]],continent:'CONMEBOL'},
 'Peru':{league:'Liga1',games:34,cups:[['Copa nacional',4]],continent:'CONMEBOL'},
 'Colômbia':{league:'Liga BetPlay DIMAYOR',games:40,cups:[['Copa BetPlay DIMAYOR',6],['Superliga BetPlay',1]],continent:'CONMEBOL'},
 'Estados Unidos':{league:'Major League Soccer',games:34,cups:[['U.S. Open Cup',5],['Leagues Cup',4],['MLS Cup Playoffs',4],['Supporters’ Shield',0]],continent:'CONCACAF'},
 'Bolívia':{league:'División Profesional',games:30,cups:[['Copa de la División Profesional',6]],continent:'CONMEBOL'},
 'Paraguai':{league:'Copa de Primera',games:22,cups:[['Copa Paraguay',5],['Supercopa Paraguay',1]],continent:'CONMEBOL'},
 'Equador':{league:'LigaPro Serie A',games:30,cups:[['Copa Ecuador',5]],continent:'CONMEBOL'},
 'Venezuela':{league:'Liga FUTVE',games:30,cups:[['Copa Venezuela',5]],continent:'CONMEBOL'},
 'Uruguai':{league:'Liga AUF Uruguaya',games:37,cups:[['Copa AUF Uruguay',5],['Supercopa Uruguaya',1]],continent:'CONMEBOL'}
};
function continentalCompetition(c){
 const p=c.prestige||0;
 if(c.country==='Estados Unidos')return p>=84?'CONCACAF Champions Cup':null;
 if(c.country==='Arábia Saudita')return p>=80?'AFC Champions League Elite':p>=70?'AFC Champions League Two':null;
 if(['Portugal','Espanha','Inglaterra','Alemanha','França','Itália','Países Baixos','Rússia'].includes(c.country))
  return p>=91?'UEFA Champions League':p>=82?'UEFA Europa League':p>=75?'UEFA Conference League':null;
 if(['Brasil','Argentina','Chile','Peru','Colômbia','Bolívia','Paraguai','Equador','Venezuela','Uruguai'].includes(c.country))
  return p>=88?'Copa Libertadores':p>=76?'Copa Sudamericana':null;
 return null;
}
const COUNTRY_LEAGUE_FALLBACK={
 'Bélgica':'Pro League','Escócia':'Scottish Premiership','Turquia':'Süper Lig',
 'México':'Liga MX','Canadá':'MLS','Japão':'J1 League','Coreia do Sul':'K League 1',
 'Austrália':'A-League','Catar':'Qatar Stars League'
};


function getBrazilianLibertadoresClubs(){
 const brazilA=CLUBS.filter(x=>x.country==='Brasil'&&brazilTier(x)==='A');
 return brazilA.sort((a,b)=>(b.prestige||0)-(a.prestige||0)||(b.base||0)-(a.base||0)).slice(0,8);
}

function seasonCompetitions(c){
 if(!c||!c.country){throw new Error('Clube inválido ao montar as competições da temporada. Verifique o índice do clube selecionado.')}
 const comps=[];
 if(c.country==='Brasil'){
  const tier=brazilTier(c),leagueGames={A:38,B:38,C:27,D:17}[tier]||38;
  const stateTier=(c.division==='C'||['Bangu','Portuguesa-RJ','Madureira','Brasiliense','Ypiranga-RS'].includes(c.name))?'C':'A';
  // No calendário brasileiro, o estadual abre a temporada.
  comps.push({name:'Campeonato Estadual Série '+stateTier,games:stateTier==='A'?14:12});
  comps.push({name:'Brasileirão Série '+tier,games:leagueGames});
  const cupChance={A:1,B:1,C:.65,D:.35}[tier]||0;
  if(Math.random()<cupChance)comps.push({name:'Copa do Brasil',games:{A:6,B:5,C:3,D:2}[tier]||2});
  const libertadores=getBrazilianLibertadoresClubs();
  if(tier==='A'&&libertadores.some(x=>x.name===c.name))comps.push({name:'Copa Libertadores',games:12});
  else if(tier==='A')comps.push({name:'Copa Sudamericana',games:8});
  return comps;
 }
 const catalog=COUNTRY_COMPETITION_CATALOG[c.country]||{
  league:COUNTRY_LEAGUE_FALLBACK[c.country]||c.league,
  games:Math.max(18,Math.min(34,(c.level||2)*6+6)),
  cups:[],continent:['México','Canadá','Estados Unidos'].includes(c.country)?'CONCACAF':
   ['Japão','Coreia do Sul','Arábia Saudita','Catar'].includes(c.country)?'AFC':
   ['Austrália'].includes(c.country)?'AFC':'UEFA'
 };
 const leagueGamesByName={'Premier League':38,'Championship':46,'La Liga':38,'LaLiga 2':42,'Bundesliga':34,'2. Bundesliga':34,'Ligue 1':34,'Ligue 2':34,'Serie A':38,'Serie B':38,'Liga Portugal':34,'Liga Portugal 2':34,'Eredivisie':34,'Eerste Divisie':38,'Primera División':38,'Primera Nacional':38};
 const leagueName=catalog?.league||c.league;
 const leagueGames=catalog?.games||leagueGamesByName[c.league]||38;
 const isSecond=/Championship|2\. Bundesliga|Serie B|Ligue 2|LaLiga 2|Liga Portugal 2|Eerste Divisie|Primera Nacional/i.test(c.league);
 comps.push({name:catalog?leagueName:c.league+' · '+(isSecond?'Divisão B':'Divisão A'),games:leagueGames});
 if(catalog){
  catalog.cups.forEach(([name,games])=>{
   if(!games)return;
   const isSuper=/Supertaça|Supercopa|Super Cup/i.test(name);
   if(isSuper){if(c.prestige>=85)comps.push({name,games});}
   else if(Math.random()<(isSecond?.35:.82))comps.push({name,games});
  });
 }else comps.push({name:'Copa nacional',games:isSecond?3:5});
 const continental=continentalCompetition(c);
 if(continental)comps.push({name:continental,games:continental.includes('Champions')?10:8});
 return comps;
}
function countryConfederation(country){
 if(['Portugal','Espanha','Inglaterra','Alemanha','França','Itália','Países Baixos','Rússia'].includes(country))return 'UEFA';
 if(['Brasil','Argentina','Chile','Peru','Colômbia','Bolívia','Paraguai','Equador','Venezuela','Uruguai'].includes(country))return 'CONMEBOL';
 if(country==='Estados Unidos')return 'CONCACAF';
 if(country==='Arábia Saudita')return 'AFC';
 return 'OTHER';
}
function buildSeasonPlan(){
 const c=CLUBS[game.clubIndex]||CLUBS.find(club=>club.name===game.club);
 if(!c)throw new Error('O clube da carreira não foi encontrado. Inicie uma nova carreira ou restaure um save válido.');
 game.clubIndex=CLUBS.indexOf(c);
 const comps=seasonCompetitions(c),plan=[],year=game.season||2026;
 const brazilian=c.country==='Brasil';
 const brazilLib=getBrazilianLibertadoresClubs();
 const topDivisionClub=x=>{
  if(x.country==='Brasil')return brazilTier(x)==='A';
  return !/Série [BCD]|Serie B|Segunda|2\\. Bundesliga|Championship|Ligue 2|LaLiga 2|Liga Portugal 2|Eerste Divisie|Primera Nacional/i.test((x.league||'')+' '+(x.division||''));
 };
 const eligibleContinental=x=>{
  if(x.country==='Brasil')return brazilLib.some(q=>q.name===x.name);
  return topDivisionClub(x);
 };
 const dateFor=(compName,n,total)=>{
  let from=0,to=364;
  if(brazilian){
   if(compName.includes('Estadual')){from=9;to=57;}                    // 10 Jan – 28 Feb
   else if(compName.includes('Copa do Brasil')){from=58;to=328;}      // Mar – Nov
   else if(compName.includes('Libertadores')||compName.includes('Sul-Americana')){from=76;to=328;} // Mar – Nov
   else if(compName.startsWith('Brasileirão Série ')){from=73;to=338;} // Mar – early Dec
  }else{
   if(/Supertaça|Supercopa|Super Cup/i.test(compName)){from=0;to=35;}
   else if(/Champions|Europa League|Conference League|Libertadores|Sudamericana/i.test(compName)){from=55;to=325;}
   else if(/Cup|Taça|Copa|Pokal/i.test(compName)){from=45;to=330;}
   else{from=25;to=340;}
  }
  const day=from+(total<=1?0:Math.round((n-1)*(to-from)/(total-1)));
  return new Date(Date.UTC(year,0,1+day,12)).toISOString().slice(0,10);
 };
 comps.forEach(comp=>{
  for(let n=1;n<=comp.games;n++){
   let pool=[];
   if(comp.name.startsWith('Brasileirão Série ')){
    const tier=brazilTier(c);
    pool=CLUBS.filter(x=>x.name!==c.name&&x.country==='Brasil'&&brazilTier(x)===tier);
   }else if(comp.name.includes('Estadual')){
    pool=CLUBS.filter(x=>x.name!==c.name&&x.country==='Brasil'&&x.state&&x.state===c.state);
   }else if(comp.name==='Copa do Brasil'){
    pool=CLUBS.filter(x=>x.name!==c.name&&x.country==='Brasil');
   }else if(comp.name.includes('Libertadores')||comp.name.includes('Sul-Americana')){
    pool=CLUBS.filter(x=>x.name!==c.name&&['Argentina','Bolívia','Brasil','Chile','Colômbia','Equador','Paraguai','Peru','Uruguai','Venezuela'].includes(x.country)&&eligibleContinental(x));
   }else{
    pool=CLUBS.filter(x=>x.name!==c.name&&x.country===c.country&&x.league===c.league);
   }
   if(!pool.length)pool=CLUBS.filter(x=>x.name!==c.name&&x.country===c.country);
   if(!pool.length)pool=CLUBS.filter(x=>x.name!==c.name);
   const opponent=pool[rand(0,pool.length-1)];
   plan.push({competition:comp.name,opponent:opponent.name,round:n,date:dateFor(comp.name,n,comp.games)});
  }
 });
 if(brazilian){
  // Datas ordenadas: estadual sempre abre a temporada; depois, nacionais e continentais se intercalam por janela.
  plan.sort((a,b)=>a.date.localeCompare(b.date)||a.competition.localeCompare(b.competition));
 }else{
  for(let i=plan.length-1;i>0;i--){const j=rand(0,i);[plan[i],plan[j]]=[plan[j],plan[i]]}
 }
 return {competitions:comps,total:plan.length,fixtures:plan};
}
function getSimDate(){
 if(game.simDate){const d=new Date(game.simDate+'T12:00:00Z');if(!isNaN(d))return d;}
 return new Date(Date.UTC(game.season||2026,0,1,12));
}
function setSimDate(d){game.simDate=d.toISOString().slice(0,10);game.season=d.getUTCFullYear();}
function setDateForFixture(index,total){
 const year=game.season||2026,day=Math.min(364,Math.round(((index-1)/Math.max(1,total-1))*364));
 setSimDate(new Date(Date.UTC(year,0,1+day,12)));
}
function formatSimDate(){return getSimDate().toLocaleDateString('pt-BR',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'});}
const FINANCE_SOUTH_AMERICA=['Brasil','Argentina','Bolívia','Chile','Colômbia','Equador','Paraguai','Peru','Uruguai','Venezuela'];
const FINANCE_CATEGORIES=[['Moradia e condomínio',.30],['Alimentação',.15],['Transporte e veículos',.15],['Saúde e preparação física',.10],['Assessoria e contador',.10],['Família',.10],['Segurança',.05],['Lazer e viagens',.05]];
function careerExpenseRate(country){return FINANCE_SOUTH_AMERICA.includes(country)?0.25:0.20;}
function financeBreakdown(total){return FINANCE_CATEGORIES.map(([name,share])=>({name,amount:Math.round(total*share)}));}
function recordUnemployedMonth(){
 const p=game.player;game.unemployedMonths=(game.unemployedMonths||0)+1;
 const rate=game.unemployedMonths<=3?.15:.10;
 const referenceSalary=Number(p.lastSalary||game.lastSalary||0);
 const cost=Math.round(referenceSalary*rate);
 p.money=(Number(p.money)||0)-cost;
 const year=String(game.season||new Date().getUTCFullYear());
 game.financialHistory=game.financialHistory||[];
 let row=game.financialHistory.find(x=>x.season===year&&x.unemployed);
 if(!row){row={season:year,club:'Sem clube',unemployed:true,months:0,salary:0,expenses:0,rate,breakdown:[]};game.financialHistory.push(row);}
 row.months++;row.expenses+=cost;row.rate=rate;row.breakdown=financeBreakdown(row.expenses);
 game.lastUnemployedMonth=game.simDate;
 return {cost,rate,referenceSalary};
}
function showFinanceStatement(record){
 const rows=(record.breakdown||[]).map(x=>`<div class="clubrow"><span>${x.name}</span><b>${formatCash(x.amount)}</b></div>`).join('');
 const html=`<div class="modal-note">${record.unemployed?'Período sem contrato':'Salário e despesas da temporada'} · ${record.months||12} meses · ${record.club}</div><div class="clubrow"><span>Receitas salariais</span><b style="color:#36c878">+ ${formatCash(record.salary||0)}</b></div>${rows}<div class="clubrow"><span>Total de despesas</span><b style="color:#ff7373">− ${formatCash(record.expenses||0)}</b></div><div class="clubrow"><span>Saldo líquido do período</span><b>${formatCash((record.salary||0)-(record.expenses||0))}</b></div><div class="modal-note">O saldo líquido já foi lançado no patrimônio do jogador.</div><button class="primary" onclick="closeFinanceStatement()">Continuar</button>`;
 openGameModal('FINANÇAS DA CARREIRA','Extrato da temporada',`Temporada ${record.season} · demonstrativo financeiro`,html);
}
function closeFinanceStatement(){ $('gameModal').style.display='none';document.body.style.overflow='';saveCareer(); }

function advanceUnemployedMonth(){
 if(!game.unemployed)return;
 const oldYear=getSimDate().getUTCFullYear(),d=getSimDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+1);setSimDate(d);
 const unemployedCost=recordUnemployedMonth();
 if(d.getUTCFullYear()>oldYear){
  game.player.age=Math.min(40,(game.player.age||16)+1);applyAgeCurve();
  if(game.player.age>=40){saveCareer();render();retire();return;}
 }
 const cands=CLUBS.filter(c=>c.base>=game.player.ovr-30&&c.base<=game.player.ovr+12)
  .map(c=>({club:c,score:Math.max(0,100-Math.abs(c.base-game.player.ovr)*3)+rand(-12,12)}))
  .sort((a,b)=>b.score-a.score);
 const count=Math.random()<.35?2:1;
 game.offers=cands.slice(0,count).map(({club})=>{const terms=contractTerms(club,game.player.ovr,game.player.age);return {type:'freeAgent',club:club.name,...terms,base:club.base,window:'Proposta como jogador livre'};});
 game.freeAgentOfferMonth=game.simDate;game.lastUnemployedCost=unemployedCost;saveCareer();render();tab('market');
}
function rejectFreeAgentOffer(){if(!game.unemployed)return;game.offers=[];advanceUnemployedMonth();}
function newSeason(){
 setSimDate(new Date(Date.UTC(game.season||2026,0,1,12)));
 game.seasonStats={apps:0,starts:0,subApps:0,squad:0,notSelected:0,minutes:0,goals:0,assists:0,rating:0};
 game.seasonFixtureIndex=0;
 game.storeDoneThisSeason=false;game.storeOptions=[];
 game.seasonMatchEventCount=0;
 game.usedMatchEvents=[];
 game.matches=[];game.seasonFinished=false;game.seasonPlan=buildSeasonPlan();game.decisionPending=true;game.seasonChoiceDone=false;
 game.offFieldEventUsedThisSeason=[];game.offFieldEventPending=null;game.offFieldResultPending=false;game.seasonMatchEventCount=0;game.usedMatchEvents=[];game.nationalSeasonStats={apps:0,starts:0,subs:0,bench:0,minutes:0,goals:0,assists:0};game.nationalCallup=false;game.seasonHonors=[];game.transferWindowOpen=false;game.decisionPending=false;game.performanceBoost=0;game.injuryRisk=1;game.effectMatches=0;
 game.objective=game.player.pos==='GOL'?{apps:Math.round(game.seasonPlan.total*.62),goals:0}:game.player.pos==='ZAG'||game.player.pos==='VOL'?{apps:Math.round(game.seasonPlan.total*.68),goals:2}:{apps:Math.round(game.seasonPlan.total*.72),goals:8};
}
// Biblioteca local de imagens: coloque os arquivos nos caminhos indicados em assets/README.md.
function assetSlug(value){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,'-e-').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'sem-nome'}
const LOCAL_ASSET_ALIASES={
 'escudos/clubes':{'América-MG':'america-mineiro','Atlético-GO':'atletico-goianiense','Atlético de Madrid':'atletico-madrid','Sport':'sport-recife'},
 'trofeus/selecoes':{'copa-do-mundo-fifa':'copadomundo'}
};
function localAssetCandidates(folder,name){const slug=assetSlug(name);const aliases=LOCAL_ASSET_ALIASES[folder]||{};const alias=aliases[name]||aliases[slug];const slugs=[...new Set([slug,alias].filter(Boolean))];return slugs.flatMap(v=>['png','webp','jpg','jpeg','svg'].map(ext=>`./assets/${folder}/${v}.${ext}`))}
function localAssetImg(folder,name,alt,cls=''){const candidates=localAssetCandidates(folder,name);return `<img class="${cls}" src="${candidates[0]}" data-local-candidates="${candidates.join('|')}" alt="${esc(alt||name)}" loading="lazy" onerror="(function(img){const a=(img.dataset.localCandidates||'').split('|');const i=Number(img.dataset.tryIndex||0)+1;img.dataset.tryIndex=i;if(i<a.length)img.src=a[i];else img.style.display='none'})(this)">`}
function clubBadgeHTML(clubName,extra=''){if(!clubName)return '';const club=CLUBS.find(c=>c.name===clubName);const initials=String(clubName).trim().split(/\\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'FC';const img=localAssetImg('escudos/clubes',clubName,`Escudo do ${clubName}`,'club-crest-img');return `<span class="club-crest-wrap ${extra}">${img}<span class="club-crest-fallback">${esc(initials)}</span></span>`}
function trophyAssetHTML(folder,name,alt,cls=''){return localAssetImg(folder,name,alt,cls)}

function render(){
 let p=game.player,c=CLUBS[game.clubIndex];p.peakOVR=Math.max(Number(p.peakOVR)||0,Number(p.ovr)||0,...(game.history||[]).map(h=>Number(h.ovr)||0));let ct=game.contractTerms||{salary:p.salary,signingBonus:0,appearanceBonus:0,goalBonus:0};$('avatar').innerHTML=(!game.unemployed&&game.club?clubBadgeHTML(game.club,'player-avatar-crest'):'')||`<span>${(p.first[0]+p.last[0]).toUpperCase()}</span>`;$('playerName').textContent=p.first+' '+p.last;$('playerMeta').textContent=`${p.age} anos · ${p.country} · ${p.pos} · camisa ${p.number} · pé ${p.foot}`;const ovrTier=overallCardTier(p.ovr);$('overall').className='rating overall-'+ovrTier.key;$('overall').innerHTML=p.ovr+'<small>OVERALL</small><span class="ovr-tier">'+ovrTier.name+'</span>';$('value').textContent=formatCash(p.value);$('salary').textContent=formatCash(p.salary);$('apps').textContent=p.apps;$('goals').textContent=p.goals;$('assists').textContent=p.assists;
 $('seasonLabel').textContent='TEMPORADA '+game.season;$('simDate').textContent='📅 '+formatSimDate();$('seasonContinueWrap').style.display=game.seasonFinished?'block':'none';
 const kit=countryKit(p.country);
 $('playerJersey').innerHTML=jerseySVG(p);$('jerseyName').textContent=(p.first+' '+p.last).toUpperCase();$('jerseyCountry').textContent=kit.label+' · CAMISA '+p.number;
 const ns=game.nationalStats||{};
 $('nationalTeamName').textContent=p.country;
 $('nationalCallups').textContent=ns.callups||0;
 $('nationalApps').textContent=ns.apps||0;
 $('nationalStarts').textContent=ns.starts||0;
 $('nationalSubs').textContent=ns.subs||0;
 $('nationalBench').textContent=ns.bench||0;
 $('nationalMinutes').textContent=ns.minutes||0;
 $('nationalGoals').textContent=ns.goals||0;
 $('nationalAssists').textContent=ns.assists||0;
 $('nationalTitles').textContent=ns.titles||0;
 const nss=game.nationalSeasonStats||{};
 $('nationalCallupStatus').textContent=game.nationalCallup
  ?`Convocado na temporada ${game.season}: ${nss.apps||0} jogos, ${nss.minutes||0} minutos, ${nss.goals||0} gols e ${nss.assists||0} assistências.`
  :'Ainda sem convocação nesta temporada. Os totais da carreira permanecem visíveis.';
 const clubTimeline=(game.history||[]).map((h,i)=>{const avg=h.averageRating??h.avgRating??h.ratingAverage??h.avg??null;return `<div class="timeline-row ${i===(game.history||[]).length-1?'current':''}"><span class="age">${h.age||16+i}</span><span class="club timeline-club">${clubBadgeHTML(h.club,'timeline-crest')}<span>${esc(h.club)}</span></span><span class="ovr overall-${overallCardTier(h.ovr).key}">${h.ovr}</span><span class="statnum">${h.apps||0}</span><span class="statnum">${h.goals||0}</span><span class="statnum">${h.assists||0}</span><span class="statnum">${avg!==null&&Number.isFinite(Number(avg))?Number(avg).toFixed(1).replace('.',','):'—'}</span></div>`}).join('');
 const nationalTimeline=`<div class="timeline-row national-timeline-row"><span class="age national-age">🇧🇷</span><span class="club">${esc(p.country||'Brasil')}</span><span class="ovr national-dash">—</span><span class="statnum">${ns.apps||0}</span><span class="statnum">${ns.goals||0}</span><span class="statnum">${ns.assists||0}</span><span class="statnum">—</span></div>`;
 $('careerTimeline').innerHTML=clubTimeline+nationalTimeline;
 const nationalHonors=(game.nationalStats?.awards||[]).filter(a=>a&&a.level==='national');
 const nationalTitleCounts={};nationalHonors.forEach(a=>{const name=a.name||a.title||'Título de seleção';nationalTitleCounts[name]=(nationalTitleCounts[name]||0)+1;});
 const clubTitleCounts={};(game.trophies||[]).forEach(t=>{const name=t.name||'Título de clube';clubTitleCounts[name]=(clubTitleCounts[name]||0)+1;});
 const TROPHY_IMAGE_MAP=[
  {match:['Copa Libertadores'],file:'copa-libertadores'},
  {match:['Campeonato Brasileiro Série A','Brasileirão Série A'],file:'campeonato-brasileiro-serie-a'},
  {match:['Copa do Brasil'],file:'copa-do-brasil'},
  {match:['Recopa Sudamericana','Recopa Sul-Americana'],file:'recopa-sul-americana'},
  {match:['UEFA Champions League','Champions League'],file:'uefa-champions-league'},
  {match:['Copa América'],file:'copa-america'},
  {match:['Eurocopa','Campeonato Europeu de Seleções'],file:'eurocopa'},
  {match:['Copa Ouro'],file:'copa-ouro-concacaf'},
  {match:['Copa do Mundo','Mundial de Seleções'],file:'copa-do-mundo-fifa'}
 ];
 const AWARD_IMAGE_MAP=[
  {match:['Bola de Ouro','Ballon d’Or',"Ballon d'Or"],file:'bola-de-ouro'},
  {match:['Prêmio Puskás','Puskas'],file:'premio-puskas'},
  {match:['The Best'],file:'the-best-fifa'},
  {match:['Troféu Kopa','Kopa'],file:'trofeu-kopa'},
  {match:['Yashin'],file:'trofeu-yashin'},
  {match:['Gerd Müller','Gerd Muller'],file:'trofeu-gerd-muller'}
 ];
 const findImage=(name,list)=>list.find(x=>x.match.some(k=>name.toLocaleLowerCase('pt-BR').includes(k.toLocaleLowerCase('pt-BR'))));
 const trophyCard=(name,count,kind)=>{const asset=findImage(name,TROPHY_IMAGE_MAP);const art=asset?trophyAssetHTML('trofeus/'+(kind==='national-trophy'?'selecoes':'clubes'),asset.file,`Taça ${name}`,'trophy-local-img'):`<svg viewBox="0 0 64 72"><path d="M20 7h24v10c0 13-5 21-12 24-7-3-12-11-12-24V7Z"/><path d="M20 12H8v7c0 10 6 16 17 17M44 12h12v7c0 10-6 16-17 17M32 41v12m-12 7h24M24 53h16v7H24Z"/></svg>`;return `<div class="trophy-mini ${kind}"><div class="trophy-mini-art" aria-hidden="true">${art}</div><div class="trophy-mini-name">${esc(name)}</div><b class="trophy-mini-count">${count}x</b></div>`};
 const trophyCards=[...Object.entries(clubTitleCounts).map(([n,c])=>trophyCard(n,c,'club-trophy')),...Object.entries(nationalTitleCounts).map(([n,c])=>trophyCard(n,c,'national-trophy'))];
 $('careerTrophyShelf').innerHTML=trophyCards.length?trophyCards.join(''):'<span class="trophy-empty">Ainda sem títulos conquistados. A primeira taça está à espera.</span>';
 const individualAwards=[...(game.careerAwards||[]),...(game.nationalCareer?.awards||[]),...(game.nationalStats?.awards||[]).filter(a=>a&&a.level!=='national')];
 const awardCounts={},awardSeen=new Set();individualAwards.forEach(a=>{const name=typeof a==='string'?a:(a.name||a.title||'');if(!name)return;const key=(a.year||'')+'|'+name;if(awardSeen.has(key))return;awardSeen.add(key);awardCounts[name]=(awardCounts[name]||0)+1;});
 const awardEntries=Object.entries(awardCounts).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'pt-BR'));
 $('careerIndividualAwards').innerHTML=awardEntries.length?awardEntries.map(([name,count])=>{const asset=findImage(name,AWARD_IMAGE_MAP);return `<div class="award-mini"><div class="award-mini-art" aria-hidden="true">${asset?trophyAssetHTML('premios/individuais',asset.file,name,'award-local-img'):'★'}</div><div class="award-mini-name">${esc(name)}</div><b class="award-mini-count">${count}x</b></div>`}).join(''):'<p class="muted small">Nenhum prêmio individual conquistado.</p>';$('clubCrestDisplay').innerHTML=game.unemployed?'':clubBadgeHTML(game.club,'club-current-crest');$('clubName').textContent=game.unemployed?'Sem clube':game.club;$('clubName').style.color=game.unemployed?'#e7c77c':teamColor(game.club);$('clubLeague').textContent=game.unemployed?'Livre no mercado':c.league;$('clubPrestige').textContent=c.prestige+'/100';const primaryContract=game.primaryContract||{endYear:game.contract};
 const contractEndYear=primaryContract.endYear||game.contract||game.season;
 $('contract').textContent=game.unemployed?'Sem contrato':'31/12/'+contractEndYear;
 const contractAlert=$('contractAlert');
 if(game.unemployed){contractAlert.style.display='block';contractAlert.innerHTML='Você está <b>sem clube</b>. Avance mês a mês para receber novas propostas; pode recusá-las até encontrar o clube ideal.';}else if(game.season>=contractEndYear){
  contractAlert.style.display='block';
  contractAlert.innerHTML=game.seasonFinished
   ?'⚠️ <b>Contrato no último ano/encerrado.</b> Você pode negociar a renovação ou aceitar uma transferência na janela atual. <button class="btn primary" style="margin-top:8px" onclick="tab(\'market\')">Ver propostas e renovar</button>'
   :'⚠️ <b>Último ano de contrato.</b> Ao fim desta temporada, você poderá renovar com o clube ou buscar uma transferência.';
 }else if(game.season===contractEndYear-1){
  contractAlert.style.display='block';
  contractAlert.innerHTML='Seu contrato entra no último ano na próxima temporada. Comece a avaliar uma renovação ou alternativas de mercado.';
 }else{
  contractAlert.style.display='none';contractAlert.innerHTML='';
 }
 $('contractDuration').textContent=(ct.duration||Math.max(1,(game.contract||game.season)-game.season))+' anos';$('clubYears').textContent=game.clubYears;
 $('contractSalary').textContent=formatCash(ct.salary||p.salary)+'/mês';$('contractBonus').textContent=formatCash(ct.signingBonus||0);$('contractAppearance').textContent=formatCash(ct.appearanceBonus||0);$('contractGoal').textContent=formatCash(ct.goalBonus||0);$('playerBalance').textContent=formatCash(p.money||0);$('trophies').textContent=game.trophies.length;
 $('trophyCount').textContent=((game.trophies||[]).length+nationalHonors.length)+' títulos';
 $('seasonApps').textContent=game.seasonStats.apps;$('seasonGoals').textContent=game.seasonStats.goals;$('seasonAssists').textContent=game.seasonStats.assists;$('seasonRating').textContent=game.seasonStats.apps?(game.seasonStats.rating/game.seasonStats.apps).toFixed(1):'—';
 const seasonTotal=game.seasonPlan?.total||38;
 $('progressText').textContent=(game.seasonFixtureIndex||0)+' / '+seasonTotal+' jogos do calendário · '+game.seasonStats.apps+' participações';$('seasonProgress').style.width=((game.seasonFixtureIndex||0)/seasonTotal*100)+'%';
 const simulateButton=$('simulateBtn');if(simulateButton)simulateButton.disabled=game.seasonFinished||(game.seasonFixtureIndex||0)>=seasonTotal;
 const endButton=$('endBtn');if(endButton)endButton.disabled=game.seasonFinished||(game.seasonFixtureIndex||0)<seasonTotal;
 $('competitionList').innerHTML=(game.seasonPlan?.competitions||[]).map(cp=>`<div class="clubrow"><span>${cp.name}</span><b>${cp.games} jogos</b></div>`).join('');
 $('seasonNotice').textContent=game.seasonFinished?'Temporada encerrada. Avalie as propostas e avance para o próximo ano.':`Meta: ${game.objective.apps} jogos${game.objective.goals?' e '+game.objective.goals+' gols':''}. Participações: ${game.seasonStats.starts||0} titular · ${game.seasonStats.subApps||0} entrou do banco · ${game.seasonStats.squad||0} ficou no banco · ${game.seasonStats.notSelected||0} não relacionado · ${game.seasonStats.minutes||0} minutos. Calendário: ${seasonTotal} jogos em ${game.seasonPlan.competitions.length} competições. Mantenha boas atuações para atrair clubes.`;
 if(game.decisionPending){
  $('decisionBox').style.display='block';
  $('decisionBox').innerHTML=`<b>Escolha de carreira · decisão ${game.lifeChoices.length+1}</b><p class="small muted">Suas escolhas afetam atributos, overall, forma, confiança, energia e risco físico.</p><div class="decision-options">
  <button class="decision-option" onclick="applyDecision('training')"><b>🏋️ Treino individual</b><small>+ evolução técnica e física; consome energia e aumenta desgaste.</small></button>
  <button class="decision-option" onclick="applyDecision('personal')"><b>💪 Contratar personal trainer</b><small>Melhora velocidade, força e resistência; custa dinheiro.</small></button>
  <button class="decision-option" onclick="applyDecision('nutrition')"><b>🥗 Nutricionista e rotina alimentar</b><small>Melhora recuperação, resistência e consistência.</small></button>
  <button class="decision-option" onclick="applyDecision('focus')"><b>🧠 Foco e concentração</b><small>Melhora mentalidade, posicionamento e confiança do treinador.</small></button>
  <button class="decision-option" onclick="applyDecision('party')"><b>🎉 Sair para festas</b><small>Aumenta o moral no curto prazo, mas pode prejudicar energia, disciplina e forma.</small></button>
  <button class="decision-option" onclick="applyDecision('recovery')"><b>🛌 Descanso e recuperação</b><small>Recupera energia e reduz o risco de lesão; evolução mais lenta.</small></button></div>`;
 }else{$('decisionBox').style.display='none';}
 if(simulateButton)simulateButton.disabled=game.seasonFinished||(game.seasonFixtureIndex||0)>=seasonTotal||game.decisionPending;

 $('objectives').textContent=`Disputar ${game.objective.apps} partidas${game.objective.goals?' e marcar '+game.objective.goals+' gols':''}.`;
 $('seasonHonors').innerHTML=game.seasonFinished?(game.seasonHonors?.length?game.seasonHonors.map(h=>`<div class="honor-row"><span class="honor-icon">${h.type.includes('title')?'🏆':'🥇'}</span><div><b class="${h.type.includes('title')?'season-trophy':'season-award'}">${h.name}</b><small>${h.detail||''}</small></div></div>`).join(''):'<p class="muted small">Nenhum título ou prêmio individual nesta temporada. Continue evoluindo.</p>'):'<p class="muted small">As conquistas serão exibidas ao final da temporada.</p>';

 $('attributeList').innerHTML=Object.entries(game.attrs).map(([k,v])=>`<div style="margin:13px 0"><div class="kpi"><b class="small">${k}${(game.specialties||[]).includes(k)?' ★':''}</b><b>${v}</b></div><div class="progress"><i style="width:${v}%"></i></div></div>`).join('');
 $('specialtySummary').textContent='Atributos de destaque: '+(game.specialties||[]).join(' · ')+'. Overall calculado conforme a posição: '+calculateOverall(game.attrs,p.pos)+'.'+(game.lifeChoices?.length?' Última decisão: '+game.lifeChoices[game.lifeChoices.length-1].title:'');

 $('historyList').innerHTML=game.history.slice().reverse().map(h=>`<div class="clubrow"><div><b>${h.season} · <span style="color:${teamColor(h.club)}">${h.club}</span></b><div class="muted small">${h.apps} jogos (${h.starts||h.apps} titular · ${h.subApps||0} entrando) · ${h.minutes||0} min · ${h.goals} gols · ${h.assists} assistências${h.titles?.length?' · 🏆 '+h.titles.join(', '):''}${h.awards?.length?' · 🥇 '+h.awards.join(', '):''}</div></div><span class="pill overall-pill-${overallCardTier(h.ovr).key}">${overallCardTier(h.ovr).name} · OVR ${h.ovr}</span></div>`).join('');
 $('marketInfo').innerHTML=(game.unemployed&&game.lastUnemployedCost?`<div class="notice warn">Despesas deste mês: <b>${formatCash(game.lastUnemployedCost.cost)}</b> · ${Math.round(game.lastUnemployedCost.rate*100)}% do último salário (${formatCash(game.lastUnemployedCost.referenceSalary)}). ${game.unemployedMonths<=3?'Primeiros 3 meses sem clube.':'Redução de padrão de vida aplicada.'}</div>`:'')+(game.offers.length?game.offers.map((o,i)=>`<div class="offer" style="margin:10px 0"><b class="club-offer-heading">${clubBadgeHTML(o.club)}<span style="color:${teamColor(o.club)}">${o.club}</span> · ${o.type==='renewal'?'Renovação de contrato':o.type==='loan'?'Empréstimo':'Transferência definitiva'}</b><div class="contract-grid"><div class="contract-cell"><b>${formatCash(o.salary)}</b><span>Salário mensal</span></div><div class="contract-cell"><b>${o.duration} anos</b><span>Duração</span></div><div class="contract-cell"><b>${formatCash(o.signingBonus)}</b><span>Luvas</span></div><div class="contract-cell"><b>${formatCash(o.appearanceBonus)}</b><span>Bônus por jogo</span></div><div class="contract-cell"><b>${formatCash(o.goalBonus)}</b><span>Bônus por gol</span></div></div><button class="secondary" onclick="acceptOffer(${i})">Aceitar proposta</button></div>`).join(''):'<p class="muted small">Nenhuma proposta chegou nesta temporada.</p>');
 $('careerChoices').innerHTML=game.seasonFinished?`${game.batchRemaining>0?`<button onclick="stayAtClub()">Permanecer · continuar ciclo (${game.batchRemaining} restante)</button>`:`<button onclick="stayAtClub(1)">Permanecer · avançar 1 temporada</button><button class="secondary" onclick="stayAtClub(2)">Permanecer · avançar 2 temporadas</button>`}<span class="muted small">Preferência inicial: ${game.advanceMode} temporada(s) por ciclo.</span>${game.player.age>=35?'<button class="danger" onclick="retire()">Aposentar-se</button>':''}`:'';
}

function participationProfile(age){
 const rows=[
  [16,.05,.15],[17,.15,.25],[18,.25,.30],[19,.35,.30],[20,.45,.30],
  [21,.52,.30],[22,.58,.29],[23,.68,.22],[24,.70,.20],[25,.72,.19],
  [26,.72,.19],[27,.70,.20],[28,.67,.22],[29,.64,.23],[30,.60,.25],
  [31,.55,.27],[32,.50,.28],[33,.45,.29],[34,.40,.30],[35,.35,.30],
  [36,.30,.30],[37,.25,.29],[38,.21,.27],[39,.17,.25],[40,.12,.20]
 ];
 const row=rows.find(x=>x[0]===Math.min(40,Math.max(16,age)))||rows[0];
 return {starter:row[1],substitute:row[2],unselected:1-row[1]-row[2]};
}
function determineMatchRole(){
 const p=game.player,c=CLUBS[game.clubIndex],base=participationProfile(p.age);
 const quality=Math.max(-.18,Math.min(.20,((p.ovr||58)-(c.base||60))*.009));
 const trust=((game.coachTrust||50)-50)*.002;
 const form=((game.performanceRanking||50)-50)*.0015;
 const fatigue=Math.max(-.10,Math.min(0,((p.energy||70)-65)*.002));
 let starter=Math.max(.02,Math.min(.92,base.starter+quality+trust+form+fatigue));
 let substitute=Math.max(.02,Math.min(.75,base.substitute-quality*.22));
 if(p.pos==='GOL'){substitute*=.18;starter=Math.min(.96,starter+base.substitute*.45)}
 const unselected=Math.max(.01,1-starter-substitute);
 const total=starter+substitute+unselected;
 starter/=total;substitute/=total;
 const roll=Math.random();
 if(roll<starter)return {role:'starter',label:'Titular',minutes:rand(68,90)};
 if(roll<starter+substitute){
  const entryChance=p.age<18?.32:p.age<21?.48:p.age<30?.62:p.age<36?.52:.38;
  if(Math.random()<entryChance)return {role:'substitute',label:'Entrou como reserva',minutes:rand(8,32)};
  return {role:'bench',label:'Ficou no banco',minutes:0};
 }
 return {role:'unselected',label:'Não relacionado',minutes:0};
}
function recordNonAppearance(role){
 const s=game.seasonStats;
 if(role==='unselected')s.notSelected=(s.notSelected||0)+1;
 else s.squad=(s.squad||0)+1;
 game.lastParticipation=role==='unselected'?'Não relacionado':'Ficou no banco';
 game.seasonNotice=game.lastParticipation+' nesta partida. Nenhum jogo foi contabilizado.';
 if((game.seasonFixtureIndex||0)>=(game.seasonPlan?.total||38)){finishSeason(true);return;}
 saveCareer();render();
 if(game.autoSimulating&&!game.seasonFinished)continueSeasonSimulation();
}
function playMatch(){
 if(!game.seasonChoiceDone){openSeasonChoiceModal();return}
 if((game.seasonFixtureIndex||0)>=(game.seasonPlan?.total||38)||game.seasonFinished||game.decisionPending||game.pendingMatch)return;
 const p=game.player,c=CLUBS[game.clubIndex],fixture=game.seasonPlan.fixtures[game.seasonFixtureIndex||0],op=CLUBS.find(x=>x.name===fixture.opponent)||CLUBS.filter(x=>x.name!==game.club)[0];
 const participation=determineMatchRole();
 game.seasonFixtureIndex=(game.seasonFixtureIndex||0)+1;
 if(fixture.date)setSimDate(new Date(fixture.date+'T12:00:00Z'));else setDateForFixture(game.seasonFixtureIndex,game.seasonPlan?.total||38);
 if(participation.role==='bench'||participation.role==='unselected'){recordNonAppearance(participation.role);return;}
 game.seasonStats[participation.role==='starter'?'starts':'subApps']=(game.seasonStats[participation.role==='starter'?'starts':'subApps']||0)+1;
 const form=rand(-12,13)/10,teamAdv=(c.base-op.base)/12;
 const baseRating=Math.max(4.8,Math.min(9.2,5.9+(p.ovr-50)*.025+form+teamAdv*.28+(p.energy-70)*.012+(p.mentality-55)*.008+rand(-6,6)/10+(game.effectMatches>0?game.performanceBoost:0)+(game.coachTrust-50)*.003));
 const isGoal=['ATA','PE','PD','MEI'].includes(p.pos),isMid=['MC','VOL'].includes(p.pos);
 let goals=isGoal?(Math.random()<Math.max(.08,.18+(p.ovr-50)*.008)?rand(1,2):0):isMid&&Math.random()<.17?1:0;
 let assists=(isGoal||isMid)&&Math.random()<.22?1:0;
 if(['ZAG','LE','LD'].includes(p.pos)&&Math.random()<.035)goals=1;if(p.pos==='GOL'&&Math.random()<.002)goals=1;
 // Participação direta em gols precisa ter peso claro na avaliação:
 // cada gol vale +0,90 e cada assistência +0,45, respeitando o teto de 10.
 const contributionBonus=goals*.90+assists*.45;
 const matchRating=Math.max(4.5,Math.min(10,baseRating+contributionBonus));
 let opponentGoals=rand(0,Math.max(1,Math.round(3-(c.base-op.base)/20)));
 if(matchRating>7.7)opponentGoals=Math.max(0,opponentGoals-1);
 const pending={opponent:op.name,competition:fixture.competition,date:`Jogo ${game.seasonFixtureIndex}`,rating:matchRating,goals,assists,opponentGoals,role:participation.label,minutes:participation.minutes};
 const events=[
  {title:'Pênalti marcado!',desc:'Você tem a chance de decidir.',options:[{label:'Bater colocado',skill:'Finalização',success:.72,good:'Pênalti convertido!',bad:'O goleiro defendeu.'},{label:'Bater forte',skill:'Força',success:.64,good:'Cobrança potente: gol!',bad:'A bola foi para fora.'},{label:'Tocar para um companheiro',skill:'Passe',success:.56,good:'Jogada ensaiada: gol!',bad:'O passe foi interceptado.'}]},
  {title:'Chance clara de gol!',desc:'Você recebeu livre na área.',options:[{label:'Finalizar',skill:'Finalização',success:.68,good:'Finalização certeira: gol!',bad:'Você desperdiçou a chance.'},{label:'Driblar o goleiro',skill:'Drible',success:.57,good:'Driblou e marcou!',bad:'O goleiro tomou a bola.'},{label:'Passar para o companheiro',skill:'Passe',success:.73,good:'Passe perfeito: assistência!',bad:'O passe saiu errado.'}]},
  {title:'Contra-ataque perigoso!',desc:'A defesa adversária está desorganizada.',options:[{label:'Conduzir em velocidade',skill:'Velocidade',success:.68,good:'Você venceu na corrida e criou perigo!',bad:'O defensor alcançou você.'},{label:'Enfiar um passe',skill:'Passe',success:.7,good:'Passe decisivo: assistência!',bad:'O passe foi interceptado.'},{label:'Segurar a bola',skill:'Controle de bola',success:.78,good:'Você protegeu a posse.',bad:'Perdeu a bola sob pressão.'}]},
  {title:'Falta na entrada da área!',desc:'Uma oportunidade de bola parada.',options:[{label:'Cobrar direto',skill:'Finalização',success:.52,good:'Cobrança perfeita: golaço!',bad:'A bola bateu na barreira.'},{label:'Cruzar na área',skill:'Passe',success:.69,good:'Cruzamento preciso: assistência!',bad:'O cruzamento foi afastado.'}]},
  {title:'Último lance: decisão defensiva',desc:'O adversário parte em velocidade.',options:[{label:'Dar o bote',skill:'Marcação',success:.68,good:'Desarme limpo: salvou a equipe!',bad:'Você foi driblado.'},{label:'Fechar espaço',skill:'Posicionamento',success:.78,good:'Leitura perfeita: ataque neutralizado.',bad:'O adversário encontrou espaço.'}]},
  {title:'Pressão da torcida',desc:'A arquibancada cobra uma resposta sua.',options:[{label:'Assumir a responsabilidade',skill:'Mentalidade',success:.72,good:'Você chamou o jogo e liderou a reação.',bad:'A pressão pesou e você errou.'},{label:'Jogar simples',skill:'Passe',success:.82,good:'Decisão segura, posse mantida.',bad:'Passe previsível interceptado.'},{label:'Evitar a bola',skill:'Posicionamento',success:.48,good:'Você se reposicionou e escapou da pressão.',bad:'Sumiu do jogo no momento decisivo.'}]},
  {title:'O treinador pede intensidade',desc:'A comissão quer mais entrega física.',options:[{label:'Aumentar a pressão',skill:'Resistência',success:.68,good:'Recuperação alta e contra-ataque criado.',bad:'Você perdeu energia e chegou atrasado.'},{label:'Dosar o esforço',skill:'Posicionamento',success:.84,good:'Boa leitura: economizou energia e fechou espaços.',bad:'A equipe sentiu falta de intensidade.'},{label:'Forçar jogada individual',skill:'Drible',success:.43,good:'Você rompeu a marcação.',bad:'Perdeu a bola e expôs a equipe.'}]},
  {title:'Espaço entre as linhas',desc:'Você recebe entre o meio e a defesa.',options:[{label:'Girar e avançar',skill:'Controle de bola',success:.66,good:'Giro perfeito e ataque perigoso.',bad:'Foi desarmado ao girar.'},{label:'Tocar de primeira',skill:'Passe',success:.83,good:'Tabela rápida desmontou a defesa.',bad:'O passe de primeira saiu errado.'},{label:'Proteger a posse',skill:'Força',success:.76,good:'Você sofreu a falta e ganhou terreno.',bad:'Perdeu a disputa física.'}]},
  {title:'Bola aérea na área',desc:'O cruzamento vem na sua direção.',options:[{label:'Atacar a primeira trave',skill:'Cabeceio',success:.64,good:'Cabeçada perigosa e gol!',bad:'Errou o tempo da bola.'},{label:'Desviar para trás',skill:'Cabeceio',success:.74,good:'Desvio inteligente gerou assistência.',bad:'A bola passou sem direção.'},{label:'Recuar para a sobra',skill:'Posicionamento',success:.86,good:'Você ganhou a segunda bola.',bad:'O adversário chegou primeiro.'}]},
  {title:'Cobrança de escanteio',desc:'Seu time tem uma chance na bola parada.',options:[{label:'Atacar a área',skill:'Cabeceio',success:.62,good:'Você subiu mais alto e marcou!',bad:'A marcação ganhou pelo alto.'},{label:'Ficar na sobra',skill:'Finalização',success:.76,good:'Rebateu para você: finalização certeira.',bad:'O chute saiu bloqueado.'},{label:'Fazer bloqueio legal',skill:'Força',success:.81,good:'Seu bloqueio liberou o companheiro.',bad:'Cometeu falta de ataque.'}]},
  {title:'Discussão com adversário',desc:'O rival tenta tirar você do sério.',options:[{label:'Manter a calma',skill:'Mentalidade',success:.88,good:'Você manteve o foco e ganhou a disputa.',bad:'A provocação afetou sua concentração.'},{label:'Responder com futebol',skill:'Drible',success:.70,good:'Drible limpo e jogada criada.',bad:'Tentou demais e perdeu a bola.'},{label:'Confrontar o rival',skill:'Força',success:.42,good:'Impôs presença e intimidou o marcador.',bad:'Recebeu advertência e perdeu o foco.'}]},
  {title:'Oportunidade de passe vertical',desc:'Um companheiro dispara nas costas da defesa.',options:[{label:'Enfiar a bola',skill:'Passe',success:.69,good:'Passe preciso deixou o companheiro na cara do gol.',bad:'Passe forte demais e posse perdida.'},{label:'Inverter o lado',skill:'Visão de jogo',success:.82,good:'Inversão encontrou espaço livre.',bad:'A bola foi interceptada.'},{label:'Conduzir mais um pouco',skill:'Controle de bola',success:.73,good:'Você atraiu a marcação e abriu espaço.',bad:'Demorou e ficou sem opção.'}]},
  {title:'Marcação dobrada',desc:'Dois adversários cercam você perto da lateral.',options:[{label:'Driblar os dois',skill:'Drible',success:.49,good:'Você escapou da pressão com categoria.',bad:'Foi desarmado na tentativa.'},{label:'Proteger e sofrer falta',skill:'Força',success:.79,good:'Ganhou a falta e aliviou a pressão.',bad:'Perdeu a posse na disputa.'},{label:'Tocar para trás',skill:'Passe',success:.89,good:'Saída segura manteve o controle.',bad:'Passe curto colocou a equipe em perigo.'}]},
  {title:'Chance de finalização de fora',desc:'A defesa recua e deixa espaço na entrada da área.',options:[{label:'Chutar colocado',skill:'Finalização',success:.56,good:'Chute colocado no canto: golaço!',bad:'O goleiro defendeu com segurança.'},{label:'Bater com força',skill:'Força',success:.48,good:'Bomba indefensável: gol!',bad:'A bola subiu demais.'},{label:'Acionar o ponta',skill:'Passe',success:.78,good:'Passe abriu a defesa e gerou assistência.',bad:'O companheiro estava impedido.'}]},
  {title:'Cobertura defensiva',desc:'Seu lateral foi vencido e você precisa fechar o espaço.',options:[{label:'Cobrir por dentro',skill:'Posicionamento',success:.86,good:'Cobertura perfeita impediu a finalização.',bad:'Abriu espaço nas costas.'},{label:'Dar o bote',skill:'Marcação',success:.66,good:'Desarme preciso recuperou a bola.',bad:'Foi superado no drible.'},{label:'Acompanhar até a linha',skill:'Velocidade',success:.77,good:'Você acompanhou e bloqueou o cruzamento.',bad:'Chegou atrasado.'}]},
  {title:'Transição após recuperar a bola',desc:'Você recupera a posse com o rival desorganizado.',options:[{label:'Lançar rápido',skill:'Passe',success:.67,good:'Lançamento iniciou um contra-ataque decisivo.',bad:'A bola foi direto para o adversário.'},{label:'Conduzir alguns metros',skill:'Velocidade',success:.78,good:'Você avançou e ganhou território.',bad:'Foi pressionado e perdeu a posse.'},{label:'Reorganizar o time',skill:'Mentalidade',success:.88,good:'A equipe se organizou e manteve a posse.',bad:'O adversário recuperou a formação.'}]},
  {title:'Falta tática do adversário',desc:'Você sofre uma falta e pode acelerar a cobrança.',options:[{label:'Cobrar rápido',skill:'Mentalidade',success:.73,good:'Cobrança rápida pegou a defesa aberta.',bad:'A equipe não estava preparada.'},{label:'Preparar jogada ensaiada',skill:'Passe',success:.81,good:'Jogada ensaiada criou chance clara.',bad:'A defesa leu a jogada.'},{label:'Buscar a falta novamente',skill:'Drible',success:.57,good:'Você ganhou outra falta em zona perigosa.',bad:'O árbitro mandou seguir.'}]},
  {title:'Últimos minutos e vantagem mínima',desc:'Seu time vence por um gol e precisa administrar.',options:[{label:'Segurar a bola no ataque',skill:'Controle de bola',success:.82,good:'Você protegeu a posse e gastou o tempo.',bad:'Perdeu a bola e gerou contra-ataque.'},{label:'Ajudar na recomposição',skill:'Resistência',success:.87,good:'Você fechou o espaço e protegeu a vantagem.',bad:'Chegou atrasado na cobertura.'},{label:'Buscar o segundo gol',skill:'Finalização',success:.51,good:'Você ampliou a vantagem!',bad:'Finalização precipitada devolveu a posse.'}]},
  {title:'Decisão no um contra um',desc:'Você fica frente a frente com o marcador.',options:[{label:'Cortar para dentro',skill:'Drible',success:.67,good:'Corte seco deixou o rival para trás.',bad:'O marcador antecipou o movimento.'},{label:'Explorar a linha de fundo',skill:'Velocidade',success:.75,good:'Você ganhou na velocidade e cruzou.',bad:'A bola saiu pela linha lateral.'},{label:'Tocar e passar',skill:'Passe',success:.84,good:'Tabela rápida abriu a defesa.',bad:'O companheiro não entendeu a jogada.'}]},
  {title:'Rebote na entrada da área',desc:'A defesa afasta parcialmente e a bola sobra para você.',options:[{label:'Finalizar de primeira',skill:'Finalização',success:.55,good:'Chute de primeira encontrou a rede!',bad:'A bola saiu sem direção.'},{label:'Dominar e escolher o canto',skill:'Controle de bola',success:.77,good:'Domínio orientado e finalização precisa.',bad:'O marcador bloqueou o chute.'},{label:'Tocar para o lado',skill:'Passe',success:.82,good:'Passe encontrou companheiro livre para marcar.',bad:'Passe interceptado na entrada da área.'}]},
  {title:'Passe recebido de costas',desc:'Você recebe pressionado e precisa decidir rapidamente.',options:[{label:'Girar sobre o marcador',skill:'Controle de bola',success:.5,good:'Você girou e encontrou espaço para avançar.',bad:'O marcador antecipou o giro.'},{label:'Tocar de primeira',skill:'Passe',success:.5,good:'A tabela rápida manteve o ataque vivo.',bad:'O passe saiu no tempo errado.'}]},
  {title:'Cruzamento fechado',desc:'A bola vem fechada na direção da pequena área.',options:[{label:'Atacar a bola',skill:'Cabeceio',success:.5,good:'Você desviou e marcou!',bad:'Errou o tempo do salto.'},{label:'Deixar passar',skill:'Posicionamento',success:.5,good:'A bola atravessou e encontrou um companheiro livre.',bad:'A defesa interceptou antes da chegada.'}]},
  {title:'Disputa pela segunda bola',desc:'A sobra cai perto de você no meio-campo.',options:[{label:'Chegar primeiro',skill:'Resistência',success:.5,good:'Você ganhou a disputa e recuperou a posse.',bad:'Chegou atrasado e perdeu a dividida.'},{label:'Dominar e organizar',skill:'Controle de bola',success:.5,good:'Você dominou e iniciou uma nova jogada.',bad:'O domínio escapou e o rival recuperou.'}]},
  {title:'Bola nas costas da defesa',desc:'Um lançamento encontra você em velocidade.',options:[{label:'Atacar o espaço',skill:'Velocidade',success:.5,good:'Você venceu a corrida e criou uma grande chance.',bad:'O zagueiro conseguiu fazer a cobertura.'},{label:'Esperar o passe',skill:'Posicionamento',success:.5,good:'Você controlou o espaço e recebeu em condição favorável.',bad:'Ficou preso na linha de impedimento.'}]},
  {title:'Pressão na saída de bola',desc:'O adversário tenta sair jogando sob pressão.',options:[{label:'Pressionar o zagueiro',skill:'Resistência',success:.5,good:'Você forçou o erro e recuperou a bola.',bad:'A pressão foi quebrada com um passe.'},{label:'Fechar a linha de passe',skill:'Marcação',success:.5,good:'Você interceptou a saída e retomou a posse.',bad:'O rival encontrou um companheiro livre.'}]},
  {title:'Cobrança de lateral no ataque',desc:'Seu time tem um lateral próximo à área.',options:[{label:'Atacar a área',skill:'Cabeceio',success:.5,good:'Você ganhou pelo alto e criou perigo.',bad:'A marcação afastou a bola.'},{label:'Oferecer opção curta',skill:'Passe',success:.5,good:'A jogada curta manteve a posse e avançou o time.',bad:'O adversário antecipou o passe.'}]},
  {title:'Recepção na ponta',desc:'Você recebe aberto com espaço para avançar.',options:[{label:'Partir para cima',skill:'Drible',success:.5,good:'Você passou pelo marcador e criou vantagem.',bad:'O defensor tomou a bola.'},{label:'Cruzar de primeira',skill:'Passe',success:.5,good:'O cruzamento encontrou um companheiro em boa posição.',bad:'O cruzamento foi bloqueado.'}]},
  {title:'Finalização com pouco ângulo',desc:'Você chega à área pela lateral e tem pouco espaço.',options:[{label:'Chutar cruzado',skill:'Finalização',success:.5,good:'A bola entrou no canto: gol!',bad:'O goleiro fechou o ângulo.'},{label:'Tocar para trás',skill:'Passe',success:.5,good:'O passe encontrou um companheiro livre para finalizar.',bad:'O passe foi interceptado.'}]},
  {title:'Bola dividida no meio',desc:'O jogo fica truncado e a bola está em disputa.',options:[{label:'Usar o corpo',skill:'Força',success:.5,good:'Você protegeu a bola e sofreu a falta.',bad:'O adversário ganhou no contato.'},{label:'Antecipar o passe',skill:'Marcação',success:.5,good:'Você leu a jogada e recuperou a posse.',bad:'O rival tocou antes da chegada.'}]},
  {title:'Cobertura em profundidade',desc:'Um atacante adversário dispara entre os defensores.',options:[{label:'Acompanhar a corrida',skill:'Velocidade',success:.5,good:'Você fechou o espaço e impediu a finalização.',bad:'O atacante ganhou na velocidade.'},{label:'Fazer a linha de impedimento',skill:'Posicionamento',success:.5,good:'A linha funcionou e o ataque foi neutralizado.',bad:'A linha ficou desorganizada.'}]},
  {title:'Tabela na entrada da área',desc:'Um companheiro se aproxima para uma tabela curta.',options:[{label:'Devolver de primeira',skill:'Passe',success:.5,good:'A tabela abriu a defesa e gerou uma chance clara.',bad:'A devolução saiu imprecisa.'},{label:'Conduzir para atrair a marcação',skill:'Controle de bola',success:.5,good:'Você atraiu dois marcadores e abriu espaço.',bad:'A marcação cercou e desarmou você.'}]},
  {title:'Bola sob pressão na intermediária',desc:'Você recebe com um adversário chegando por trás.',options:[{label:'Proteger até sofrer a falta',skill:'Força',success:.5,good:'Você protegeu a posse e ganhou a falta.',bad:'Perdeu a bola na disputa física.'},{label:'Fazer o passe vertical',skill:'Visão de jogo',success:.5,good:'O passe rompeu a primeira linha de marcação.',bad:'O passe foi interceptado.'}]},
  {title:'Recuo para o goleiro',desc:'A equipe precisa reiniciar a jogada com segurança.',options:[{label:'Orientar a saída',skill:'Mentalidade',success:.5,good:'Você organizou a equipe e a saída foi limpa.',bad:'A pressão adversária provocou erro.'},{label:'Tentar o passe longo',skill:'Passe',success:.5,good:'O lançamento encontrou o companheiro no campo ofensivo.',bad:'A bola ficou com o adversário.'}]},
  {title:'Disputa aérea no meio',desc:'Uma bola longa vem na sua direção.',options:[{label:'Atacar pelo alto',skill:'Cabeceio',success:.5,good:'Você venceu a disputa e manteve a posse.',bad:'O adversário ganhou pelo alto.'},{label:'Preparar a sobra',skill:'Posicionamento',success:.5,good:'Você recolheu a segunda bola e iniciou o ataque.',bad:'O rival chegou primeiro à sobra.'}]},
  {title:'Falta lateral defensiva',desc:'O adversário prepara uma bola levantada na área.',options:[{label:'Organizar a barreira',skill:'Mentalidade',success:.5,good:'A equipe se posicionou bem e afastou o perigo.',bad:'A marcação ficou desorganizada.'},{label:'Marcar o principal cabeceador',skill:'Marcação',success:.5,good:'Você neutralizou a referência aérea.',bad:'O atacante ganhou o espaço.'}]},
  {title:'Infiltração pelo corredor central',desc:'Você percebe um espaço entre os volantes adversários.',options:[{label:'Acelerar a infiltração',skill:'Velocidade',success:.5,good:'Você apareceu livre e marcou!',bad:'A defesa fechou o corredor.'},{label:'Receber entrelinhas',skill:'Controle de bola',success:.5,good:'Você dominou orientado e criou uma chance.',bad:'O domínio permitiu a interceptação.'}]},
  {title:'Chute após rebote do goleiro',desc:'O goleiro espalma e a bola sobra na área.',options:[{label:'Finalizar de primeira',skill:'Finalização',success:.5,good:'Você aproveitou o rebote e marcou!',bad:'O chute saiu em cima do goleiro.'},{label:'Tentar dominar',skill:'Controle de bola',success:.5,good:'Você dominou e finalizou com espaço.',bad:'O defensor chegou antes do domínio.'}]},
  {title:'Adversário tenta cavar falta',desc:'O rival procura contato para interromper seu avanço.',options:[{label:'Manter-se em pé',skill:'Equilíbrio',success:.5,good:'Você escapou do contato e seguiu com a bola.',bad:'Você perdeu o equilíbrio e a posse.'},{label:'Proteger a bola',skill:'Força',success:.5,good:'Você protegeu a jogada e ganhou a falta.',bad:'O árbitro mandou o jogo seguir.'}]},
  {title:'Passe para ultrapassagem do lateral',desc:'Seu lateral passa em velocidade pelo corredor.',options:[{label:'Acionar a ultrapassagem',skill:'Passe',success:.5,good:'O passe encontrou o lateral livre para cruzar.',bad:'O passe saiu forte demais.'},{label:'Prender o marcador',skill:'Controle de bola',success:.5,good:'Você segurou a bola e abriu o corredor.',bad:'O marcador conseguiu desarmar você.'}]},
  {title:'Recomposição após perda',desc:'Seu time perde a bola e o rival inicia a transição.',options:[{label:'Voltar em velocidade',skill:'Resistência',success:.5,good:'Você recompôs e bloqueou o contra-ataque.',bad:'Chegou atrasado e deixou espaço.'},{label:'Fechar o passe central',skill:'Posicionamento',success:.5,good:'Você fechou a linha e atrasou a jogada.',bad:'O adversário encontrou um passe por dentro.'}]},
  {title:'Bola esticada na linha de fundo',desc:'Você alcança a bola perto da linha de fundo.',options:[{label:'Cruzar rasteiro',skill:'Passe',success:.5,good:'O cruzamento rasteiro encontrou um companheiro para marcar.',bad:'A defesa cortou o cruzamento.'},{label:'Tentar o corte para dentro',skill:'Drible',success:.5,good:'Você cortou o marcador e finalizou com perigo.',bad:'O defensor bloqueou o corte.'}]},
  {title:'Chute de primeira na meia-lua',desc:'A bola sobra na entrada da área após um corte parcial.',options:[{label:'Bater de primeira',skill:'Finalização',success:.5,good:'Chute preciso: golaço!',bad:'A finalização saiu sem direção.'},{label:'Amortecer e ajeitar',skill:'Controle de bola',success:.5,good:'Você ajeitou e encontrou um passe decisivo.',bad:'O marcador pressionou e roubou a bola.'}]},
  {title:'Cobertura do companheiro',desc:'Um colega sai para pressionar e deixa espaço atrás.',options:[{label:'Cobrir imediatamente',skill:'Posicionamento',success:.5,good:'Você fechou o espaço e evitou o avanço rival.',bad:'O adversário explorou o espaço deixado.'},{label:'Orientar a linha defensiva',skill:'Mentalidade',success:.5,good:'A defesa se reorganizou e recuperou a posição.',bad:'A comunicação não foi suficiente.'}]},
  {title:'Disputa física na área',desc:'Você briga por posição antes de um cruzamento.',options:[{label:'Ganhar posição no corpo',skill:'Força',success:.5,good:'Você ganhou a frente e cabeceou com perigo.',bad:'O defensor impediu seu movimento.'},{label:'Atacar o espaço livre',skill:'Posicionamento',success:.5,good:'Você apareceu livre e finalizou para gol!',bad:'A bola passou antes da sua chegada.'}]},
  {title:'Passe de segurança sob pressão',desc:'Você está cercado e precisa evitar a perda da posse.',options:[{label:'Tocar para trás',skill:'Passe',success:.5,good:'O passe seguro manteve a posse da equipe.',bad:'O passe foi interceptado.'},{label:'Girar e sair jogando',skill:'Controle de bola',success:.5,good:'Você escapou da pressão com um bom domínio.',bad:'O adversário tomou a bola.'}]},
  {title:'Bola longa para o pivô',desc:'Um companheiro procura você com um lançamento direto.',options:[{label:'Fazer o pivô',skill:'Força',success:.5,good:'Você protegeu e escorou para a chegada do companheiro.',bad:'O zagueiro ganhou a disputa.'},{label:'Atacar a profundidade',skill:'Velocidade',success:.5,good:'Você atacou o espaço e ficou em condição de marcar.',bad:'O passe ficou longo demais.'}]},
  {title:'Corte de cruzamento',desc:'Um cruzamento perigoso atravessa a área defensiva.',options:[{label:'Antecipar na primeira trave',skill:'Marcação',success:.5,good:'Você cortou o cruzamento e afastou o perigo.',bad:'O atacante chegou antes.'},{label:'Proteger a segunda trave',skill:'Posicionamento',success:.5,good:'Você fechou a segunda trave e evitou a finalização.',bad:'A bola passou às suas costas.'}]},
  {title:'Pressão após escanteio afastado',desc:'A defesa afasta o escanteio, mas a bola continua no ataque.',options:[{label:'Recuperar a sobra',skill:'Marcação',success:.5,good:'Você recuperou a segunda bola e manteve a pressão.',bad:'O rival saiu em contra-ataque.'},{label:'Recomeçar a jogada',skill:'Passe',success:.5,good:'Você circulou a bola e encontrou espaço para novo cruzamento.',bad:'O passe foi interceptado.'}]},
  {title:'Arrancada em campo aberto',desc:'Você recebe com campo livre à frente.',options:[{label:'Conduzir em velocidade',skill:'Velocidade',success:.5,good:'Você avançou e criou uma oportunidade clara.',bad:'A bola escapou no domínio.'},{label:'Esperar apoio',skill:'Mentalidade',success:.5,good:'Você esperou o momento certo e conectou o ataque.',bad:'O adversário recompôs a defesa.'}]},
  {title:'Última bola antes do intervalo',desc:'A equipe tem uma chance de construir antes do apito.',options:[{label:'Acelerar a jogada',skill:'Mentalidade',success:.5,good:'Você criou perigo no último ataque.',bad:'A pressa resultou em erro.'},{label:'Valorizar a posse',skill:'Controle de bola',success:.5,good:'Você manteve a posse e evitou um contra-ataque.',bad:'O passe lateral foi interceptado.'}]}

 ];
 if(!Array.isArray(game.usedMatchEvents))game.usedMatchEvents=[];
 if(!Array.isArray(game.matchEventHistory))game.matchEventHistory=[];
 if(!Number.isFinite(game.seasonMatchEventCount))game.seasonMatchEventCount=0;
 const previousSeasonEvents=(game.matchEventHistory||[]).filter(x=>(game.season-(x.season||game.season))===1).map(x=>x.title);
 const remainingEvents=events.filter(ev=>!previousSeasonEvents.includes(ev.title)&&!game.usedMatchEvents.includes(ev.title));
 const eventChance=Math.min(.62,.28+(p.mentality||50)/300+(game.performanceRanking||50)/500);
 if(game.seasonMatchEventCount<2&&remainingEvents.length&&Math.random()<Math.min(.78,eventChance+.12)){
  const ev=remainingEvents[rand(0,remainingEvents.length-1)];
  game.usedMatchEvents.push(ev.title);
  game.matchEventHistory.push({season:game.season,title:ev.title});
  game.matchEventHistory=game.matchEventHistory.filter(x=>game.season-(x.season||game.season)<2);
  game.seasonMatchEventCount++;
  game.pendingMatch=pending;game.pendingMatchEvent=ev;
  const eventOptions=ev.options.slice(0,2);game.pendingMatchEvent.options=eventOptions;const options=eventOptions.map((o,i)=>`<button class="modal-choice" onclick="resolveMatchEvent(${i})"><b>${o.label}</b><small>${o.skill}</small></button>`).join('');
  game.decisionPending=true;
  const simNote=game.autoSimulating?' A simulação da temporada ficará pausada até sua decisão.':'';
  openGameModal('MOMENTO DECISIVO',ev.title,ev.desc+' Adversário: equipe adversária.'+simNote,options);
  return;
 }
 finalizeMatch(pending,{message:''});
}

function matchPositiveOutcomeChance(){
 const age=Number(game?.player?.age)||16;
 if(age>=33)return .40;
 const ovr=Number(game?.player?.ovr)||58;
 if(ovr<=65)return .50;
 if(ovr<=74)return .60;
 if(ovr<=92)return .70;
 return .80;
}
function seasonEvolutionOutcome(){
 const age=Number(game?.player?.age)||16;
 let success, gain;
 if(age<=22){
  success=Math.random()<.60;gain=3;
 }else if(age<=32){
  success=Math.random()<.50;gain=2;
 }else{
  success=Math.random()<.40;gain=1;
 }
 // Toda escolha malsucedida na abertura da temporada reduz de 1 a 3 pontos de OVR,
 // independentemente da idade. O limite mínimo continua sendo respeitado por applyOverallDelta.
 return {success,delta:success?gain:-rand(1,3)};
}

function resolveMatchEvent(optionIndex){
 const m=game.pendingMatch,ev=game.pendingMatchEvent,p=game.player;if(!m||!ev||game.matchEventRolling)return;
 const o=ev.options[optionIndex];if(!o)return;
 game.matchEventRolling=true;
 $('modalContent').innerHTML=`<div class="season-draw"><div id="seasonDrawGreen" class="season-draw-card green"><b>POSITIVO</b><strong>Jogada bem-sucedida</strong></div><div id="seasonDrawRed" class="season-draw-card red"><b>NEGATIVO</b><strong>Jogada malsucedida</strong></div></div><p class="modal-note">${esc(o.label)} · resultado do sorteio.</p>`;
 let active='green';
 const interval=setInterval(()=>{active=active==='green'?'red':'green';$('seasonDrawGreen')?.classList.toggle('active',active==='green');$('seasonDrawRed')?.classList.toggle('active',active==='red')},110);
 setTimeout(()=>{
  clearInterval(interval);
  const success=Math.random()<matchPositiveOutcomeChance();
  let goal=0,assist=0;
  if(success){
   if(/gol|marcou|golaço|convertido/i.test(o.good))goal=1;
   if(/assistência/i.test(o.good))assist=1;
   m.rating=Math.min(10,m.rating+.55);m.goals+=goal;m.assists+=assist;
   game.coachTrust=Math.min(100,(game.coachTrust||50)+2);
  }else{
   m.rating=Math.max(4.5,m.rating-.65);game.coachTrust=Math.max(0,(game.coachTrust||50)-2);
  }
  game.performanceRanking=Math.max(0,Math.min(100,(game.performanceRanking||50)+(success?3:-4)));
  p.morale=Math.max(0,Math.min(100,(p.morale||60)+(success?4:-4)));
  game.pendingMatch=null;game.pendingMatchEvent=null;game.decisionPending=true;game.matchEventRolling=false;
  const resultMessage=`${success?'SUCESSO':'FALHOU'} · ${success?o.good:o.bad}`;
  const resultHtml=`<div class="modal-contract"><h3 style="color:${success?'#36c878':'#ff5b5b'}">${success?'JOGADA POSITIVA!':'JOGADA NEGATIVA!'}</h3><p>${esc(resultMessage)}</p><p>Impacto na nota: ${success?'+0,55':'-0,65'}</p><button class="primary" onclick="closeEventResult()">Continuar para o próximo lance</button></div>`;
  game.lastEventResult={success,message:resultMessage,probability:50};
  finalizeMatch(m,{message:resultMessage});
  openGameModal('DESFECHO DA JOGADA',success?'A jogada deu certo':'A jogada não saiu como esperado','Resultado do lance. Confira o resultado e avance quando quiser.',resultHtml);
  if(game.autoSimulating)game.resumeSimulationAfterResult=true;
 },1900);
}
function closeEventResult(){
 $('gameModal').style.display='none';document.body.style.overflow='';
 game.decisionPending=false;
 const resume=!!game.resumeSimulationAfterResult;
 game.resumeSimulationAfterResult=false;
 saveCareer();render();
 if(game.offFieldEventPending){game.decisionPending=true;const ev=game.offFieldEventPending;const options=OFF_FIELD_OPTIONS.map((o,i)=>`<button class="modal-choice" onclick="resolveOffFieldEvent(${i})"><b>${o.label}</b><small>Escolha uma abordagem · impacto possível no overall</small></button>`).join('');openGameModal(ev.area.toUpperCase(),ev.title,ev.desc+' Escolha como agir.',options);return}
 if(resume&&game.autoSimulating&&!game.seasonFinished)continueSeasonSimulation();
}
function finalizeMatch(m,eventResult){
 const p=game.player;
 m.score=`${m.goals+rand(0,1)}–${m.opponentGoals}`;
 game.matches.unshift(m);game.seasonStats.apps++;game.seasonStats.minutes=(game.seasonStats.minutes||0)+(m.minutes||90);game.seasonStats.goals+=m.goals;game.seasonStats.assists+=m.assists;game.seasonStats.rating+=m.rating;p.apps++;p.goals+=m.goals;p.assists+=m.assists;
 const boost=m.rating>=7.8?1:m.rating<5.5?-1:0;
 p.energy=Math.max(25,p.energy-rand(2,5));p.ovr=Math.max(overallFloor(p.age),Math.min(99,calculateOverall(game.attrs,p.pos)));
 p.value=playerMarketValue(p,CLUBS[game.clubIndex],Math.max(0,(game.contract||game.season)-game.season));
 if(Math.random()<.012*(game.injuryRisk||1)+(p.energy<35?.018:0)){p.injuries++;p.energy=Math.max(20,p.energy-12);game.seasonNotice='Uma lesão foi registrada. O desgaste físico pode reduzir suas próximas atuações.'}
 p.energy=Math.min(100,p.energy+2);if(game.effectMatches>0)game.effectMatches--;
 game.history[game.history.length-1]={season:game.season,age:p.age,club:game.club,apps:game.seasonStats.apps,starts:game.seasonStats.starts||0,subApps:game.seasonStats.subApps||0,minutes:game.seasonStats.minutes||0,goals:game.seasonStats.goals,assists:game.seasonStats.assists,ovr:p.ovr};
 if(eventResult?.message)game.seasonNotice=eventResult.message;
 const offFieldShown=false;
 if(!offFieldShown&&(game.seasonFixtureIndex||0)>=(game.seasonPlan?.total||38))finishSeason(true);
 saveCareer();render();
 if(game.autoSimulating&&!game.seasonFinished&&!game.pendingMatch&&!game.decisionPending)continueSeasonSimulation();
}

function openGameModal(eyebrow,title,description,html){
 $('modalEyebrow').textContent=eyebrow;$('modalTitle').textContent=title;$('modalDescription').textContent=description||'';$('modalContent').innerHTML=html||'';$('gameModal').style.display='flex';document.body.style.overflow='hidden';
}
function closeGameModal(){
 if(game?.decisionPending||game?.transferWindowOpen)return;
 $('gameModal').style.display='none';document.body.style.overflow='';
}
const CAREER_STORE_ITEMS=[{"id":"academia_particular","name":"Montar academia particular","desc":"Equipamentos de musculação e acompanhamento de força","price":180000,"effect":{"overall":3}},{"id":"centro_recuperacao","name":"Centro de recuperação muscular","desc":"Crioterapia, fisioterapia e recuperação avançada","price":220000,"effect":{"overall":5}},{"id":"tecnologia_chuteira","name":"Chuteiras tecnológicas","desc":"Equipamento personalizado para explosão e velocidade","price":95000,"effect":{"overall":4}},{"id":"nutricao_elite","name":"Plano nutricional de elite","desc":"Nutricionista e alimentação esportiva por uma temporada","price":80000,"effect":{"overall":3}},{"id":"analise_video","name":"Laboratório de análise de desempenho","desc":"Análise individual de movimentos e decisões","price":125000,"effect":{"overall":4}},{"id":"treinador_finalizacao","name":"Treinador particular de finalização","desc":"Sessões extras de finalização","price":110000,"effect":{"overall":4}},{"id":"treinador_drible","name":"Especialista em dribles","desc":"Treinamento técnico individual","price":110000,"effect":{"overall":4}},{"id":"treinador_passe","name":"Mentoria de passe e construção","desc":"Aprimoramento de passe e visão","price":105000,"effect":{"overall":4}},{"id":"treino_forca","name":"Centro de preparação física","desc":"Programa de força e potência","price":150000,"effect":{"overall":5}},{"id":"biomecanica","name":"Avaliação biomecânica completa","desc":"Correção de movimentos e eficiência corporal","price":90000,"effect":{"overall":3}},{"id":"psicologo","name":"Psicólogo esportivo particular","desc":"Trabalho de concentração e controle emocional","price":85000,"effect":{"overall":3}},{"id":"curso_lideranca","name":"Curso de liderança esportiva","desc":"Desenvolvimento de liderança e leitura de jogo","price":70000,"effect":{"overall":3}},{"id":"idioma","name":"Curso intensivo de idiomas","desc":"Comunicação e adaptação em clubes estrangeiros","price":65000,"effect":{"overall":2}},{"id":"caridade","name":"Doação a instituição de caridade","desc":"Ação social com impacto positivo na confiança","price":50000,"effect":{"overall":1}},{"id":"projeto_social","name":"Criar projeto social esportivo","desc":"Incentivo ao esporte em comunidades","price":95000,"effect":{"overall":1}},{"id":"escolinha","name":"Fundar escolinha de futebol","desc":"Projeto de formação de jovens atletas","price":160000,"effect":{"overall":3}},{"id":"quadra","name":"Reformar campo comunitário","desc":"Apoio à infraestrutura esportiva local","price":120000,"effect":{"overall":1}},{"id":"fundacao","name":"Apoiar fundação de inclusão","desc":"Ação social de longo prazo","price":75000,"effect":{"overall":4}},{"id":"fisioterapia","name":"Pacote de fisioterapia preventiva","desc":"Prevenção e cuidado muscular","price":90000,"effect":{"overall":4}},{"id":"pilates","name":"Estúdio de mobilidade e pilates","desc":"Mobilidade, equilíbrio e prevenção","price":70000,"effect":{"overall":3}},{"id":"velocidade","name":"Treinamento de velocidade","desc":"Programa de aceleração e arranque","price":130000,"effect":{"overall":5}},{"id":"impulsao","name":"Treinamento de impulsão","desc":"Potência e impulsão para disputas aéreas","price":105000,"effect":{"overall":4}},{"id":"visao","name":"Treinador de leitura tática","desc":"Leitura de espaços e antecipação","price":115000,"effect":{"overall":4}},{"id":"marcacao","name":"Especialista defensivo","desc":"Técnicas de marcação e desarme","price":100000,"effect":{"overall":4}},{"id":"dominio","name":"Treino avançado de domínio","desc":"Primeiro toque e controle orientado","price":100000,"effect":{"overall":4}},{"id":"bola_parada","name":"Especialista em bola parada","desc":"Cobranças e jogadas ensaiadas","price":90000,"effect":{"overall":2}},{"id":"equipamento","name":"Kit esportivo profissional","desc":"Materiais de treino personalizados","price":60000,"effect":{"overall":2}},{"id":"sono","name":"Programa de sono e recuperação","desc":"Consultoria de sono para atletas","price":55000,"effect":{"overall":2}},{"id":"coach","name":"Mentor de carreira","desc":"Planejamento de carreira e decisões","price":125000,"effect":{"overall":1}},{"id":"laboratorio","name":"Laboratório de performance","desc":"Monitoramento de carga e evolução","price":175000,"effect":{"overall":2}},{"id":"academia_rede","name":"Acesso a centros de treinamento premium","desc":"Treinos em centros de alto rendimento","price":145000,"effect":{"overall":4}},{"id":"nutricao_cozinha","name":"Cozinha esportiva em casa","desc":"Estrutura alimentar personalizada","price":100000,"effect":{"overall":3}},{"id":"protecao","name":"Equipamentos de proteção personalizados","desc":"Prevenção de impactos e lesões","price":80000,"effect":{"overall":2}},{"id":"treino_pe","name":"Treino do pé não dominante","desc":"Aprimoramento técnico bilateral","price":90000,"effect":{"overall":3}},{"id":"curso_tatica","name":"Curso de análise tática","desc":"Estudo avançado do jogo","price":85000,"effect":{"overall":3}},{"id":"consultoria","name":"Consultoria de imagem profissional","desc":"Gestão de carreira e postura pública","price":115000,"effect":{"overall":3}},{"id":"familia","name":"Experiência de descanso com a família","desc":"Recuperação mental e equilíbrio pessoal","price":75000,"effect":{"overall":3}},{"id":"fundacao_bolsas","name":"Bolsas para jovens atletas","desc":"Financiar oportunidades para jovens talentos","price":140000,"effect":{"overall":2}},{"id":"centro_tecnico","name":"Centro técnico particular","desc":"Treino individual com estrutura completa","price":200000,"effect":{"overall":2}},{"id":"academia_funcional","name":"Equipamentos funcionais em casa","desc":"Treino funcional contínuo","price":90000,"effect":{"overall":3}}];
const SEASON_CHOICES=[{'name': 'Treino com personal trainer', 'kind': 'good', 'cost': 0}, {'name': 'Treino técnico extra', 'kind': 'good', 'cost': 0}, {'name': 'Treino de finalização', 'kind': 'good', 'cost': 0}, {'name': 'Treino de passe e visão', 'kind': 'good', 'cost': 0}, {'name': 'Treino de drible', 'kind': 'good', 'cost': 0}, {'name': 'Treino de velocidade', 'kind': 'good', 'cost': 0}, {'name': 'Treino de força', 'kind': 'good', 'cost': 0}, {'name': 'Treino de resistência', 'kind': 'good', 'cost': 0}, {'name': 'Treino funcional', 'kind': 'good', 'cost': 0}, {'name': 'Treino específico da posição', 'kind': 'good', 'cost': 0}, {'name': 'Contratar preparador físico', 'kind': 'good', 'cost': 1}, {'name': 'Contratar nutricionista', 'kind': 'good', 'cost': 1}, {'name': 'Acompanhamento fisiológico', 'kind': 'good', 'cost': 1}, {'name': 'Análise individual de desempenho', 'kind': 'good', 'cost': 1}, {'name': 'Treino com ex-jogador profissional', 'kind': 'good', 'cost': 1}, {'name': 'Aula de domínio de bola', 'kind': 'good', 'cost': 1}, {'name': 'Treino de tomada de decisão', 'kind': 'good', 'cost': 1}, {'name': 'Treino de bola parada', 'kind': 'good', 'cost': 1}, {'name': 'Treino de impulsão', 'kind': 'good', 'cost': 1}, {'name': 'Treino de coordenação', 'kind': 'good', 'cost': 1}, {'name': 'Rotina de sono disciplinada', 'kind': 'good', 'cost': 0}, {'name': 'Alimentação esportiva equilibrada', 'kind': 'good', 'cost': 0}, {'name': 'Meditação e concentração', 'kind': 'good', 'cost': 0}, {'name': 'Estudo tático de adversários', 'kind': 'good', 'cost': 0}, {'name': 'Treino de pé não dominante', 'kind': 'good', 'cost': 0}, {'name': 'Treino de posicionamento', 'kind': 'good', 'cost': 0}, {'name': 'Treino de recomposição defensiva', 'kind': 'good', 'cost': 0}, {'name': 'Treino de movimentação ofensiva', 'kind': 'good', 'cost': 0}, {'name': 'Recuperação muscular orientada', 'kind': 'good', 'cost': 1}, {'name': 'Prevenção de lesões', 'kind': 'good', 'cost': 1}, {'name': 'Festa antes de jogo importante', 'kind': 'bad', 'cost': 0}, {'name': 'Noitada frequente', 'kind': 'bad', 'cost': 0}, {'name': 'Excesso de bebidas', 'kind': 'bad', 'cost': 0}, {'name': 'Faltar ao treino', 'kind': 'bad', 'cost': 0}, {'name': 'Chegar atrasado repetidamente', 'kind': 'bad', 'cost': 0}, {'name': 'Discussão pública com treinador', 'kind': 'bad', 'cost': 0}, {'name': 'Desentendimento com companheiros', 'kind': 'bad', 'cost': 0}, {'name': 'Excesso de redes sociais', 'kind': 'bad', 'cost': 0}, {'name': 'Dormir pouco durante a semana', 'kind': 'bad', 'cost': 0}, {'name': 'Alimentação desregulada', 'kind': 'bad', 'cost': 0}, {'name': 'Treinar sem descanso', 'kind': 'bad', 'cost': 0}, {'name': 'Ignorar orientação médica', 'kind': 'bad', 'cost': 0}, {'name': 'Abandonar preparação física', 'kind': 'bad', 'cost': 0}, {'name': 'Excesso de confiança', 'kind': 'bad', 'cost': 0}, {'name': 'Descuido com recuperação', 'kind': 'bad', 'cost': 0}, {'name': 'Gastos impulsivos', 'kind': 'bad', 'cost': 0}, {'name': 'Polêmica na imprensa', 'kind': 'bad', 'cost': 0}, {'name': 'Reclamar publicamente da reserva', 'kind': 'bad', 'cost': 0}, {'name': 'Faltar a compromisso do clube', 'kind': 'bad', 'cost': 0}, {'name': 'Desrespeitar regras internas', 'kind': 'bad', 'cost': 0}, {'name': 'Mudar de empresário', 'kind': 'mixed', 'cost': 1}, {'name': 'Fazer curso de liderança', 'kind': 'good', 'cost': 1}, {'name': 'Participar de ação comunitária', 'kind': 'mixed', 'cost': 0}, {'name': 'Aprender novo idioma', 'kind': 'good', 'cost': 1}, {'name': 'Trabalhar com psicólogo esportivo', 'kind': 'good', 'cost': 1}, {'name': 'Fazer avaliação biomecânica', 'kind': 'good', 'cost': 1}, {'name': 'Aumentar carga de academia', 'kind': 'mixed', 'cost': 0}, {'name': 'Reduzir vida social na temporada', 'kind': 'good', 'cost': 0}, {'name': 'Pedir orientação a um veterano', 'kind': 'good', 'cost': 0}, {'name': 'Mudar rotina de treinos', 'kind': 'mixed', 'cost': 0}];

function careerStorePrice(item){
 const overall=Math.min(3,Number(item?.effect?.overall)||0);
 const share=overall===1?.40:overall===2?.60:overall===3?.80:1;
 const patrimony=Math.max(0,Number(game?.player?.money)||0);
 return {price:Math.round(patrimony*share),share};
}
function openCareerStore(){
 if(!game||game.seasonFinished||game.storeDoneThisSeason)return;
 // Power-ups ficam disponíveis somente nas temporadas 3, 6, 9, 12... da carreira.
 const careerStart=Number(game.careerStartSeason)||Number(game.history?.[0]?.season)||Number(game.season)||2026;
 const careerSeason=Math.max(1,Number(game.season)-careerStart+1);
 if(careerSeason%3!==0){game.storeDoneThisSeason=true;game.storeOptions=[];saveCareer();return;}
 // Overall máximo: investimentos deixam de ser oferecidos e a etapa é concluída automaticamente.
 if((Number(game.player?.ovr)||0)>=99){game.storeDoneThisSeason=true;game.decisionPending=false;game.storeOptions=[];saveCareer();render();return;}
 if(!Array.isArray(game.purchasedStoreItems))game.purchasedStoreItems=[];
 const available=CAREER_STORE_ITEMS.filter(x=>!game.purchasedStoreItems.includes(x.id));
 if(!available.length){game.storeDoneThisSeason=true;game.decisionPending=false;saveCareer();render();return;}
 let picks=(game.storeOptions||[]).map(id=>available.find(x=>x.id===id)).filter(Boolean).map(x=>({...x,effect:{...x.effect,overall:Math.min(3,Number(x.effect?.overall)||1)}}));
 while(picks.length<2&&picks.length<available.length){
  const source=available[rand(0,available.length-1)];
  const item={...source,effect:{...source.effect,overall:Math.min(3,Number(source.effect?.overall)||1)}};
  if(!picks.some(x=>x.id===item.id))picks.push(item);
 }
 game.storeOptions=picks.map(x=>x.id);
 game.decisionPending=true;
 const html=`<div class="modal-choice-grid">${picks.map((x,i)=>{const cost=careerStorePrice(x);return `<div class="modal-choice"><b>${esc(x.name)}</b><small>${esc(x.desc)}</small><span class="effect">Custo: ${formatCash(cost.price)} · ${Math.round(cost.share*100)}% do patrimônio · +${x.effect.overall} OVR</span><button onclick="buyCareerStoreItem(${i})" ${((game.player.money||0)<cost.price||cost.price<=0)?'disabled':''}>Comprar</button></div>`}).join('')}</div><div class="modal-note"><b>Preços por evolução</b><table style="width:100%;border-collapse:collapse;margin:8px 0;text-align:left"><thead><tr><th style="padding:5px;border-bottom:1px solid #46505e">Ganho de OVR</th><th style="padding:5px;border-bottom:1px solid #46505e">Custo do patrimônio</th></tr></thead><tbody>${[1,2,3].map(n=>`<tr><td style="padding:5px;border-bottom:1px solid #303946">+${n} OVR</td><td style="padding:5px;border-bottom:1px solid #303946">${n===1?40:n===2?60:80}%</td></tr>`).join('')}</tbody></table>Patrimônio disponível: <b>${formatCash(game.player.money||0)}</b>. Cada compra concede de +1 a +3 OVR. Você pode comprar apenas um item nesta temporada. Próxima oportunidade somente daqui a 3 temporadas.</div><button class="secondary" onclick="skipCareerStore()">Não comprar nesta temporada</button>`;
 openGameModal('INVESTIMENTOS NA CARREIRA','Como você vai investir seu dinheiro?',`Temporada ${game.season} · escolha uma das duas oportunidades disponíveis.`,html);
}
function buyCareerStoreItem(index){
 if(!game||game.storeDoneThisSeason)return;
 if((Number(game.player?.ovr)||0)>=99){alert('Você já atingiu o overall máximo (99). Não é possível comprar novos investimentos.');game.storeDoneThisSeason=true;game.decisionPending=false;$('gameModal').style.display='none';document.body.style.overflow='';saveCareer();render();return;}
 const id=game.storeOptions?.[index],item=CAREER_STORE_ITEMS.find(x=>x.id===id);
 if(!item||game.purchasedStoreItems?.includes(id))return;
 const currentOVR=Number(game.player?.ovr)||0;
 if(currentOVR>=99){alert('Overall máximo atingido.');return;}
 const effectiveGain=Math.min(3,Number(item.effect.overall)||0,99-currentOVR);
 if(effectiveGain<=0){alert('Este investimento não pode aumentar mais seu overall.');return;}
 const cost=careerStorePrice({...item,effect:{...item.effect,overall:effectiveGain}});
 if(cost.price<=0||(game.player.money||0)<cost.price){alert('Patrimônio insuficiente para esta compra.');return;}
 game.player.money-=cost.price;
 game.purchasedStoreItems=game.purchasedStoreItems||[];
 game.purchasedStoreItems.push(id);
 const gained=applyOverallToAttributes(effectiveGain);
 game.storePurchaseHistory=game.storePurchaseHistory||[];
 game.storePurchaseHistory.push({season:game.season,id:item.id,name:item.name,price:cost.price,patrimonyShare:cost.share,effect:{...item.effect,overall:gained}});
 game.storeDoneThisSeason=true;game.decisionPending=false;
 game.seasonNotice=`Investimento realizado: ${item.name}. Overall +${gained}; atributos ajustados automaticamente.`;
 $('gameModal').style.display='none';document.body.style.overflow='';
 saveCareer();render();
}
function skipCareerStore(){
 if(!game)return;
 game.storeDoneThisSeason=true;game.decisionPending=false;
 $('gameModal').style.display='none';document.body.style.overflow='';
 saveCareer();render();
}

function choiceArea(item){
 const n=(item?.name||'').toLowerCase();
 if(/fam|filho|casa|companheir|tempo de qualidade/.test(n))return 'Família';
 if(/empres|agente|represent|patroc|imagem|carreira/.test(n))return 'Empresário';
 if(/invest|gasto|dinheiro|financeir|imobili/.test(n))return 'Vida financeira';
 if(/festa|noitada|bebida|rede social|polêmica|vida social|curso|comunitária|idioma/.test(n))return 'Vida fora dos campos';
 return 'Treinamento';
}
function openSeasonChoiceModal(){
 if(!game||game.seasonFinished||game.seasonChoiceDone)return;
 if(!Array.isArray(game.usedSeasonChoices))game.usedSeasonChoices=[];
 const available=SEASON_CHOICES.filter(x=>!game.usedSeasonChoices.includes(x.name));
 const pool=available.length>=2?available:SEASON_CHOICES.slice();
 const first=pool[rand(0,pool.length-1)];
 const secondPool=pool.filter(x=>x.name!==first.name&&choiceArea(x)!==choiceArea(first));
 const second=secondPool.length?secondPool[rand(0,secondPool.length-1)]:pool.filter(x=>x.name!==first.name)[rand(0,Math.max(0,pool.filter(x=>x.name!==first.name).length-1))];
 const selected=[first,second].filter(Boolean);
 game.availableSeasonChoices=selected.map(x=>x.name);
 const html='<div class="modal-choice-grid">'+selected.map((item,i)=>`<button class="modal-choice" onclick="applySeasonChoice(${i})"><b>${item.name}</b><small>${choiceArea(item)} · decisão que pode influenciar sua temporada.</small><span class="effect">Resultado positivo ou negativo</span></button>`).join('')+'</div><div class="modal-note">Escolha uma das duas decisões. O sorteio será totalmente aleatório: verde para evolução ou vermelho para queda. As decisões de evolução acontecem somente no início da temporada.</div>';
 openGameModal('PLANEJAMENTO DA TEMPORADA','Qual decisão vai orientar sua temporada?',`Idade: ${game.player.age} anos · Clube: ${game.club} · Overall: ${game.player.ovr}.`,html);
}
function weightedOutcome(odds){
 const n=Math.random()*100;let sum=0;
 for(const o of odds){sum+=o.p;if(n<sum)return o}
 return odds[odds.length-1];
}
function applySeasonChoice(index){
 if(!game||game.seasonChoiceDone||game.seasonChoiceRolling)return;
 const name=game.availableSeasonChoices?.[index],item=SEASON_CHOICES.find(x=>x.name===name);
 if(!item)return;
 game.seasonChoiceRolling=true;
 const content=$('modalContent');
 content.innerHTML=`<div class="season-draw"><div id="seasonDrawGreen" class="season-draw-card green"><b>POSITIVO</b><strong>+1 a +3 OVR</strong></div><div id="seasonDrawRed" class="season-draw-card red"><b>NEGATIVO</b><strong>-1 a -3 OVR</strong></div></div><p class="modal-note">Sorteando o impacto de: <b>${esc(item.name)}</b></p>`;
 let tick=0,active='green';
 const interval=setInterval(()=>{active=active==='green'?'red':'green';$('seasonDrawGreen')?.classList.toggle('active',active==='green');$('seasonDrawRed')?.classList.toggle('active',active==='red');tick++},110);
 setTimeout(()=>{
  clearInterval(interval);
  const outcome=seasonEvolutionOutcome();const success=outcome.success;
  const delta=outcome.delta;
  const p=game.player,before=p.ovr,applied=applyOverallDelta(delta);
  if(success){p.energy=Math.max(25,p.energy-rand(1,5));p.mentality=Math.min(100,(p.mentality||50)+1);p.morale=Math.min(100,(p.morale||60)+3);game.coachTrust=Math.min(100,(game.coachTrust||50)+2)}
  else{p.morale=Math.max(0,(p.morale||60)-3);p.energy=Math.max(20,p.energy-rand(2,7));game.coachTrust=Math.max(0,(game.coachTrust||50)-2)}
  game.performanceBoost=success?.08:-.08;game.injuryRisk=1;game.effectMatches=game.seasonPlan?.total||38;
  game.usedSeasonChoices.push(item.name);
  const area=choiceArea(item),title=`${item.name}: ${success?'resultado positivo':'resultado negativo'}. Overall ${before} → ${p.ovr}.`;
  game.lifeChoices=game.lifeChoices||[];game.lifeChoices.push({season:game.season,age:p.age,choice:item.name,area,title,overall:p.ovr,delta:applied,probability:50});
  game.seasonNotice=title;game.decisionPending=true;game.seasonChoiceDone=true;game.seasonChoiceRolling=false;
  const color=success?'#36c878':'#ff5b5b';
  const html=`<div class="modal-contract"><h3 style="color:${color}">${success?'RESULTADO POSITIVO':'RESULTADO NEGATIVO'}</h3><p>${esc(item.name)} · ${area}</p><p>Overall: ${before} → ${p.ovr} (${applied>0?'+':''}${applied})</p><button class="primary" onclick="closeChoiceResult()">Continuar temporada</button></div>`;
  openGameModal('SORTEIO DA TEMPORADA',success?'A decisão trouxe evolução':'A decisão teve consequência negativa',`Resultado do sorteio: ${success?'verde':'vermelho'}.`,html);
  saveCareer();render();
 },2100);
}
function closeChoiceResult(){
 $('gameModal').style.display='none';document.body.style.overflow='';
 game.decisionPending=false;saveCareer();render();openCareerStore();
}
function continueSeasonToMarket(){
 if(!game||!game.seasonFinished||!game.seasonReviewPending)return;
 game.seasonReviewPending=false;
 game.transferWindowOpen=true;
 saveCareer();render();tab('market');
 openTransferModal();
}
function closeAwardsAndOpenMarket(){
 $('gameModal').style.display='none';document.body.style.overflow='';
 openTransferModal();
}
function openTransferModal(){
 if(!game||!game.seasonFinished)return;
 const p=game.player,loan=game.loan,primary=game.primaryContract||{club:game.club,endYear:game.contract};
 let html='';
 if(loan){
  const canRenew=(loan.renewals||0)<1 && game.season<primary.endYear && game.season+1<=primary.endYear;
  html+=`<div class="modal-note">Você está emprestado ao <b>${loan.loanClub||game.club}</b>. O vínculo principal continua sendo com <b>${primary.club}</b> até ${primary.endYear}. O empréstimo atual termina após esta temporada.</div>`;
  if(canRenew){
   html+=`<div class="modal-contract"><h3>Renovar empréstimo por mais uma temporada</h3><p>O vínculo principal continua inalterado. Esta é a única renovação permitida para este empréstimo.</p><div class="actions"><button onclick="renewLoan()">Renovar empréstimo</button><button class="secondary" onclick="rejectLoanAndReturn()">Recusar renovação e voltar ao clube principal</button></div></div>`;
  }else{
   html+=`<div class="modal-contract"><h3>Fim do empréstimo</h3><p>O jogador retorna ao clube principal. Não há outra renovação disponível.</p><button onclick="rejectLoanAndReturn()">Voltar ao ${primary.club}</button></div>`;
  }
 }else{
  const eligibleLoans=(game.offers||[]).filter(o=>o.type==='loan');
  const eligibleTransfers=(game.offers||[]).filter(o=>o.type==='sale'||o.type==='renewal');
  if(eligibleLoans.length){
   html+='<h3>Propostas de empréstimo · 1 temporada</h3>'+eligibleLoans.map((o,i)=>`<div class="modal-contract"><h3 style="color:${teamColor(o.club)}">${o.club}</h3><p>Empréstimo por uma temporada · salário mensal ${formatCash(o.salary)} · clube principal: ${primary.club} até ${primary.endYear}.</p><div class="actions"><button onclick="acceptOffer(${game.offers.indexOf(o)})">Aceitar empréstimo</button><button class="secondary" onclick="rejectLoanOffer(${game.offers.indexOf(o)})">Rejeitar</button></div></div>`).join('');
  }
  if(eligibleTransfers.length){
   html+='<h3>Transferências definitivas · contrato encerrado</h3>'+eligibleTransfers.map(o=>`<div class="modal-contract"><h3 class="club-offer-heading" style="color:${teamColor(o.club)}">${clubBadgeHTML(o.club)}<span>${o.club}</span></h3><p>Contrato: ${o.duration} temporadas · salário ${formatCash(o.salary)}/mês · luvas ${formatCash(o.signingBonus)}.</p><div class="actions"><button onclick="acceptOffer(${game.offers.indexOf(o)})">Assinar transferência</button></div></div>`).join('');
  }
  if(!eligibleLoans.length&&!eligibleTransfers.length)html+='<div class="modal-note">Não há propostas nesta janela. Você pode permanecer no clube.</div>';
  if(game.contract>game.season)html+=`<div class="modal-note">Seu contrato com ${primary.club} vai até ${primary.endYear}. Uma transferência definitiva ainda não é permitida.</div>`;
  html+='<div class="actions"><button class="modal-primary" onclick="rejectAllOffersAndStay()">'+(game.season>=primary.endYear?'Rejeitar propostas e ficar sem clube':'Rejeitar propostas e permanecer no clube')+'</button></div>';
 }
 openGameModal('MERCADO DA BOLA','Escolha o próximo capítulo da carreira',`Contrato principal: ${primary.club} · válido até ${primary.endYear}.`,html);
}
function rejectLoanOffer(index){
 if(!game?.offers?.[index])return;
 game.offers.splice(index,1);saveCareer();openTransferModal();render();
}
function rejectAllOffersAndStay(count){
 if(game.loan){rejectLoanAndReturn();return}
 const primary=game.primaryContract||{club:game.club,endYear:game.contract};
 if(game.season>=primary.endYear){
  game.lastSalary=Number(game.player.salary)||Number(game.contractTerms?.salary)||0;game.player.lastSalary=game.lastSalary;game.unemployedMonths=0;game.unemployed=true;game.club='Sem clube';game.offers=[];game.transferWindowOpen=false;
  game.loan=null;game.player.salary=0;game.contract=null;game.primaryContract={club:'Sem clube',clubIndex:game.clubIndex,startYear:game.season+1,endYear:game.season,terms:{}};
  game.simDate=game.simDate||`${game.season}-12-31`;
  $('gameModal').style.display='none';document.body.style.overflow='';
  saveCareer();render();tab('market');return;
 }
 game.offers=[];game.transferWindowOpen=false;$('gameModal').style.display='none';document.body.style.overflow='';
 if(count)game.batchRemaining=count;else if(!game.batchRemaining)game.batchRemaining=game.advanceMode||1;
 saveCareer();render();tab('market');
 if(game.pendingAwardsPopup?.length){
  const awardsHtml=game.pendingAwardsPopup.join('');
  game.pendingAwardsPopup=[];
  openGameModal('NOITE DE PREMIAÇÃO','Conquistas do jogador e do clube',`Clube: ${game.club} · Overall: ${game.player.ovr}`,awardsHtml);
 }advanceAfterWindow();
}
function renewLoan(){
 const l=game.loan,primary=game.primaryContract||{endYear:game.contract};
 if(!l||(l.renewals||0)>=1||game.season>=primary.endYear||game.season+1>primary.endYear){alert('Este empréstimo não pode ser renovado.');return}
 l.renewals=(l.renewals||0)+1;l.loanEndSeason=game.season+1;l.returnAfter=game.season+2;
 game.transferWindowOpen=false;game.offers=[];$('gameModal').style.display='none';document.body.style.overflow='';
 game.club=l.loanClub||game.club;game.clubIndex=CLUBS.findIndex(c=>c.name===game.club);game.player.salary=l.loanSalary||game.player.salary;
 advanceAfterWindow();saveCareer();render();tab('season');
}
function rejectLoanAndReturn(){
 returnFromLoan();game.offers=[];game.transferWindowOpen=false;$('gameModal').style.display='none';document.body.style.overflow='';
 advanceAfterWindow();saveCareer();render();tab('season');
}
function advanceAfterWindow(){
 if(!game.batchRemaining)game.batchRemaining=game.advanceMode||1;
 if(game.batchRemaining>0){game.batchRemaining--;startNextSeason()}
}
function agePeakForPosition(pos){
 return ({ATA:26,PE:26,PD:26,MEI:28,MC:28,VOL:28,ZAG:29,LE:27,LD:27,GOL:30})[pos]||27;
}
function applyAgeCurve(){
 const p=game.player,age=p.age;
 let delta=age>=33?-2:0;
 if(delta<0)applyOverallDelta(delta);
 // No automatic OVR increase at any age; from 33 onward the OVR drops exactly 2.
 p.ovr=Math.max(overallFloor(age),Math.min(99,calculateOverall(game.attrs,p.pos)));
 game.ageProgression={age,delta,declineChance:age>=33?100:0};
}
function applyDecision(choice){
 if(!game||game.seasonChoiceDone)return;
 const p=game.player,change=(key,n)=>game.attrs[key]=Math.max(25,Math.min(99,(game.attrs[key]||40)+n));
 let title='',boost=0,risk=1;
 if(choice==='training'){change('Controle de bola',2);change('Passe',1);change('Resistência',1);p.energy=Math.max(20,p.energy-18);boost=.25;risk=1.6;title='Treino individual intenso: evolução técnica, com desgaste elevado.'}
 if(choice==='personal'){const cost=Math.max(500,p.salary*.18);if((p.money||0)<cost){alert('Saldo insuficiente para contratar um personal trainer.');return}p.money-=cost;change('Velocidade',2);change('Força',2);change('Resistência',1);p.energy=Math.max(20,p.energy-12);boost=.2;risk=1.15;title='Personal trainer contratado: evolução física e custo financeiro.'}
 if(choice==='nutrition'){change('Resistência',2);change('Força',1);p.energy=Math.min(100,p.energy+12);p.discipline=Math.min(100,p.discipline+5);boost=.12;risk=.7;title='Acompanhamento nutricional: recuperação e consistência melhoradas.'}
 if(choice==='focus'){change('Posicionamento',2);change('Visão de jogo',2);p.mentality=Math.min(100,p.mentality+7);game.coachTrust=Math.min(100,game.coachTrust+5);boost=.28;risk=.85;title='Rotina de concentração: melhor leitura de jogo e confiança.'}
 if(choice==='party'){p.morale=Math.min(100,(p.morale||65)+12);p.energy=Math.max(20,p.energy-25);p.discipline=Math.max(0,p.discipline-9);game.coachTrust=Math.max(0,game.coachTrust-5);change('Resistência',-1);change('Posicionamento',-1);boost=-.22;risk=1.35;title='Noite de festa: moral sobe, mas disciplina, resistência, posicionamento e energia caem.'}
 if(choice==='recovery'){p.energy=Math.min(100,p.energy+28);change('Resistência',1);boost=.08;risk=.35;title='Descanso e recuperação: energia restaurada e risco físico reduzido.'}
 game.performanceBoost=boost;game.injuryRisk=risk;game.effectMatches=game.seasonPlan?.total||38;p.ovr=Math.max(58,Math.min(99,calculateOverall(game.attrs,p.pos)));
 game.lifeChoices.push({season:game.season,age:p.age,choice,title,overall:p.ovr});
 game.seasonNotice=title;game.decisionPending=true;game.seasonChoiceDone=true;
 const choicePositive=outcome.delta>0,choiceNegative=outcome.delta<0;
 const choiceStatus=choicePositive?'SUCESSO':choiceNegative?'FALHOU':'SEM ALTERAÇÃO';
 const choiceColor=choicePositive?'#36c878':choiceNegative?'#ff5b5b':'#ffffff';
 const choiceHtml=`<div class="modal-contract"><h3 style="color:${choiceColor}">${choiceStatus}</h3><p>${esc(item.name)} · ${esc(outcome.label)}</p><p>Overall: ${before} → ${p.ovr}</p><button class="primary" onclick="closeChoiceResult()">Continuar</button></div>`;
 openGameModal('RESULTADO DA ESCOLHA',choiceStatus,`Resultado da escolha concluído.`,choiceHtml);
 saveCareer();render();
}
function continueSeasonSimulation(){
 if(!game||!game.autoSimulating||game.seasonFinished||game.pendingMatch||game.decisionPending)return;
 if((game.seasonFixtureIndex||0)>=(game.seasonPlan?.total||38)){
  game.autoSimulating=false;game.decisionPending=false;saveCareer();render();tab('market');return;
 }
 setTimeout(()=>{
  if(!game||!game.autoSimulating||game.seasonFinished||game.pendingMatch||game.decisionPending)return;
  playMatch();
  if(game.autoSimulating&&!game.seasonFinished&&!game.pendingMatch&&!game.decisionPending)continueSeasonSimulation();
 },90);
}
function simulateSeason(){
 if(game.seasonFinished)return;
 if(!game.seasonChoiceDone){openSeasonChoiceModal();return}
 if(game.autoSimulating)return;
 const confirmHtml=`<div class="modal-note">A temporada será simulada automaticamente. A simulação poderá pausar para você decidir lances importantes, como pênaltis e chances claras.</div><div class="actions"><button class="modal-primary" onclick="confirmFullSeasonSimulation()">Simular temporada</button><button class="secondary" onclick="closeGameModal()">Cancelar</button></div>`;
 openGameModal('CENTRAL DA CARREIRA','Simular a temporada completa?', 'Você poderá acompanhar os resultados e participar dos momentos decisivos.', confirmHtml);
}
function confirmFullSeasonSimulation(){
 $('gameModal').style.display='none';document.body.style.overflow='';
 if(!game||game.seasonFinished||game.autoSimulating)return;
 game.autoSimulating=true;game.decisionPending=false;
 continueSeasonSimulation();
}

const INDIVIDUAL_AWARDS={
 field:['Melhor jogador da temporada','Bola de Ouro','The Best FIFA','Melhor jogador do campeonato','Seleção da temporada','Revelação da temporada','Melhor jovem jogador','Troféu Kopa','Prêmio Puskás','Melhor jogador do campeonato','Jogador do mês'],
 scorer:['Chuteira de Ouro','Artilheiro do campeonato','Artilheiro da temporada','Gerd Müller Trophy','Chuteira de Ouro'],
 creator:['Líder de assistências','Melhor garçom do campeonato'],
 goalkeeper:['Melhor goleiro da temporada','Troféu Yashin','Luva de Ouro','Melhor goleiro do campeonato','Goleiro da seleção da temporada'],
 defender:['Melhor defensor da temporada','Melhor zagueiro do campeonato','Defensor da temporada'],
 fairplay:['Prêmio Fair Play']
};
const CLUB_COMPETITIONS=[
'Campeonato Brasileiro Série A','Campeonato Brasileiro Série B','Copa do Brasil','Supercopa do Brasil','Campeonato Carioca','Campeonato Paulista','Campeonato Mineiro','Campeonato Gaúcho','Campeonato Paranaense',
'Premier League','FA Cup','EFL Cup','Community Shield','La Liga','Copa del Rey','Supercopa da Espanha','Bundesliga','DFB-Pokal','DFL-Supercup','Serie A','Coppa Italia','Supercoppa Italiana','Ligue 1','Coupe de France','Trophée des Champions','Liga Portugal','Taça de Portugal','Taça da Liga',
'UEFA Champions League','UEFA Europa League','UEFA Conference League','UEFA Super Cup','FIFA Intercontinental Cup','FIFA Club World Cup','Copa Libertadores','Copa Sudamericana','Recopa Sudamericana'
];
function awardSeasonHonors(){
 const p=game.player,s=game.seasonStats,avg=s.apps?s.rating/s.apps:0,c=CLUBS[game.clubIndex],honours=[];
 const comps=(game.seasonPlan.competitions||[]).map(x=>x.name);
 const titleChance=Math.min(.62,Math.max(.06,(c.base/100)*.35+(avg-6.5)*.07));
 if(Math.random()<titleChance){
  const competition=comps.length?comps[rand(0,comps.length-1)]:c.league;
  const title={year:game.season,name:competition,club:game.club,level:'club'};
  game.trophies.push(title);honours.push({type:'title',name:competition,detail:'Campeão com '+game.club});
 }
 if(s.apps>=Math.max(12,Math.round(game.seasonPlan.total*.45))){
  const pushAward=(name,detail)=>{const a={year:game.season,name,detail};game.careerAwards.push(a);honours.push({type:'award',...a})};
  if(avg>=7.65)pushAward('Melhor jogador da temporada',`Nota média ${avg.toFixed(2)} · ${game.club}`);
  if(avg>=8.15&&p.ovr>=82&&p.age>=22)pushAward('Bola de Ouro',`Temporada de elite · ${p.ovr} OVR · ${game.club}`);
  if(avg>=8.25&&p.ovr>=85&&p.age>=22)pushAward('The Best FIFA',`Desempenho mundial · ${game.club}`);
  if(p.age<=21&&avg>=7.0)pushAward('Troféu Kopa · Melhor jovem',`Destaque sub-21 · ${game.club}`);
  if(['ATA','PE','PD','MEI'].includes(p.pos)&&s.goals>=Math.max(10,Math.round(game.seasonPlan.total*.32))){
   pushAward('Artilheiro do campeonato',`${s.goals} gols · ${game.club}`);
   if(s.goals>=25)pushAward('Gerd Müller Trophy','Chuteira de Ouro',`${s.goals} gols na temporada`);
  }
  if(s.assists>=Math.max(9,Math.round(game.seasonPlan.total*.25)))pushAward('Líder de assistências',`${s.assists} assistências · ${game.club}`);
  if(p.pos==='GOL'&&avg>=7.5)pushAward('Troféu Yashin · Melhor goleiro',`Nota média ${avg.toFixed(2)} · ${game.club}`);
  if(['ZAG','LE','LD','VOL'].includes(p.pos)&&avg>=7.8)pushAward('Melhor defensor da temporada',`Nota média ${avg.toFixed(2)} · ${game.club}`);
  if(avg>=7.2&&s.apps>=25)pushAward('Seleção da temporada',`${game.club} · ${p.pos}`);
  if(avg>=8.1&&s.goals>=1&&Math.random()<.08)pushAward('Prêmio Puskás','Gol de destaque na temporada');
  if(p.discipline>=90&&avg>=7.3&&Math.random()<.08)pushAward('Prêmio Fair Play','Reconhecimento por conduta esportiva');
  if(['ATA','PE','PD','MEI'].includes(p.pos)&&s.goals>=Math.max(6,Math.round(game.seasonPlan.total*.2))&&avg>=7.0)pushAward('Melhor atacante da temporada',`${s.goals} gols · ${game.club}`);
  if(['MC','VOL','MEI'].includes(p.pos)&&s.assists>=Math.max(6,Math.round(game.seasonPlan.total*.18))&&avg>=7.0)pushAward('Melhor meio-campista da temporada',`${s.assists} assistências · ${game.club}`);
  if(p.pos==='GOL'&&s.apps>=20&&avg>=7.0)pushAward('Luva de Ouro',`Temporada de destaque · ${game.club}`);
  if(avg>=7.0&&s.apps>=20&&Math.random()<.12)pushAward('Jogador do mês',`Reconhecimento por regularidade · ${game.club}`);
 }
 return honours;
}
function simulateNationalTeam(){
 const p=game.player,s=game.seasonStats,avg=s.apps?s.rating/s.apps:6.2;
 const ns={apps:0,starts:0,subs:0,bench:0,minutes:0,goals:0,assists:0};
 // Convocação considera overall, idade, forma e reputação. Não exige ter atuado
 // pelo clube: um atleta sem minutos no clube ainda pode ser convocado.
 const formScore=s.apps?Math.max(-.8,Math.min(1.2,avg-6.4)):0;
 const participationFactor=s.apps?Math.min(1,s.apps/12):.45;
 const callupChance=Math.max(.01,Math.min(.88,
   .035+(p.ovr-58)*.022+formScore*.12+(p.age<=23?.07:0)
   +(game.coachTrust-50)*.0015+participationFactor*.12
 ));
 game.nationalCallup=Math.random()<callupChance;
 game.nationalSeasonStats=ns;
 if(!game.nationalCallup){
   game.nationalStats.lastCallupStatus='Não convocado';
   return {called:false,stats:ns,honors:[]};
 }
 const career=game.nationalStats;
 career.callups=(career.callups||0)+1;
 const squadGames=rand(2,6);
 for(let i=0;i<squadGames;i++){
   const selectionChance=Math.max(.12,Math.min(.94,.38+(p.ovr-60)*.018+(formScore*.10)));
   if(Math.random()>selectionChance){ns.bench++;continue;}
   // Convocado e relacionado não significa automaticamente que entrou em campo.
   const startsChance=Math.max(.18,Math.min(.82,.30+(p.ovr-65)*.012+(game.coachTrust-50)*.003));
   if(Math.random()<startsChance){
     ns.starts++;ns.apps++;ns.minutes+=rand(58,90);
   }else if(Math.random()<.78){
     ns.subs++;ns.apps++;ns.minutes+=rand(8,35);
   }else{
     ns.bench++;
   }
   if(ns.apps>0){
     const goalChance=['ATA','PE','PD','MEI'].includes(p.pos)
       ?Math.max(.08,Math.min(.48,.22+(p.ovr-65)*.006))
       :['MC','VOL'].includes(p.pos)?.10:.025;
     if(Math.random()<goalChance)ns.goals++;
     if(['ATA','PE','PD','MEI','MC'].includes(p.pos)&&Math.random()<.22)ns.assists++;
   }
 }
 // Career caps count only matches in which the player actually entered.
 career.apps=(career.apps||0)+ns.apps;
 career.starts=(career.starts||0)+ns.starts;
 career.subs=(career.subs||0)+ns.subs;
 career.bench=(career.bench||0)+ns.bench;
 career.minutes=(career.minutes||0)+ns.minutes;
 career.goals=(career.goals||0)+ns.goals;
 career.assists=(career.assists||0)+ns.assists;
 const nh=[];
 const nationalTourney=Math.random()<.22+(p.ovr>80?.12:0);
 if(nationalTourney&&Math.random()<.2){
  const southAmerica=['Brasil','Argentina','Uruguai','Chile','Colômbia','Peru','Paraguai','Bolívia','Equador','Venezuela'];
  const europe=['Portugal','Espanha','Inglaterra','Alemanha','França','Itália','Países Baixos','Bélgica','Escócia','Turquia'];
  const concacaf=['Estados Unidos','México','Canadá'];
  const nationalCompetition=southAmerica.includes(p.country)?'Copa América':europe.includes(p.country)?'Eurocopa':concacaf.includes(p.country)?'Copa Ouro':'Torneio internacional de seleções';
  const title={year:game.season,name:nationalCompetition,level:'national'};
  career.titles=(career.titles||0)+1;career.awards=career.awards||[];career.awards.push(title);
  nh.push({type:'national-title',name:title.name,detail:'Campeão pela seleção '+p.country});
 }
 if(ns.apps>=2&&avg>=7.8){
  const a={year:game.season,name:'Destaque da seleção nacional',detail:`${ns.apps} jogos · ${ns.goals} gols`};
  career.awards=career.awards||[];career.awards.push(a);nh.push({type:'national-award',...a});
 }
 career.history=career.history||[];
 career.history.push({year:game.season,...ns,callup:true,squadGames});
 career.lastCallupStatus=ns.apps?'Convocado e utilizado':'Convocado, mas não entrou em campo';
 return {called:true,stats:ns,honors:nh};
}

const OFF_FIELD_EVENTS=[
 {title:'Plano de treino personalizado',area:'Treino',desc:'O preparador oferece três rotinas para sua evolução.'},
 {title:'Conversa com o empresário',area:'Empresário',desc:'Seu agente apresenta caminhos para a próxima fase da carreira.'},
 {title:'Convite para investimento',area:'Investimentos',desc:'Uma oportunidade financeira exige avaliar risco e retorno.'},
 {title:'Mudança no ambiente do clube',area:'Clube',desc:'O vestiário passa por mudanças e sua postura pode influenciar o grupo.'},
 {title:'Acompanhamento familiar',area:'Família',desc:'Sua família pede mais presença durante a temporada.'},
 {title:'Proposta de patrocínio pessoal',area:'Empresário',desc:'Uma marca procura você para uma campanha.'},
 {title:'Recuperação física extra',area:'Treino',desc:'A comissão sugere ajustar sua rotina de recuperação.'},
 {title:'Investimento em educação financeira',area:'Investimentos',desc:'Um consultor apresenta um plano para organizar seu patrimônio.'},
 {title:'Liderança no elenco',area:'Clube',desc:'Jogadores mais jovens procuram sua orientação.'},
 {title:'Mudança de cidade da família',area:'Família',desc:'Uma decisão familiar pode afetar sua rotina e concentração.'},
 {title:'Treino técnico individual',area:'Treino',desc:'Você pode focar em uma habilidade específica.'},
 {title:'Reunião de carreira',area:'Empresário',desc:'Seu agente sugere decisões sobre imagem e futuro profissional.'},
 {title:'Oportunidade imobiliária',area:'Investimentos',desc:'Surge uma oportunidade de investimento com risco variável.'},
 {title:'Crise no vestiário',area:'Clube',desc:'Um conflito interno ameaça o ambiente da equipe.'},
 {title:'Tempo de qualidade',area:'Família',desc:'Você precisa equilibrar compromissos profissionais e pessoais.'}
];
const OFF_FIELD_OPTIONS=[
 {label:'Escolha positiva',kind:'good',base:78,delta:[1,2,3,4,5]},
 {label:'Escolha equilibrada',kind:'medium',base:62,delta:[-1,0,1,2,3]},
 {label:'Escolha arriscada',kind:'bad',base:43,delta:[-5,-3,-2,-1,1]}
];
function maybeTriggerOffFieldEvent(){
 if(!game||game.seasonFinished||game.offFieldEventPending)return false;
 if(!Array.isArray(game.offFieldEventHistory))game.offFieldEventHistory=[];
 if(!Array.isArray(game.offFieldEventUsedThisSeason))game.offFieldEventUsedThisSeason=[];
 const total=game.seasonPlan?.total||38,idx=game.seasonFixtureIndex||0;
 const milestones=[.25,.55,.82].map(x=>Math.max(1,Math.round(total*x)));
 const slot=milestones.findIndex((m,i)=>idx>=m&&!game.offFieldEventUsedThisSeason.includes(i));
 if(slot<0||game.offFieldEventUsedThisSeason.length>=3)return false;
 const recent=game.offFieldEventHistory.filter(x=>game.season-(x.season||game.season)<5).map(x=>x.title);
 let pool=OFF_FIELD_EVENTS.filter(x=>!recent.includes(x.title));
 if(!pool.length){game.offFieldEventHistory=[];pool=OFF_FIELD_EVENTS.slice()}
 const ev=pool[rand(0,pool.length-1)];
 game.offFieldEventUsedThisSeason.push(slot);
 game.offFieldEventHistory.push({season:game.season,title:ev.title,slot});
 game.offFieldEventHistory=game.offFieldEventHistory.filter(x=>game.season-(x.season||game.season)<5);
 game.offFieldEventPending={...ev,slot};
 game.decisionPending=true;
 if(ev.area==='Treino'){
  const options=`<div class="training-draw-options"><div id="trainingPositive" class="training-draw-card positive"><b>POSITIVO</b><strong>+3 a +5 OVR</strong><small>Treino bem-sucedido</small></div><div id="trainingNegative" class="training-draw-card negative"><b>NEGATIVO</b><strong>-1 a -3 OVR</strong><small>Treino abaixo do esperado</small></div></div><button class="primary training-draw-button" onclick="startTrainingDraw()">🎲 Sortear resultado</button>`;
  openGameModal(ev.area.toUpperCase(),ev.title,ev.desc+' O resultado será definido por sorteio: positivo ou negativo.',options);
 }else{
  const options=OFF_FIELD_OPTIONS.map((o,i)=>`<button class="modal-choice" onclick="resolveOffFieldEvent(${i})"><b>${o.label}</b><small>Escolha uma abordagem · impacto possível no overall</small></button>`).join('');
  openGameModal(ev.area.toUpperCase(),ev.title,ev.desc+' Escolha como agir. Esta situação aparece no mesmo ponto da temporada, jogando partida a partida ou simulando tudo.',options);
 }
 saveCareer();
 return true;
}
function startTrainingDraw(){
 const ev=game?.offFieldEventPending,p=game?.player;
 if(!ev||!p||ev.area!=='Treino'||game.trainingDrawRunning)return;
 game.trainingDrawRunning=true;
 const positive=$('trainingPositive'),negative=$('trainingNegative'),button=document.querySelector('.training-draw-button');
 if(button){button.disabled=true;button.textContent='Sorteando...'}
 let tick=0,active='positive';
 const interval=setInterval(()=>{
  active=active==='positive'?'negative':'positive';
  if(positive)positive.classList.toggle('active',active==='positive');
  if(negative)negative.classList.toggle('active',active==='negative');
  tick++;
 },115);
 setTimeout(()=>{
  clearInterval(interval);
  const success=Math.random()<.5;
  const delta=success?rand(3,5):-rand(1,3);
  if(positive)positive.classList.toggle('active',success);
  if(negative)negative.classList.toggle('active',!success);
  const before=p.ovr,applied=applyOverallDelta(delta);
  p.morale=Math.max(0,Math.min(100,(p.morale||60)+(success?5:-5)));
  p.energy=Math.max(20,(p.energy||70)-rand(2,6));
  if(success)game.coachTrust=Math.min(100,(game.coachTrust||50)+2);
  else game.coachTrust=Math.max(0,(game.coachTrust||50)-2);
  const record={season:game.season,age:p.age,title:ev.title,area:ev.area,choice:success?'Resultado positivo':'Resultado negativo',success,probability:50,delta:applied,before,after:p.ovr};
  game.offFieldChoices=game.offFieldChoices||[];game.offFieldChoices.push(record);
  game.offFieldEventPending=null;game.decisionPending=true;game.trainingDrawRunning=false;
  game.seasonNotice=`${ev.title}: ${success?'resultado positivo':'resultado negativo'} (${applied>0?'+':''}${applied} OVR).`;
  const result=`<div class="modal-contract"><h3 style="color:${success?'#36c878':'#ff5b5b'}">${success?'POSITIVO!':'NEGATIVO!'}</h3><p>${esc(ev.title)}</p><p>${success?'O treino rendeu acima do esperado.':'O treino não saiu como esperado.'}</p><p>Overall: ${before} → ${p.ovr} (${applied>0?'+':''}${applied})</p><button class="primary" onclick="closeOffFieldResult()">Continuar temporada</button></div>`;
  game.offFieldResultPending=true;
  openGameModal('SORTEIO DO TREINO',success?'Treino bem-sucedido!':'Treino com resultado negativo',`Resultado sorteado: ${success?'positivo':'negativo'}.`,result);
  saveCareer();render();
 },2300);
}
function resolveOffFieldEvent(index){
 const ev=game?.offFieldEventPending,p=game?.player;if(!ev||!p)return;
 const option=OFF_FIELD_OPTIONS[index];if(!option)return;
 const skillBonus=index===0?Math.min(8,((p.discipline||50)-50)*.18):index===1?Math.min(6,((p.mentality||50)-50)*.12):0;
 const probability=Math.max(15,Math.min(92,option.base+skillBonus+(p.age>=33&&index===0?-5:0)));
 const success=Math.random()*100<probability;
 const possible=option.delta;
 let delta=success?possible[rand(0,possible.length-1)]:index===0?-1:index===1?-2:-5;
 if(!success&&index===2)delta=possible[rand(0,possible.length-1)];
 const before=p.ovr;
 const applied=applyOverallDelta(delta);
 if(applied>0){p.morale=Math.min(100,(p.morale||60)+5);p.energy=Math.max(25,(p.energy||70)-rand(1,5));game.coachTrust=Math.min(100,(game.coachTrust||50)+2)}
 else if(applied<0){p.morale=Math.max(0,(p.morale||60)-5);p.energy=Math.max(20,(p.energy||70)-rand(3,8));game.coachTrust=Math.max(0,(game.coachTrust||50)-2)}
 else p.energy=Math.min(100,(p.energy||70)+2);
 const record={season:game.season,age:p.age,title:ev.title,area:ev.area,choice:option.label,success,probability,delta:applied,before,after:p.ovr};
 game.offFieldChoices=game.offFieldChoices||[];game.offFieldChoices.push(record);
 game.offFieldEventPending=null;game.decisionPending=false;
 game.seasonNotice=`${ev.title}: ${option.label} · ${success?'sucesso':'falha'} (${applied>0?'+':''}${applied} OVR).`;
 const result=`<div class="modal-contract"><h3 style="color:${success?'#36c878':'#ff5b5b'}">${success?'SUCESSO':'NÃO DEU CERTO'}</h3><p>${esc(ev.title)} · ${esc(option.label)}</p><p>Overall: ${before} → ${p.ovr} (${applied>0?'+':''}${applied})</p><button class="primary" onclick="closeOffFieldResult()">Continuar temporada</button></div>`;
 game.decisionPending=true;game.offFieldResultPending=true;
 openGameModal('RESULTADO DA DECISÃO',success?'Boa escolha!':'A decisão teve consequência negativa',`Resultado da situação de ${ev.area.toLowerCase()}.`,result);
 saveCareer();render();
}
function closeOffFieldResult(){
 $('gameModal').style.display='none';document.body.style.overflow='';
 game.decisionPending=false;game.offFieldResultPending=false;
 saveCareer();render();
 if((game.seasonFixtureIndex||0)>=(game.seasonPlan?.total||38))finishSeason(true);
 else if(game.autoSimulating&&!game.seasonFinished)continueSeasonSimulation();
}

function finishSeason(auto=false){
 if(game.seasonFinished)return;
 if((game.seasonFixtureIndex||0)<(game.seasonPlan?.total||38)){alert('Ainda faltam partidas no calendário. Simule os jogos restantes antes de encerrar a temporada.');return;}
 game.seasonFinished=true;game.autoSimulating=false;game.transferWindowOpen=false;game.seasonReviewPending=true;setSimDate(new Date(Date.UTC(game.season,11,31,12)));
 let p=game.player,c=CLUBS[game.clubIndex],s=game.seasonStats,avg=s.apps?s.rating/s.apps:0;
 game.seasonHonors=awardSeasonHonors();
 const national=simulateNationalTeam();game.seasonHonors.push(...national.honors);
 const awardPopupItems=game.seasonHonors.map(h=>h.type==='title'
  ?`<div class="modal-contract"><h3>🏆 Campeão · ${esc(h.name)}</h3><p>${esc(h.detail||('Título conquistado com '+game.club))}</p></div>`
  :`<div class="modal-contract"><h3>🥇 Prêmio · ${esc(h.name)}</h3><p>${esc(h.detail||'Reconhecimento individual da temporada')}</p></div>`);
 game.pendingAwardsPopup=awardPopupItems;
 game.offers=[];
 const primary=game.primaryContract||{club:game.club,endYear:game.contract};
 if(game.loan&&game.season>=primary.endYear)returnFromLoan();
 c=CLUBS[game.clubIndex];
 if(game.loan){
  const l=game.loan;
  if((l.renewals||0)<1&&game.season<primary.endYear&&game.season+1<=primary.endYear){
   game.offers.push({type:'loanRenewal',club:l.loanClub||game.club,salary:l.loanSalary||p.salary,window:'Fim da temporada'});
  }
 }else{
  const remaining=primary.endYear-game.season;
  if(remaining>0){
   // Histórico evita repetir os mesmos destinos em janelas consecutivas.
   game.loanTargetHistory=game.loanTargetHistory||[];
   const recentLoanTargets=game.loanTargetHistory.slice(-8);
   const loanPool=CLUBS.filter(x=>x.name!==game.club
    &&x.base<=c.base+4&&x.base>=c.base-18
    &&!recentLoanTargets.includes(x.name));
   // Se o conjunto recente esgotar os destinos, libera o catálogo completo,
   // mantendo a exclusão do clube principal e a faixa esportiva.
   const fallbackPool=CLUBS.filter(x=>x.name!==game.club
    &&x.base<=c.base+4&&x.base>=c.base-18);
   const candidates=loanPool.length>=3?loanPool:fallbackPool;
   const ranked=candidates.map(x=>{
    const gap=Math.abs((x.base||60)-(p.ovr||60));
    const fit=Math.max(.15,1-gap/35);
    const variation=.45+Math.random()*.9;
    return {club:x,weight:fit*variation};
   }).sort((a,b)=>b.weight-a.weight);
   const loanTargets=ranked.slice(0,Math.min(3,ranked.length)).map(x=>x.club);
   loanTargets.forEach(x=>{
    const salary=Math.round((p.salary||0)*(.82+Math.random()*.16));
    game.offers.push({type:'loan',club:x.name,salary,base:x.base,duration:1,window:'Fim da temporada',parentClub:primary.club,parentContractEnd:primary.endYear});
   });
   game.loanTargetHistory=[...recentLoanTargets,...loanTargets.map(x=>x.name)].slice(-12);
  }else{
   const performanceScore=Math.max(0,Math.min(100,Math.round(
    (avg*10)*.42+(p.ovr||58)*.28+(Math.min(100,s.apps/(game.seasonPlan.total||38)*100))*.12+
    (s.goals*1.2+s.assists*.8)*.18
   )));
   game.performanceRanking=performanceScore;
   const veteran=p.age>35;
   const internationalEligible=true;
   const primeAge=p.age>=22&&p.age<=25;

   // Após os 35 anos, o mercado prioriza clubes de menor nível e equipes
   // que fizeram parte da trajetória do jogador. Elite só entra como exceção
   // quando foi o clube em que ele mais atuou.
   const careerClubApps={};
   (game.history||[]).forEach(h=>{
    if(h.club)careerClubApps[h.club]=(careerClubApps[h.club]||0)+(h.apps||0);
   });
   careerClubApps[primary.club]=(careerClubApps[primary.club]||0)+0;
   const mostPlayedClub=Object.entries(careerClubApps).sort((a,b)=>b[1]-a[1])[0]?.[0]||primary.club;
   let targets;
   if(veteran){
    const formerClubs=Object.keys(careerClubApps);
    targets=CLUBS.filter(x=>x.name!==primary.club&&(
      (x.country===p.country || (x.level||1)<=3 || (x.name===mostPlayedClub && careerClubApps[x.name]>0))
    )).filter(x=>x.base>=Math.max(35,(p.ovr||58)-32)&&x.base<=(p.ovr||58)+5)
     .map(x=>{
      const isFormer=formerClubs.includes(x.name);
      const returnBonus=isFormer?22:0;
      const interest=55+returnBonus-Math.abs((x.base||50)-(p.ovr||58))*1.5+rand(-10,10);
      return {...x,interest,international:x.country!==p.country,isFormer};
     }).sort((a,b)=>b.interest-a.interest);
   }else{
    const internationalChance=Math.min(.96,Math.max(.24,.24+(performanceScore/160)+(p.ovr-58)/115));
    targets=CLUBS.filter(x=>x.name!==primary.club
     &&x.base>=p.ovr-28&&x.base<=p.ovr+12)
     .map(x=>{
       const gap=Math.abs(x.base-p.ovr);
       const international=x.country!==p.country;
       const ageBoost=primeAge&&international?18:0;
       const interest=Math.max(0,100-gap*3)+(international?performanceScore*.12+ageBoost+6:0)+rand(-12,12);
       return {...x,interest,international};
     })
     .filter(x=>!x.international||Math.random()<internationalChance)
     .sort((a,b)=>b.interest-a.interest);
    if(primeAge&&!targets.some(x=>x.country!==p.country)){
     const foreign=CLUBS.filter(x=>x.name!==primary.club&&x.country!==p.country&&x.base>=p.ovr-24&&x.base<=p.ovr+10)
       .sort((a,b)=>Math.abs(a.base-p.ovr)-Math.abs(b.base-p.ovr))[0];
     if(foreign)targets.push(foreign);
    }
   }
   const targetCount=veteran?3:(performanceScore>=72?4:3);
   // Mantém o mercado nacional acessível mesmo após temporadas no exterior.
   // A nacionalidade (p.country) não deve ser confundida com o país do clube atual.
   const homeCountry=p.country||'Brasil';
   const homeTargets=targets.filter(x=>x.country===homeCountry);
   const foreignTargets=targets.filter(x=>x.country!==homeCountry);
   if(homeTargets.length){
    const homePick=homeTargets[0];
    targets=[homePick,...foreignTargets.filter(x=>x.name!==homePick.name).slice(0,targetCount-1)];
   }else{
    targets=foreignTargets.slice(0,targetCount);
   }
   targets=targets.slice(0,targetCount);
   game.clubInterestRanking=targets.map((x,i)=>({rank:i+1,club:x.name,country:x.country,score:Math.round(Math.max(0,x.interest))}));
   targets.forEach(x=>{const t=contractTerms(x,Math.round(avg*10),p.age);game.offers.push({type:'sale',club:x.name,...t,base:x.base,window:'Contrato encerrado',performanceScore})});

   const currentClubEligible=!veteran||(c&&((c.level||1)<=3||c.name===mostPlayedClub));
   if(currentClubEligible){
    const renewal=contractTerms(CLUBS[primary.clubIndex]||c,Math.round(avg*10),p.age);
    game.offers.push({type:'renewal',club:primary.club,...renewal,base:c.base,window:'Renovação com clube atual'});
   }
  }
 }
 if(avg<5.8&&p.discipline<35&&Math.random()<.35){const decay=['Resistência','Posicionamento','Controle de bola'][rand(0,2)];game.attrs[decay]=Math.max(25,game.attrs[decay]-1)}
 p.ovr=Math.max(overallFloor(p.age),Math.min(99,calculateOverall(game.attrs,p.pos)));
 const seasonPay=(p.salary||0)*12+(game.contractTerms?.appearanceBonus||0)*s.apps+(game.contractTerms?.goalBonus||0)*s.goals;
 const financeCountry=c?.country||p.country||'Brasil';const expenseRate=careerExpenseRate(financeCountry);const seasonExpenses=Math.round((p.salary||0)*12*expenseRate);
 const financeRecord={season:String(game.season),club:game.club,unemployed:false,months:12,salary:seasonPay,expenses:seasonExpenses,rate:expenseRate,breakdown:financeBreakdown(seasonExpenses)};
 game.financialHistory=game.financialHistory||[];game.financialHistory.push(financeRecord);
 p.money=(p.money||0)+seasonPay-seasonExpenses;p.value=playerMarketValue(p,CLUBS[game.clubIndex],Math.max(0,(game.contract||game.season)-game.season));
 const hist=game.history[game.history.length-1];
 Object.assign(hist,{season:game.season,age:p.age,club:game.club,apps:s.apps,goals:s.goals,assists:s.assists,averageRating:s.apps?Number(avg.toFixed(1)):null,ovr:p.ovr,titles:game.seasonHonors.filter(x=>x.type==='title').map(x=>x.name),awards:game.seasonHonors.filter(x=>x.type==='award').map(x=>x.name)});
 $('seasonNotice').textContent=`Temporada encerrada. Nota média: ${s.apps?avg.toFixed(1):'sem avaliação'}. ${national.called?'Você foi convocado para a seleção '+p.country+'.':'Não houve convocação para a seleção nesta temporada.'}`;
 saveCareer();render();tab('season');
 if(!game.financeShownSeasons)game.financeShownSeasons=[];if(!game.financeShownSeasons.includes(String(game.season))){game.financeShownSeasons.push(String(game.season));saveCareer();showFinanceStatement(financeRecord);}
 if(game.player.age>=40){alert('Você concluiu sua última temporada aos 40 anos. A carreira será encerrada.');retire();return}
 // Primeiro exibe a central da carreira completa. O mercado só abre
 // quando o jogador aciona o botão de continuação na aba Temporada.
 game.pendingAwardsPopup=[];
}
function acceptOffer(index){
 if(!game)return;
 const o=game.offers[index];if(!o)return;
 if(game.unemployed&&o.type==='freeAgent'){
  const club=CLUBS.find(x=>x.name===o.club);if(!club)return;
  game.club=club.name;game.clubIndex=CLUBS.indexOf(club);game.unemployed=false;game.unemployedMonths=0;game.lastSalary=o.salary;game.player.lastSalary=o.salary;game.player.salary=o.salary;game.contractTerms=o;game.contract=o.endYear;
  game.primaryContract={club:club.name,clubIndex:game.clubIndex,startYear:game.season,endYear:o.endYear,terms:{...o}};
  game.player.money=(game.player.money||0)+(o.signingBonus||0);game.clubYears=0;game.offers=[];game.seasonFinished=false;game.transferWindowOpen=false;
  const signingDate=game.simDate;newSeason();if(signingDate)setSimDate(new Date(signingDate+'T12:00:00Z'));game.seasonChoiceDone=true;game.decisionPending=false;game.autoSimulating=false;
  saveCareer();render();tab('season');alert('Contrato assinado com '+club.name+'. Você voltou a ter clube!');return;
 }
 if(!game.transferWindowOpen){alert('As negociações só podem ser concluídas na janela após a temporada.');return}
 const primary=game.primaryContract||{club:game.club,clubIndex:game.clubIndex,endYear:game.contract,terms:game.contractTerms};
 if(o.type==='loan'){
  if(game.loan){alert('Você já está emprestado. Utilize a opção de renovação do empréstimo.');return}
  if(game.season>=primary.endYear){alert('O contrato principal terminou. Agora só é possível negociar uma transferência definitiva ou renovar.');return}
  game.loan={parentClub:primary.club,parentIndex:primary.clubIndex,parentSalary:game.player.salary,parentContractEnd:primary.endYear,loanClub:o.club,loanSalary:o.salary,loanStartSeason:game.season+1,loanEndSeason:game.season+1,returnAfter:game.season+2,renewals:0};
  game.club=o.club;game.clubIndex=CLUBS.findIndex(c=>c.name===o.club);game.player.salary=o.salary;game.clubYears=0;
  alert('Empréstimo confirmado por uma temporada. Seu contrato principal permanece com '+primary.club+' até '+primary.endYear+'.');
 }else if(o.type==='sale'){
  if(game.loan){alert('Não é possível realizar transferência definitiva durante um empréstimo.');return}
  if(game.season<primary.endYear){alert('A transferência definitiva só é permitida após o fim do contrato principal.');return}
  const c=CLUBS.find(x=>x.name===o.club);if(!c)return;
  game.club=c.name;game.clubIndex=CLUBS.indexOf(c);game.player.salary=o.salary;game.contractTerms=o;game.contract=o.endYear;game.primaryContract={club:c.name,clubIndex:game.clubIndex,startYear:game.season+1,endYear:o.endYear,terms:{...o}};game.player.money=(game.player.money||0)+(o.signingBonus||0);game.clubYears=0;
  alert('Transferência definitiva concluída: '+o.club+'. Novo contrato até '+o.endYear+'.');
 }else if(o.type==='renewal'){
  const c=CLUBS.find(x=>x.name===o.club);if(!c)return;
  game.club=c.name;game.clubIndex=CLUBS.indexOf(c);game.contractTerms=o;game.contract=o.endYear;game.primaryContract={club:c.name,clubIndex:game.clubIndex,startYear:game.season+1,endYear:o.endYear,terms:{...o}};game.player.salary=o.salary;game.player.money=(game.player.money||0)+(o.signingBonus||0);
  alert('Contrato renovado com '+c.name+' até '+o.endYear+'.');
 }else{return}
 game.offers=[];game.transferWindowOpen=false;$('gameModal').style.display='none';document.body.style.overflow='';
 advanceAfterWindow();saveCareer();render();tab('season');
}
function returnFromLoan(){
 if(!game.loan)return;
 const l=game.loan,primary=game.primaryContract||{club:l.parentClub,clubIndex:l.parentIndex,endYear:l.parentContractEnd};
 const parent=CLUBS.find(x=>x.name===primary.club)||CLUBS[primary.clubIndex];
 if(parent){game.club=parent.name;game.clubIndex=CLUBS.indexOf(parent);game.player.salary=l.parentSalary||primary.terms?.salary||game.player.salary;game.clubYears=0}
 game.loan=null;
}
function stayAtClub(count){
 if(game.loan){rejectLoanAndReturn();return}
 rejectAllOffersAndStay(count);
}
function continueAfterDecision(){
 if(game.batchRemaining>0){game.batchRemaining--;startNextSeason();}
}
function startNextSeason(){
 if(game.unemployed){tab('market');return}
 if(game.player.age>=40){retire();return}
 if(game.loan&&game.season>=game.loan.loanEndSeason)returnFromLoan();
 const primary=game.primaryContract||{club:game.club,endYear:game.contract};
 if(!game.loan&&game.season>=primary.endYear){
  // O contrato expirou; a próxima etapa depende da renovação ou de uma transferência aceita.
  if(!game.contractTerms||game.contract<=game.season){game.contract=game.season;game.transferWindowOpen=true;openTransferModal();return}
 }
 game.transferWindowOpen=false;game.season++;game.player.age++;game.clubYears++;
 applyAgeCurve();
 game.player.salary=game.loan?(game.loan.loanSalary||game.player.salary):game.player.salary;
 game.history.push({season:game.season,age:game.player.age,club:game.club,apps:0,goals:0,assists:0,ovr:game.player.ovr});
 game.offers=[];newSeason();saveCareer();render();tab('season');openSeasonChoiceModal();
}

function shareCareerImage(){
 if(!game?.player){alert('Nenhuma carreira disponível para compartilhar.');return}
 const p=game.player,history=Array.isArray(game.history)?game.history:[];
 const peak=Math.max(Number(p.peakOVR)||0,Number(p.ovr)||0,...history.map(h=>Number(h.ovr)||0));
 const ovrValues=history.map(h=>Number(h.ovr)||0).filter(n=>n>0);
 if(!ovrValues.length&&Number(p.ovr)>0)ovrValues.push(Number(p.ovr));
 const avg=ovrValues.length?ovrValues.reduce((a,b)=>a+b,0)/ovrValues.length:0;
 const money=Number(p.money)||0;
 const clubTotals={};
 history.forEach(h=>{const name=h.club||'Clube desconhecido';if(!clubTotals[name])clubTotals[name]={apps:0,goals:0,assists:0,titles:0};clubTotals[name].apps+=Number(h.apps)||0;clubTotals[name].goals+=Number(h.goals)||0;clubTotals[name].assists+=Number(h.assists)||0});
 (game.trophies||[]).forEach(t=>{const name=t.club||'Clube desconhecido';if(!clubTotals[name])clubTotals[name]={apps:0,goals:0,assists:0,titles:0};clubTotals[name].titles++});
 const clubs=Object.entries(clubTotals).sort((a,b)=>b[1].apps-a[1].apps);
 const awards=[...(game.careerAwards||[]),...(game.nationalCareer?.awards||[]),...(game.nationalStats?.awards||[])];
 const awardCounts={};awards.forEach(a=>{const name=a.name||a.title||'Prêmio individual';awardCounts[name]=(awardCounts[name]||0)+1});
 const awardRows=Object.entries(awardCounts).sort((a,b)=>b[1]-a[1]);
 const trophies=game.trophies||[];
 const national=game.nationalStats||{};
 const rows=history.map(h=>({label:`${h.age||'—'} anos  |  ${h.club||'Clube'}`,detail:`OVR ${h.ovr||'—'}  |  ${h.apps||0} jogos  |  ${h.goals||0} gols  |  ${h.assists||0} assist.  |  Média ${Number.isFinite(Number(h.averageRating||h.avgRating||h.ratingAverage))?Number(h.averageRating||h.avgRating||h.ratingAverage).toFixed(2).replace('.',','):'—'}`,club:h.club||''}));
 if((national.callups||national.apps||0)>0)rows.push({label:'SELEÇÃO BRASILEIRA',detail:`${national.callups||0} convocações  |  ${national.apps||0} jogos  |  ${national.goals||0} gols  |  ${national.assists||0} assist.`});
 const sections= [
  {title:'ESTATÍSTICAS POR CLUBE',items:clubs.map(([name,v])=>({label:name,detail:`${v.apps} jogos  |  ${v.goals} gols  |  ${v.assists} assist.  |  ${v.titles} títulos`}))},
  {title:'TRAJETÓRIA PROFISSIONAL',items:rows},
  {title:'TÍTULOS CONQUISTADOS',items:trophies.map(t=>({label:t.name||'Título',detail:`${t.year||'—'}  ·  ${t.club||'Clube não informado'}`}))},
  {title:'PRÊMIOS INDIVIDUAIS',items:awardRows.map(([name,count])=>({label:name,detail:`${count} vez(es)`}))}
 ];
 const rowCount=sections.reduce((n,s)=>n+Math.max(1,s.items.length),0);
 const H=Math.max(1900,680+rowCount*48+sections.length*75),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.width=1400;canvas.height=H;
 const W=canvas.width;const grad=ctx.createLinearGradient(0,0,W,H);grad.addColorStop(0,'#071426');grad.addColorStop(.55,'#102b43');grad.addColorStop(1,'#07101d');ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(69,190,150,.16)';ctx.beginPath();ctx.arc(1280,120,360,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#55d6a5';ctx.font='700 28px Arial';ctx.fillText('MEU CRAQUE · LENDAS',76,82);
 ctx.fillStyle='#fff';ctx.font='900 64px Arial';ctx.fillText((p.first+' '+p.last).toUpperCase().slice(0,30),76,174);
 ctx.fillStyle='#b8c8d8';ctx.font='28px Arial';ctx.fillText(`${p.pos||'Jogador'}  ·  ${p.age} anos  ·  Carreira encerrada em ${game.season||'—'}`,80,226);
 ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(76,270);ctx.lineTo(1324,270);ctx.stroke();
 const metrics=[['MAIOR OVR',String(peak)],['OVR MÉDIO',avg.toFixed(1)],['PATRIMÔNIO FINAL',formatCash(money)],['JOGOS',String(p.apps||0)],['GOLS',String(p.goals||0)],['ASSISTÊNCIAS',String(p.assists||0)],['TÍTULOS',String(trophies.length)],['CONVOCAÇÕES',String(national.callups||0)]];
 const x0=76,y0=310,cw=600,ch=116,gap=24;
 metrics.forEach((m,i)=>{const x=x0+(i%2)*(cw+gap),y=y0+Math.floor(i/2)*(ch+16);ctx.fillStyle='rgba(255,255,255,.075)';roundRect(ctx,x,y,cw,ch,18);ctx.fill();ctx.fillStyle='#9db2c6';ctx.font='700 20px Arial';ctx.fillText(m[0],x+24,y+36);ctx.fillStyle=(m[0]==='PATRIMÔNIO FINAL')?'#55d6a5':'#fff';ctx.font=m[0]==='PATRIMÔNIO FINAL'?'900 38px Arial':'900 48px Arial';ctx.fillText(m[1],x+24,y+88)});
 let y=y0+4*(ch+16)+26;
 sections.forEach(section=>{
  ctx.fillStyle='#55d6a5';ctx.font='700 25px Arial';ctx.fillText(section.title,76,y);y+=38;
  if(!section.items.length){ctx.fillStyle='#b8c8d8';ctx.font='21px Arial';ctx.fillText('Nenhum registro.',86,y);y+=42;return}
  section.items.forEach(item=>{ctx.fillStyle='#fff';ctx.font='600 21px Arial';ctx.fillText(String(item.label).slice(0,58),86,y);ctx.fillStyle='#b8c8d8';ctx.font='19px Arial';ctx.fillText(String(item.detail||'').slice(0,105),690,y);y+=43});
  y+=22;
 });
 ctx.fillStyle='#8ca3b8';ctx.font='18px Arial';ctx.fillText('Estatísticas geradas pela simulação do Meu Craque',76,H-42);
 function roundRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
 canvas.toBlob(async blob=>{if(!blob){alert('Não foi possível gerar a imagem neste navegador.');return}const file=new File([blob],`meu-craque-${(p.first+'-'+p.last).toLowerCase().replace(/[^a-z0-9-]/g,'')}.png`,{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Minha carreira no Meu Craque',text:'Minha trajetória no Meu Craque'});return}}catch(e){if(e.name==='AbortError')return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);alert('Imagem gerada e baixada. Agora você pode compartilhar nas redes sociais.')},'image/png');
}
function retire(){if(game.player.age<35){alert('A aposentadoria voluntária só fica disponível a partir dos 35 anos.');return}game.retired=true;saveCareer();$('retireTitle').textContent=game.player.first+' '+game.player.last+': uma carreira para a história.';$('retireText').textContent=`Aos ${game.player.age} anos, você encerrou sua trajetória profissional. Sua última equipe foi ${game.club}.`;$('retApps').textContent=game.player.apps;$('retGoals').textContent=game.player.goals;$('retAssists').textContent=game.player.assists;$('retTrophies').textContent=game.trophies.length;$('retTrophyShelf').innerHTML=game.trophies.length?game.trophies.map(t=>`<div class="trophy-chip"><span class="cup">🏆</span><div><b>${esc(t.name)}</b><small>${t.year} · ${esc(t.club)}</small></div></div>`).join(''):'<span class="trophy-empty">Nenhuma taça conquistada.</span>';const clubTotals={};
(game.history||[]).forEach(h=>{
 const name=h.club||'Clube desconhecido';
 if(!clubTotals[name])clubTotals[name]={club:name,apps:0,goals:0,assists:0,minutes:0,seasons:0};
 const row=clubTotals[name];
 row.apps+=Number(h.apps)||0;row.goals+=Number(h.goals)||0;row.assists+=Number(h.assists)||0;
 row.minutes+=Number(h.minutes)||0;row.seasons++;
});
(game.trophies||[]).forEach(t=>{
 const name=t.club||'Clube desconhecido';
 if(!clubTotals[name])clubTotals[name]={club:name,apps:0,goals:0,assists:0,minutes:0,seasons:0};
 if(!clubTotals[name].titles)clubTotals[name].titles=[];
 clubTotals[name].titles.push(t);
});
const clubRows=Object.values(clubTotals).sort((a,b)=>b.apps-a.apps||a.club.localeCompare(b.club,'pt-BR'));
$('retHistory').innerHTML=clubRows.length?clubRows.map(c=>`<div class="card" style="margin:10px 0;padding:14px;border-left:3px solid ${teamColor(c.club)}"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b style="color:${teamColor(c.club)}">${esc(c.club)}</b><span class="muted small">${c.seasons} temporada(s)</span></div><div class="stats" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-top:10px"><div class="stat"><b>${c.apps}</b><span>Jogos</span></div><div class="stat"><b>${c.goals}</b><span>Gols</span></div><div class="stat"><b>${c.assists}</b><span>Assistências</span></div><div class="stat"><b>${(c.titles||[]).length}</b><span>Títulos</span></div></div>${c.titles?.length?`<div class="muted small" style="margin-top:8px">🏆 ${c.titles.map(t=>esc(t.name)).join(' · ')}</div>`:''}</div>`).join(''):'<span class="trophy-empty">Nenhum clube registrado.</span>';show('retired')}
function tab(name){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));['season','attributes','history','market'].forEach(x=>$('tab-'+x).style.display=x===name?'block':'none');if(name==='market'&&game.unemployed){
 $('marketInfo').innerHTML=`<div class="notice warn"><b>Jogador livre · ${formatSimDate()}</b><br>Você não tem contrato ativo. As propostas chegam mensalmente e podem ser recusadas sem obrigação de aceitar.</div>`+(game.lastUnemployedCost?`<div class="notice">Despesa do mês: <b>${formatCash(game.lastUnemployedCost.cost)}</b> (${Math.round(game.lastUnemployedCost.rate*100)}% do último salário de ${formatCash(game.lastUnemployedCost.referenceSalary)}). ${game.unemployedMonths<=3?'Taxa dos 3 primeiros meses.':'Taxa reduzida após 3 meses.'}</div>`:'')+
 (game.offers?.length?game.offers.map((o,i)=>`<div class="modal-contract"><h3>${esc(o.club)}</h3><p>${formatCash(o.salary||0)}/mês · até ${o.endYear} · ${o.duration||1} ano(s)</p><button class="btn primary" onclick="acceptOffer(${i})">Aceitar contrato</button><button class="secondary" onclick="rejectFreeAgentOffer()">Recusar e avançar mês</button></div>`).join(''):'<div class="notice">Nenhuma proposta disponível neste mês.</div><button class="btn primary" onclick="advanceUnemployedMonth()">Avançar um mês e buscar propostas</button>');
 $('careerChoices').innerHTML=`<button class="secondary" onclick="advanceUnemployedMonth()">Avançar mês</button>${game.player.age>=35?'<button class="danger" onclick="retire()">Aposentar-se</button>':''}`;
 }else if(name==='market'&&game.seasonFinished){
 $('marketInfo').innerHTML=(game.clubInterestRanking?.length?`<div class="notice">Ranking de interesse dos clubes · desempenho ${game.performanceRanking||0}/100</div>`+game.clubInterestRanking.map(x=>`<div class="clubrow"><b>#${x.rank} · ${esc(x.club)}</b><span>${x.score}/100 · ${esc(x.country)}</span></div>`).join(''):'<div class="notice">Ranking de interesse será calculado quando o contrato estiver disponível para negociação.</div>');
 $('careerChoices').innerHTML=`${game.season>=(game.primaryContract?.endYear||game.contract||game.season)?`<button class="secondary" onclick="stayAtClub()">Recusar renovação e ficar sem clube</button>`:`${game.batchRemaining>0?`<button onclick="stayAtClub()">Permanecer · continuar ciclo (${game.batchRemaining} restante)</button>`:`<button onclick="stayAtClub(1)">Permanecer · avançar 1 temporada</button><button class="secondary" onclick="stayAtClub(2)">Permanecer · avançar 2 temporadas</button>`}`}${game.player.age>=35?'<button class="danger" onclick="retire()">Aposentar-se</button>':''}`;}}
function saveCareer(manual=false){if(!game)return;localStorage.setItem('meuCraqueCareer',JSON.stringify(game));$('saveStatus').textContent='SALVO NO NAVEGADOR · '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});if(manual)alert('Carreira salva neste navegador.')}
function loadCareer(){let raw=localStorage.getItem('meuCraqueCareer');if(!raw)return;try{game=JSON.parse(raw);if(game.advanceMode===undefined)game.advanceMode=1;if(!game.simDate)game.simDate=`${game.season||2026}-01-01`;if(game.unemployed===undefined)game.unemployed=false;if(!Array.isArray(game.financialHistory))game.financialHistory=[];if(!Array.isArray(game.financeShownSeasons))game.financeShownSeasons=[];if(game.seasonFixtureIndex===undefined)game.seasonFixtureIndex=game.seasonStats?.apps||0;if(game.seasonStats){game.seasonStats.starts=game.seasonStats.starts||0;game.seasonStats.subApps=game.seasonStats.subApps||0;game.seasonStats.squad=game.seasonStats.squad||0;game.seasonStats.notSelected=game.seasonStats.notSelected||0;game.seasonStats.minutes=game.seasonStats.minutes||0;}
 if(game.ovrModifier===undefined)game.ovrModifier=0;
 if((game.rulesVersion||0)<4){
  game.ovrModifier=Math.max(game.ovrModifier||0,58-calculateRawOverall(game.attrs||{},game.player?.pos||'ATA'));
  game.player.ovr=Math.max(overallFloor(game.player?.age||16),Math.min(99,calculateOverall(game.attrs||{},game.player?.pos||'ATA')));
  game.rulesVersion=4;
 }else{
  game.player.ovr=Math.max(overallFloor(game.player?.age||16),Math.min(99,game.player.ovr||58));
 }
 if(!game.attrs||!ATTRIBUTES.every(k=>game.attrs[k]!==undefined)){game.attrs=makeAttrs(game.player?.pos||'ATA',game.player?.ovr||45)}
 if(!game.specialties)game.specialties=[];
 if(!Array.isArray(game.matchEventHistory))game.matchEventHistory=[];if(!Array.isArray(game.offFieldEventHistory))game.offFieldEventHistory=[];if(!Array.isArray(game.offFieldEventUsedThisSeason))game.offFieldEventUsedThisSeason=[];if(!Array.isArray(game.offFieldChoices))game.offFieldChoices=[];
 if(!game.contractTerms)game.contractTerms={salary:game.player.salary||0,signingBonus:0,appearanceBonus:0,goalBonus:0,endYear:game.contract||2029,duration:3};
 if(!game.lifeChoices)game.lifeChoices=[];
 if(!Array.isArray(game.usedSeasonChoices))game.usedSeasonChoices=[];
 if(!game.choiceCycle)game.choiceCycle=1;
 if(!game.primaryContract)game.primaryContract={club:game.loan?.parentClub||game.club,clubIndex:game.loan?.parentIndex??game.clubIndex,startYear:game.contractTerms?.startYear||game.season,endYear:game.contract||game.contractTerms?.endYear,terms:{...(game.contractTerms||{})}};
 if((game.rulesVersion||0)<2&&!game.loan){
  const st=game.primaryContract.startYear||game.contractTerms?.startYear||game.season;
  const du=game.contractTerms?.duration||3;
  game.primaryContract.endYear=st+du;game.contract=game.primaryContract.endYear;
  if(game.primaryContract.terms)game.primaryContract.terms.endYear=game.contract;
  if(game.contractTerms)game.contractTerms.endYear=game.contract;
  game.rulesVersion=3;
 }
 game.loanTargetHistory=Array.isArray(game.loanTargetHistory)?game.loanTargetHistory:[];if(game.loan){game.loan.loanClub=game.loan.loanClub||game.club;game.loan.loanStartSeason=game.loan.loanStartSeason||game.season;game.loan.loanEndSeason=game.loan.loanEndSeason||game.season;game.loan.renewals=game.loan.renewals||0;game.loan.parentContractEnd=game.loan.parentContractEnd||game.contract;}
 if(game.seasonChoiceDone===undefined)game.seasonChoiceDone=!game.decisionPending;
 if(game.decisionPending&&!game.seasonFinished)game.seasonChoiceDone=false;
 if(!game.nationalStats)game.nationalStats={callups:0,apps:0,starts:0,subs:0,bench:0,minutes:0,goals:0,assists:0,titles:0,awards:[],history:[]};
 game.nationalStats.callups=game.nationalStats.callups||0;
 game.nationalStats.starts=game.nationalStats.starts||0;
 game.nationalStats.subs=game.nationalStats.subs||0;
 game.nationalStats.bench=game.nationalStats.bench||0;
 game.nationalStats.minutes=game.nationalStats.minutes||0;
 if(!game.nationalSeasonStats)game.nationalSeasonStats={apps:0,starts:0,subs:0,bench:0,minutes:0,goals:0,assists:0};
 ['starts','subs','bench','minutes'].forEach(k=>{game.nationalSeasonStats[k]=game.nationalSeasonStats[k]||0;});
 if(!game.seasonHonors)game.seasonHonors=[];
 if(game.seasonFinished&&game.seasonReviewPending===undefined){
  game.seasonReviewPending=true;
  game.transferWindowOpen=false;
 }
 if(game.transferWindowOpen===undefined)game.transferWindowOpen=false;
 if(game.nationalCallup===undefined)game.nationalCallup=false;
 delete game.player.state;if(game.player.energy===undefined)game.player.energy=75;if(game.player.mentality===undefined)game.player.mentality=55;
 if(!game.careerStartSeason)game.careerStartSeason=Number(game.history?.[0]?.season)||Number(game.season)||2026;if(!Array.isArray(game.purchasedStoreItems))game.purchasedStoreItems=[];if(!Array.isArray(game.storePurchaseHistory))game.storePurchaseHistory=[];if(game.storeDoneThisSeason===undefined)game.storeDoneThisSeason=false;if(!Array.isArray(game.storeOptions))game.storeOptions=[];if(game.player.discipline===undefined)game.player.discipline=60;if(game.player.morale===undefined)game.player.morale=65;if(game.player.money===undefined)game.player.money=0;if(game.batchRemaining===undefined)game.batchRemaining=0;if(game.coachTrust===undefined)game.coachTrust=50;if(game.decisionPending===undefined)game.decisionPending=false;if(!game.seasonPlan){game.seasonPlan=buildSeasonPlan()}if(game.retired){retire();return}render();show('career');if(game.seasonFinished&&game.transferWindowOpen&&!game.seasonReviewPending)openTransferModal();else if(!game.seasonFinished&&!game.seasonChoiceDone)openSeasonChoiceModal();else if(!game.seasonFinished&&!game.storeDoneThisSeason)openCareerStore()}catch(e){alert('Não foi possível recuperar o salvamento.');}}
function newCareer(){
 const confirmHtml=`<div class="modal-note">Todo o progresso salvo desta carreira será apagado permanentemente. Esta ação não pode ser desfeita.</div><div class="actions"><button class="danger" onclick="confirmDeleteCareer()">Apagar carreira</button><button class="secondary" onclick="closeGameModal()">Cancelar</button></div>`;
 openGameModal('NOVA JORNADA','Começar outra carreira?', 'Confirme se deseja apagar sua carreira atual.', confirmHtml);
}
function confirmDeleteCareer(){
 localStorage.removeItem('meuCraqueCareer');game=null;location.reload();
}
(function(){if(localStorage.getItem('meuCraqueCareer'))$('continueBtn').style.display='inline-block'})();
