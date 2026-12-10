const cats=`Jogo do Ano|007 First Light;Control Resonant;Grand Theft Auto VI;Ocarina of Time;Phantom Blade Zero;Resident Evil Requiem
Melhor direção|Control Resonant;Grand Theft Auto VI;Pragmata;Phantom Blade Zero;Resident Evil Requiem
Melhor narrativa|007 First Light;The Blood of Dawnwalker;Control Resonant;Grand Theft Auto VI;Resident Evil Requiem
Direção de arte|Control Resonant;Grand Theft Auto VI;Mouse: P.I. for Hire;Phantom Blade Zero;Ocarina of Time
Trilha sonora e música|Ace Combat 8;Grand Theft Auto VI;Ocarina of Time;Mixtape;Phantom Blade Zero
Design de áudio|Ace Combat 8;Control Resonant;Grand Theft Auto VI;Resident Evil Requiem;Star Wars: Galactic Racer
Performance|Angela Sant’Albano (Resident Evil Requiem);Liam McIntyre (Wolverine);Manni L. Perez (GTA VI);Patrick Gibson (007 First Light);Rahul Kohli (Saros)
Games for Impact|Big Walk;Cairn;Forever Ago;Life is Strange: Reunion;Lily’s World XD;Mixtape
Melhor independente|Big Walk;Cairn;Denshattack!;Mewgenics;Mina the Hollower
Estreia independente|Dessmaker;Esoteric Ebb;Orbitals;Replaced;Silver Pines
Jogo contínuo|ARC Raiders;Final Fantasy XIV;Fortnite;No Man’s Sky;The Witcher 3: Wild Hunt
Suporte à comunidade|Crimson Desert;Helldivers 2;No Man’s Sky;Warframe;The Witcher 3: Wild Hunt
Mobile|Arknights: Endfield;Monster Hunter Outlanders;Neverness to Everness;Pokémon Champions;Where Winds Meet
VR/AR|Forefront;Into the Radius 2;Little Nightmares VR;Teenage Mutant Ninja Turtles: Empire City;Thief VR
Ação|Ace Combat 8;Gears of War: E-Day;Onimusha: Way of the Sword;Phantom Blade Zero;Saros
Ação e aventura|007 First Light;Control Resonant;Grand Theft Auto VI;Ocarina of Time;Pragmata;Resident Evil Requiem
RPG|The Blood of Dawnwalker;Final Fantasy Resonance;Fire Emblem: Fortune’s Weave;Monster Hunter Stories 3;Trails in the Sky
Luta|2XKO;Avatar Legends;Invincible VS;Marvel Tokon;My Hero Academia: All’s Justice
Família|Big Walk;LEGO Batman: Legacy of the Dark Knight;Nintendo Switch Sports Resort;Pokémon Pokopia;Yoshi and the Mysterious Book
Simulação e estratégia|Mewgenics;Planet Zoo 2;Pokémon Pokopia;Slay the Spire II;Star Wars Zero Company
Esporte e corrida|EA Sports FC 27;Forza Horizon 6;Nintendo Switch Sports Resort;Screamer;Star Wars: Galactic Racer
Multiplayer|Big Walk;Call of Duty: Modern Warfare 4;Gears of War: E-Day;Marathon;Meccha Chameleon;Orbitals
Inovação em acessibilidade|Black Flag Resynced;Forza Horizon 6;Gears of War: E-Day;Wolverine;Rhythm Heaven Groove
Mais aguardado|Fable;Final Fantasy VII Revelation;God of War Laufey;Resident Evil Veronica;The Witcher 4
Criação de usuário|A Dream of Silence ReVamped;Create Aeronautics;nopixel V;Star Wars Droid Tycoon;TTK
Players’ Voice|Grand Theft Auto VI;Ocarina of Time;Pragmata;Resident Evil Requiem;Wuthering Waves
Adaptação|Edgerunners 2;Fallout Season 2;Mortal Kombat 2;Resident Evil;The Super Mario Galaxy Movie
Jogo de esports|Counter-Strike 2;Dota 2;League of Legends;Mobile Legends: Bang Bang;VALORANT
Atleta de esports|Chovy;donk;erde;Yatoro;ZywOo
Equipe de esports|Gen.G;LOUD;Team Falcons (CS2);Team Falcons (Rocket League);Team Spirit;Team Vitality
Criador de conteúdo|CDawg;Cellbit;IShowSpeed;lilsimsie;OhnePixel`.split('\n').map((l,i)=>{let [n,o]=l.split('|');return {n,o:o.split(';'),p:i===0?5:[1,2,8].includes(i)?3:2}});
const groups=[['Divulgados e teasers','The Witcher 4;Spyro: A Realm Reborn;Resident Evil Veronica;NAKWAN: Last Paradise;Exodus;Guilty Gear Strive;Guild Wars 2;Vindictus: Defying Fate;Atomic Heart: The CUBE;Marvel Rivals;Crossfire;Fortnite'],['Rumores e vazamentos','Kingdom Hearts IV;The Simpsons: Hit & Run Remake;Star Wars: KOTOR Remake;Injustice 3;Persona 6;Star Wars Jedi 3;Hogwarts Legacy 2;Fallout 3 Remake;God of War Trilogy Remake;DLC de Resident Evil Requiem;Novo jogo da FromSoftware'],['Possíveis novidades','Tomb Raider: Legacy of Atlantis;Final Fantasy VII Revelation;Jurassic Park Survival;Fable;Alien: Isolation 2;Ananta;Warlock: Dungeons & Dragons;Stellar Blade: Blood Rain;Until Dawn 2;Tides of Annihilation;Intergalactic;Mega Man: Dual Override;Darksiders 4;Lords of the Fallen 2;The Duskbloods;Devil May Cry 6;Turok: Origins;Judas;Divinity;Novo Kingdom Come;The Witcher 3: Songs of the Past;Clutch;OD: Knock'],['Anúncios dos sonhos','Half-Life 3;GTA VI para PC;Novo God of War;Bloodborne Remaster ou Remake;Bloodborne 2;Novo Dino Crisis;Novo Uncharted;Novo Mario 3D;The Elder Scrolls VI;Red Dead Redemption 2 para PS5;Metal Gear Solid 1 Remake;Novo Silent Hill;Novo Castlevania;Novo BioShock;Novo Banjo-Kazooie;Beyond Good & Evil 2;Final Fantasy IX Remake;Novo Portal;Novo Jak and Daxter'],['Acontecimentos da apresentação','Hideo Kojima aparece;Geoff fala World Premiere;Shadow drop;Trailer sem gameplay;Jogo para 2028 ou depois;Jogo para 2027;Demo liberada;Adiamento anunciado;Nova IP da Capcom;Nova IP da Sony;Nova IP da Xbox;Hardware anunciado;Remake de jogo de PS2;Jogo para Switch 2;Jogo no Game Pass;Trailer de filme baseado em jogo;Trailer de série baseada em jogo;Apresentação musical;Discurso interrompido pela música;Discurso em japonês;Celebridade de Hollywood no palco;Piada sobre Half-Life 3;Trailer com música famosa;Indie de terror;Jogo pixel art;Novo Soulslike;Teaser sem nome;Trailer de mais de 5 minutos;Crossover;DLC gratuita;One More Thing;GOTY agradece em português']].map(([n,o])=>({n,o:o.split(';')}));

