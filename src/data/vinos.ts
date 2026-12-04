// Generado desde /root/indice-g/datos/vinos_v1.json (método v2, dic-2026) (scripts/exportar_web.py). NO editar a mano.
// 171 vinos · 161 con Índice G · 26 multi-fuente · 10 históricas.

export interface VinoG {
  nombre: string; bodega: string; bodega_url: string; do: string; subzona: string;
  anada: string; g: number | null; banda: string; estado: string; nf: number;
  nota: string; guardia: boolean; consenso: boolean; horq: [number, number] | null; otras: string[];
  fuentes: { f: string; fn: string; raw: number | null; anada: string; ed: string; url: string }[];
}

export const VINOS: VinoG[] = [
 {
  "nombre": "O Raio da Vella Albariño",
  "bodega": "Bodegas Forjas del Salnés",
  "bodega_url": "https://www.instagram.com/bodegaforjasdelsalnes/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 93.8,
  "banda": "excepcional",
  "estado": "ok",
  "nf": 3,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   93.0,
   100.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 100.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/o_raio_da_vella_albarino_2023_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 97.0,
    "anada": "2023",
    "ed": "",
    "url": "https://www.bodeboca.pt/vinho/raio-vella-albarino-2023"
   },
   {
    "f": "parker",
    "fn": "Wine Advocate (Parker)",
    "raw": 93.0,
    "anada": "2023",
    "ed": "",
    "url": "https://www.bodeboca.pt/vinho/raio-vella-albarino-2023"
   }
  ]
 },
 {
  "nombre": "Gran Vino Pazo de Barrantes Albariño",
  "bodega": "Pazo de Barrantes",
  "bodega_url": "https://marquesdemurrieta.com/pages/pazo-de-barrantes",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2022",
  "g": 93.2,
  "banda": "excepcional",
  "estado": "ok",
  "nf": 4,
  "nota": "",
  "guardia": false,
  "consenso": true,
  "horq": [
   94.0,
   96.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2022",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/gran_vino_pazo_de_barrantes_albarino_2022_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 96.0,
    "anada": "2022",
    "ed": "",
    "url": "https://whwc.com/pazo-barrantes-albarino-rias-baixas-gran-vino-2022"
   },
   {
    "f": "parker",
    "fn": "Wine Advocate (Parker)",
    "raw": 94.0,
    "anada": "2022",
    "ed": "",
    "url": "https://marquesdemurrieta.com/en/pages/gran-vino-pazo-barrantes-albarino"
   },
   {
    "f": "abc",
    "fn": "Guía de Vinos ABC",
    "raw": 96.0,
    "anada": "2022",
    "ed": "Guía 2027",
    "url": "https://www.abc.es/gastronomia/vinos/seleccion-blancos-20261126172336-nt.html"
   }
  ]
 },
 {
  "nombre": "Sorte O Soro",
  "bodega": "Rafael Palacios",
  "bodega_url": "https://www.rafaelpalacios.com/los-vinos",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 92.8,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 100.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/sorte_o_soro_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Albamar Finca O Pereiro",
  "bodega": "Bodegas Albamar",
  "bodega_url": "https://www.instagram.com/albamarbodegas/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 92.6,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   95.0,
   96.0
  ],
  "otras": [
   "2023",
   "2020"
  ],
  "fuentes": [
   {
    "f": "parker",
    "fn": "Wine Advocate (Parker)",
    "raw": 96.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.grandcruwijnen.nl/en/2024-albamar-finca-o-pereiro-albarino"
   },
   {
    "f": "suckling",
    "fn": "James Suckling",
    "raw": 95.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.grandcruwijnen.nl/en/2024-albamar-finca-o-pereiro-albarino"
   }
  ]
 },
 {
  "nombre": "Do Ferreiro Cepas Vellas",
  "bodega": "Bodegas Gerardo Méndez",
  "bodega_url": "https://bodegasgerardomendez.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2024",
  "g": 92.3,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 99.0,
    "anada": "2024",
    "ed": "",
    "url": "https://whwc.com/do-ferreiro-mendez-albarino-rias-baixas-cepas-vellas-2024"
   }
  ]
 },
 {
  "nombre": "La Comtesse Gran Vino de Guarda",
  "bodega": "Pazo de Barrantes",
  "bodega_url": "https://marquesdemurrieta.com/pages/pazo-de-barrantes",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2017",
  "g": 92.2,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": [
   95.0,
   95.0
  ],
  "otras": [
   "2020"
  ],
  "fuentes": [
   {
    "f": "parker",
    "fn": "Wine Advocate (Parker)",
    "raw": 95.0,
    "anada": "2017",
    "ed": "",
    "url": "https://www.vinissimus.co.uk/en/wine/la-comtesse-de-pazo-barrantes/"
   },
   {
    "f": "suckling",
    "fn": "James Suckling",
    "raw": 95.0,
    "anada": "2017",
    "ed": "",
    "url": "https://www.vinissimus.co.uk/en/wine/la-comtesse-de-pazo-barrantes/"
   }
  ]
 },
 {
  "nombre": "La Fillaboa 1898",
  "bodega": "Bodegas Fillaboa",
  "bodega_url": "https://bodegasfillaboa.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2020",
  "g": 91.9,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": [
   95.0,
   95.0
  ],
  "otras": [
   "2019"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 95.0,
    "anada": "2020",
    "ed": "",
    "url": "https://masaveubodegas.com/murua-and-fillaboa-triumph-in-the-guia-penin-2027?lang=en"
   },
   {
    "f": "abc",
    "fn": "Guía de Vinos ABC",
    "raw": 95.0,
    "anada": "2020",
    "ed": "Guía 2027",
    "url": "https://www.abc.es/gastronomia/vinos/seleccion-blancos-20261126172336-nt.html"
   }
  ]
 },
 {
  "nombre": "O Luar do Sil Tostado de Seadur",
  "bodega": "O Luar do Sil",
  "bodega_url": "",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2021",
  "g": 91.8,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 98.0,
    "anada": "2021",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/o_luar_do_sil_tostado_de_seadur_2021_b/es"
   }
  ]
 },
 {
  "nombre": "Attis Nana",
  "bodega": "Attis Bodega y Viñedos",
  "bodega_url": "https://attisbyv.es",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2023",
  "g": 91.4,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 3,
  "nota": "",
  "guardia": false,
  "consenso": true,
  "horq": [
   93.0,
   94.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/attis_nana_2023_b_fb/es"
   },
   {
    "f": "suckling",
    "fn": "James Suckling",
    "raw": 94.0,
    "anada": "2023",
    "ed": "",
    "url": "https://attisbyv.es/4253/"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 93.0,
    "anada": "2023",
    "ed": "",
    "url": "https://attisbyv.es/4253/"
   }
  ]
 },
 {
  "nombre": "Emilio Rojo",
  "bodega": "Viña Meín - Emilio Rojo",
  "bodega_url": "https://www.vinamein-emiliorojo.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2022",
  "g": 91.2,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   93.0,
   95.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 95.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/emilio_rojo_2022_b/en"
   },
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 93.0,
    "anada": "2022",
    "ed": "",
    "url": "https://www.wineenthusiast.com/buying-guide/emilio-rojo-2022-castes-branco-white-blend-ribeiro/"
   }
  ]
 },
 {
  "nombre": "Martín Códax Gallaecia",
  "bodega": "Bodegas Martín Códax",
  "bodega_url": "https://www.martincodax.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2020",
  "g": 91.2,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": [
   94.0,
   94.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 94.0,
    "anada": "2020",
    "ed": "",
    "url": "https://www.bodeboca.com/vino/gallaecia-2020"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 94.0,
    "anada": "",
    "ed": "",
    "url": "https://www.lavozdegalicia.es/noticia/somosagro/agricultura/2025/12/03/tim-atkin-elige-martin-codax-cooperativa-ano/00031764760367797143204.htm"
   }
  ]
 },
 {
  "nombre": "Godeval Revival",
  "bodega": "Bodegas Godeval",
  "bodega_url": "https://godeval.com",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 90.9,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   93.0,
   94.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/godeval_revival_2023_b/es"
   },
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 93.0,
    "anada": "2023",
    "ed": "",
    "url": "https://www.wineenthusiast.com/buying-guide/godeval-2023-revival-godello-godello-valdeorras/"
   }
  ]
 },
 {
  "nombre": "Avancia Godello",
  "bodega": "Bodegas Avancia",
  "bodega_url": "https://www.jorgeordonez.es",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 90.9,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   93.0,
   94.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "Cata 2024",
    "url": "https://guiapenin.wine/guide/wine/avancia_godello_2023_b/es"
   },
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 94.0,
    "anada": "2023",
    "ed": "",
    "url": "https://www.wineenthusiast.com/buying-guide/avancia-2023-old-vines-godello-godello-valdeorras/"
   }
  ]
 },
 {
  "nombre": "Zárate El Balado",
  "bodega": "Zárate",
  "bodega_url": "https://www.zarate.es/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 90.8,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2013"
  ],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 96.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.decantalo.co.uk/en/zarate-balado.html"
   }
  ]
 },
 {
  "nombre": "La Sombrilla",
  "bodega": "Bodegas El Paraguas",
  "bodega_url": "https://www.bodegaselparaguas.com",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2022",
  "g": 90.8,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 96.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/la_sombrilla_2022_b/en"
   }
  ]
 },
 {
  "nombre": "As Sortes",
  "bodega": "Rafael Palacios",
  "bodega_url": "https://www.rafaelpalacios.com/los-vinos",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 90.8,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2005"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 96.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/as_sortes_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Granbazán Etiqueta Verde",
  "bodega": "Bodegas Granbazán",
  "bodega_url": "https://www.bodegasgranbazan.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 90.6,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   91.0,
   95.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/granbazan_etiqueta_verde_2024_b/en"
   },
   {
    "f": "decanter",
    "fn": "Decanter",
    "raw": 95.0,
    "anada": "",
    "ed": "",
    "url": "https://www.bodegasgranbazan.com/granbazan-etiqueta-verde-obtiene-95-puntos-y-medalla-de-oro-en-los-decanter-world-wine-awards-2026/"
   }
  ]
 },
 {
  "nombre": "Zárate El Palomar",
  "bodega": "Zárate",
  "bodega_url": "https://www.zarate.es/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 90.4,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022",
   "2020",
   "2011"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 95.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/zarate_el_palomar_2023_b_fb/en"
   }
  ]
 },
 {
  "nombre": "Guímaro San Pedro",
  "bodega": "Adegas Guímaro",
  "bodega_url": "https://www.guimaro.es",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2021",
  "g": 90.4,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 95.0,
    "anada": "2021",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/guimaro_san_pedro_2021_t/en"
   }
  ]
 },
 {
  "nombre": "Finca Capeliños Guímaro",
  "bodega": "Adegas Guímaro",
  "bodega_url": "https://www.guimaro.es",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2022",
  "g": 90.4,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 95.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/finca_capelinos_guimaro_2022_t/en"
   }
  ]
 },
 {
  "nombre": "Avancia Nobleza Godello",
  "bodega": "Bodegas Avancia",
  "bodega_url": "https://www.jorgeordonez.es",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 90.4,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 95.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/avancia_nobleza_godello_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Falcoeira Branco",
  "bodega": "Compañía de Vinos Telmo Rodríguez",
  "bodega_url": "https://www.telmorodriguez.com/",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2022",
  "g": 90.4,
  "banda": "sobresaliente",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 95.0,
    "anada": "2022",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/falcoeira_branco_2022_b/es"
   }
  ]
 },
 {
  "nombre": "Pazo de Señoráns",
  "bodega": "Pazo de Señorans",
  "bodega_url": "http://www.pazodesenorans.com/es/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 90.2,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   92.0,
   93.0
  ],
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/pazo_senorans_2024_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 93.0,
    "anada": "2024",
    "ed": "",
    "url": "https://whwc.com/pazo-de-senorans-albarino-rias-baixas-2024"
   }
  ]
 },
 {
  "nombre": "O Gran Meín",
  "bodega": "Viña Meín - Emilio Rojo",
  "bodega_url": "https://www.vinamein-emiliorojo.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2022",
  "g": 90.2,
  "banda": "sobresaliente",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   91.0,
   94.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/o_gran_mein_2022_t/en"
   },
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 91.0,
    "anada": "2022",
    "ed": "",
    "url": "https://www.wineenthusiast.com/buying-guide/vina-mein-2022-o-gran-mein-tinto-red-blend-ribeiro/"
   }
  ]
 },
 {
  "nombre": "Granbazán Etiqueta Ámbar",
  "bodega": "Bodega Granbazán",
  "bodega_url": "https://www.bodegasgranbazan.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   91.0,
   93.0
  ],
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/granbazan_etiqueta_ambar_2024_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 93.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.decantalo.com/us/en/granbazan-etiqueta-ambar.html"
   }
  ]
 },
 {
  "nombre": "Lagar de Cervera",
  "bodega": "Lagar de Fornelos",
  "bodega_url": "https://www.riojalta.com/en/la-rioja-alta-group/wineries/lagar-de-fornelos/",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   92.0,
   92.0
  ],
  "otras": [
   "2021",
   "2020"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/lagar_de_cervera_2024_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "2024",
    "ed": "",
    "url": "https://empirewine.com/wine/lagar-de-cervera-albarino-2024-h73169"
   }
  ]
 },
 {
  "nombre": "Fillaboa Selección Finca Monte Alto",
  "bodega": "Bodegas Fillaboa",
  "bodega_url": "https://bodegasfillaboa.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2022",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2021"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2022",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/fillaboa_seleccion_finca_monte_alto_2022_b/es"
   }
  ]
 },
 {
  "nombre": "Altos de Torona Albariño",
  "bodega": "Altos de Torona",
  "bodega_url": "https://altosdetorona.com",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 4,
  "nota": "",
  "guardia": false,
  "consenso": true,
  "horq": [
   90.0,
   92.0
  ],
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "",
    "ed": "",
    "url": "https://hgabodegas.com/producto/altos-de-torona-albarino"
   },
   {
    "f": "suckling",
    "fn": "James Suckling",
    "raw": 91.0,
    "anada": "",
    "ed": "",
    "url": "https://hgabodegas.com/producto/altos-de-torona-albarino"
   },
   {
    "f": "decanter",
    "fn": "Decanter",
    "raw": 91.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.decanter.com/wine-reviews/spain/galicia/altos-de-torona-albarino-rias-baixas-galicia-spain-2024-96998/"
   },
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/altos_de_torona_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Lagar da Condesa",
  "bodega": "Lagar da Condesa",
  "bodega_url": "https://gilfamily.es/bodegas_lagar_da_condesa/en",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022",
   "2020"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/lagar_da_condesa_2023_b/en"
   }
  ]
 },
 {
  "nombre": "El Paraguas Atlántico",
  "bodega": "Bodegas El Paraguas",
  "bodega_url": "https://www.bodegaselparaguas.com",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2022",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2022",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/el_paraguas_atlantico_2022_b/en"
   }
  ]
 },
 {
  "nombre": "O Gran Meín Lustro",
  "bodega": "Viña Meín - Emilio Rojo",
  "bodega_url": "https://www.vinamein-emiliorojo.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2019",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2019",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/o_gran_mein_lustro_2019_b/en"
   }
  ]
 },
 {
  "nombre": "Armán Finca Os Loureiros",
  "bodega": "Casal de Armán",
  "bodega_url": "https://www.bodegascasaldearman.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2023",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2023",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/arman_finca_os_loureiros_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Gomariz Caste Brancellao",
  "bodega": "Coto de Gomariz",
  "bodega_url": "https://www.cotodegomariz.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2022",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/gomariz_caste_brancellao_2022_t/en"
   }
  ]
 },
 {
  "nombre": "Algueira Escalada",
  "bodega": "Algueira",
  "bodega_url": "https://www.adegaalgueira.com",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2023",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2023",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/algueira_escalada_2023_b_fb/en"
   }
  ]
 },
 {
  "nombre": "Algueira Pizarra",
  "bodega": "Algueira",
  "bodega_url": "https://www.adegaalgueira.com",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2021",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2021",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/algueira_pizarra_2021_t_c/en"
   }
  ]
 },
 {
  "nombre": "Finca Pombeiras Guímaro",
  "bodega": "Adegas Guímaro",
  "bodega_url": "https://www.guimaro.es",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2022",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/finca_pombeiras_guimaro_2022_t/en"
   }
  ]
 },
 {
  "nombre": "Gorvia",
  "bodega": "Bodegas y Viñedos Quinta da Muradella",
  "bodega_url": "https://xadigal.es/marca/quinta-da-muradella/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2019",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2019",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/gorvia_2019_t/en"
   }
  ]
 },
 {
  "nombre": "Pezas da Portela",
  "bodega": "Bodegas Valdesil",
  "bodega_url": "https://valdesil.com/",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2011"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/pezas_da_portela_2023_b_fb/es"
   }
  ]
 },
 {
  "nombre": "Asadoira",
  "bodega": "Bodegas Valdesil",
  "bodega_url": "https://valdesil.com/",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 94.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/asadoira_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Godeval 1986",
  "bodega": "Bodegas Godeval",
  "bodega_url": "https://godeval.com",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2024",
  "g": 89.9,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   91.0,
   93.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2024",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/godeval_1986_2024_b/es"
   },
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 91.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.wineenthusiast.com/buying-guide/godeval-2024-1986-godello-godello-valdeorras/"
   }
  ]
 },
 {
  "nombre": "Terras Gauda",
  "bodega": "Terras Gauda",
  "bodega_url": "https://www.terrasgauda.com/",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 89.6,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   91.0,
   92.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/terras_gauda_2024_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.bodeboca.it/vino/terras-gauda-2024"
   }
  ]
 },
 {
  "nombre": "Santiago Ruiz",
  "bodega": "Santiago Ruiz",
  "bodega_url": "https://bodegasantiagoruiz.com/vinos/santiago-ruiz/",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 89.6,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   91.0,
   92.0
  ],
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/santiago_ruiz_2024_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.noticiasdelvino.com/actualidad/2025/12/11/luisa-freire-enologa-de-santiago-ruiz-elegida-leyenda-del-ano-por-el-critico-tim-atkin-66842/"
   }
  ]
 },
 {
  "nombre": "La Val Arantei",
  "bodega": "Bodegas La Val",
  "bodega_url": "https://bodegaslaval.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 89.6,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   90.0,
   93.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/la_val_arantei_2024_b/en"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 93.0,
    "anada": "2024",
    "ed": "",
    "url": "https://bodegaslaval.com/en/noticias/la-val-tim-atkin-rias-baixas-2025/"
   }
  ]
 },
 {
  "nombre": "Nora",
  "bodega": "Viña Nora",
  "bodega_url": "https://www.vinanora.com/en/vino/nora-2/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 89.6,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   91.0,
   92.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/nora_2024_b/en"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "",
    "ed": "",
    "url": "https://smartbites.net/en/nora-rias-baixas.html"
   }
  ]
 },
 {
  "nombre": "Zárate Albariño",
  "bodega": "Zárate",
  "bodega_url": "https://www.zarate.es/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2015"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/zarate_albarino_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Albariño de Fefiñanes III Año",
  "bodega": "Bodegas del Palacio de Fefiñanes",
  "bodega_url": "https://www.fefinanes.com/en/the-winery/",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2022",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2021",
   "2019"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2022",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/albarino_de_fefinanes_iii_ano_2022_b/es"
   }
  ]
 },
 {
  "nombre": "Bágoa do Miño",
  "bodega": "Bodegas As Laxas",
  "bodega_url": "https://www.bodegasaslaxas.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 3,
  "nota": "",
  "guardia": false,
  "consenso": true,
  "horq": [
   90.0,
   91.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2023",
    "ed": "2024",
    "url": "https://guiapenin.wine/guide/wine/bagoa_do_mino_2023_b/en"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 91.0,
    "anada": "2023",
    "ed": "",
    "url": "https://www.bodeboca.pt/vinho/bagoa-mino-2023"
   },
   {
    "f": "suckling",
    "fn": "James Suckling",
    "raw": 91.0,
    "anada": "2023",
    "ed": "",
    "url": "https://www.bodeboca.pt/vinho/bagoa-mino-2023"
   }
  ]
 },
 {
  "nombre": "La Val Treixadura",
  "bodega": "Bodegas La Val",
  "bodega_url": "https://bodegaslaval.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 93.0,
    "anada": "2024",
    "ed": "",
    "url": "https://bodegaslaval.com/noticias/la-val-tim-atkin-rias-baixas-2025/"
   }
  ]
 },
 {
  "nombre": "Nora da Neve",
  "bodega": "Viña Nora",
  "bodega_url": "https://www.vinanora.com/en/vino/nora-2/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2020"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/nora_da_neve_2023_b_fb/en"
   }
  ]
 },
 {
  "nombre": "Sin Palabras El Molino",
  "bodega": "Adegas Castrobrey",
  "bodega_url": "https://www.castrobrey.com",
  "do": "Rías Baixas",
  "subzona": "Ribeira do Ulla",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/sin_palabras_el_molino_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Santiago Roma Albariño",
  "bodega": "Bodegas Santiago Roma",
  "bodega_url": "https://santiagoroma.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2016"
  ],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 93.0,
    "anada": "2024",
    "ed": "",
    "url": "https://vinchicago.com/products/santiago-roma-rias-baixas-albarino-2024"
   }
  ]
 },
 {
  "nombre": "Lalume",
  "bodega": "Dominio do Bibei",
  "bodega_url": "https://www.dominiodobibei.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "",
    "url": "https://guiapenin.wine/guide/wine/lalume_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Coto de Gomariz Finca O Figueiral",
  "bodega": "Coto de Gomariz",
  "bodega_url": "https://www.cotodegomariz.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2022",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/coto_de_gomariz_finca_o_figueiral_2022_b/en"
   }
  ]
 },
 {
  "nombre": "Finca Viñoa Embotellado Tardío",
  "bodega": "Bodega y Viñedos Pazo Casanova",
  "bodega_url": "https://pazocasanova.es",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2022",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2021"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/finca_vinoa_embotellado_tardio_2022_b/en"
   }
  ]
 },
 {
  "nombre": "Finca Viñoa Paraje Penaboa",
  "bodega": "Bodega y Viñedos Pazo Casanova",
  "bodega_url": "https://pazocasanova.es",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2020",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2020",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/finca_vinoa_paraje_penaboa_2020_b/en"
   }
  ]
 },
 {
  "nombre": "A Telleira Loureira",
  "bodega": "Bodegas Campante",
  "bodega_url": "https://www.campante.com",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/a_telleira_loureira_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Algueira Carravel",
  "bodega": "Algueira",
  "bodega_url": "https://www.adegaalgueira.com",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2019",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2019",
    "ed": "Guía Peñín 2025 (cata 2024)",
    "url": "https://guiapenin.wine/guide/wine/algueira_carravel_2019_t_c/en"
   }
  ]
 },
 {
  "nombre": "Algueira Finca Cortezada",
  "bodega": "Algueira",
  "bodega_url": "https://www.adegaalgueira.com",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2024",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2024",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/algueira_finca_cortezada_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Guímaro Mundin",
  "bodega": "Adegas Guímaro",
  "bodega_url": "https://www.guimaro.es",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2021",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2021",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/guimaro_mundin_2021_t/en"
   }
  ]
 },
 {
  "nombre": "Abadía da Cova Veitureira",
  "bodega": "Abadía da Cova",
  "bodega_url": "https://www.adegasmoure.com",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2022",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/abadia_da_cova_veitureira_2022_t/en"
   }
  ]
 },
 {
  "nombre": "Abadía da Cova Loia",
  "bodega": "Abadía da Cova",
  "bodega_url": "https://www.adegasmoure.com",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/abadia_da_cova_loia_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Quinta da Muradella",
  "bodega": "Bodegas y Viñedos Quinta da Muradella",
  "bodega_url": "https://xadigal.es/marca/quinta-da-muradella/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2021",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [
   "2018",
   "2012"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2021",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/quinta_da_muradella_2021_b/en"
   }
  ]
 },
 {
  "nombre": "Quinta da Muradella Verdello Antiguo",
  "bodega": "Bodegas y Viñedos Quinta da Muradella",
  "bodega_url": "https://xadigal.es/marca/quinta-da-muradella/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2021",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2021",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/quinta_da_muradella_verdello_antiguo_2021_b/en"
   }
  ]
 },
 {
  "nombre": "Quinta da Muradella Bastardo",
  "bodega": "Bodegas y Viñedos Quinta da Muradella",
  "bodega_url": "https://xadigal.es/marca/quinta-da-muradella/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2022",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2022",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/quinta_da_muradella_bastardo_2022_t/en"
   }
  ]
 },
 {
  "nombre": "Louro do Bolo",
  "bodega": "Rafael Palacios",
  "bodega_url": "https://www.rafaelpalacios.com/los-vinos",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2024",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2024",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/louro_do_bolo_godello_2024_b/es"
   }
  ]
 },
 {
  "nombre": "A Coroa 200 Cestos",
  "bodega": "Adega A Coroa",
  "bodega_url": "https://acoroa.com",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2022",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2022",
    "ed": "Cata 2024",
    "url": "https://guiapenin.wine/guide/wine/a_coroa_200_cestos_2022_b_fb/es"
   }
  ]
 },
 {
  "nombre": "Regueirón",
  "bodega": "Virgen del Galir",
  "bodega_url": "https://virgendelgalir.com/",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/regueiron_2023_b/es"
   }
  ]
 },
 {
  "nombre": "As 2 Ladeiras",
  "bodega": "Viña Somoza",
  "bodega_url": "https://vinosomoza.com/",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/as_2_ladeiras_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Guitián Godello Fermentado en Barrica",
  "bodega": "Bodega La Tapada",
  "bodega_url": "https://www.guitianvinos.com",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 93.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/guitian_godello_2023_b_fb/es"
   }
  ]
 },
 {
  "nombre": "Forjas del Salnés Leirana",
  "bodega": "Forjas del Salnés",
  "bodega_url": "",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2025",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 93.0,
    "anada": "2025",
    "ed": "",
    "url": "https://www.botilia.gr/en/p/white-wine/Forjas-Del-Salnes-Leirana-Albarino-Rias-Baixas"
   }
  ]
 },
 {
  "nombre": "Castro Martín Family Estate",
  "bodega": "Bodegas Castro Martín",
  "bodega_url": "https://bodegascastromartin.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2022",
  "g": 89.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 93.0,
    "anada": "2022",
    "ed": "",
    "url": "https://bodegascastromartin.com/category/press?lang=en"
   }
  ]
 },
 {
  "nombre": "Mar de Frades Albariño",
  "bodega": "Bodegas Mar de Frades",
  "bodega_url": "https://www.mardefrades.es",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2022",
   "2020"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/mar_de_frades_albarino_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Granbazán Limousin",
  "bodega": "Bodega Granbazán",
  "bodega_url": "https://www.bodegasgranbazan.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2022",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2020",
   "2018"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2022",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/granbazan_limousin_2022_b/es"
   }
  ]
 },
 {
  "nombre": "Paco & Lola",
  "bodega": "Paco & Lola",
  "bodega_url": "https://pacolola.com/en/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   90.0,
   91.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/paco__lola_2024_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 91.0,
    "anada": "2024",
    "ed": "",
    "url": "https://whwc.com/paco-lola-albarino-rias-baixas-2024"
   }
  ]
 },
 {
  "nombre": "La Val Albariño",
  "bodega": "Bodegas La Val",
  "bodega_url": "https://bodegaslaval.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   90.0,
   91.0
  ],
  "otras": [
   "2023",
   "2020"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/la_val_albarino_2024_b/es"
   },
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 91.0,
    "anada": "2024",
    "ed": "",
    "url": "https://bodegaslaval.com/en/noticias/la-val-tim-atkin-rias-baixas-2025/"
   }
  ]
 },
 {
  "nombre": "Leirana",
  "bodega": "Bodegas Forjas del Salnés",
  "bodega_url": "https://www.instagram.com/bodegaforjasdelsalnes/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/leirana_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Laxas",
  "bodega": "Bodegas As Laxas",
  "bodega_url": "https://www.bodegasaslaxas.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2018"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/laxas_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Miña Vida",
  "bodega": "Pazo Pondal",
  "bodega_url": "http://pazopondal.com/en/winery/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/mina_vida_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Serra da Estrela",
  "bodega": "Adegas Valmiñor",
  "bodega_url": "https://adegasvalminor.com",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2025",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2024"
  ],
  "fuentes": [
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 92.0,
    "anada": "2025",
    "ed": "",
    "url": "https://www.winemag.com/buying-guide/serra-da-estrela-2025-albarino-albarino-rias-baixas/"
   }
  ]
 },
 {
  "nombre": "Mar de Envero sobre Lías",
  "bodega": "Mar de Envero",
  "bodega_url": "https://mardeenvero.es/",
  "do": "Rías Baixas",
  "subzona": "Ribeira do Ulla",
  "anada": "2023",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/mar_de_envero_sobre_lias_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Eidos de Padriñán",
  "bodega": "Adega Eidos",
  "bodega_url": "https://adegaeidos.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/eidos_de_padrinan_2024_b_1/en"
   }
  ]
 },
 {
  "nombre": "Attis Lías Finas",
  "bodega": "Attis Bodegas y Viñedos",
  "bodega_url": "https://attisbyv.es",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/attis_lias_finas_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Desconcierto Albariño",
  "bodega": "Cambados Urban Winery",
  "bodega_url": "https://cambadosurbanwinery.com/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/desconcierto_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Silandeiro Albariño Granítico",
  "bodega": "Rectoral do Umia",
  "bodega_url": "https://rectoraldoumia.com/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/silandeiro_albarino_granitico_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Coto de Gomariz",
  "bodega": "Coto de Gomariz",
  "bodega_url": "https://www.cotodegomariz.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2022",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2010"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2022",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/coto_de_gomariz_2022_b/en"
   }
  ]
 },
 {
  "nombre": "Ponte da Boga Pizarras y Esquistos",
  "bodega": "Adega Ponte da Boga",
  "bodega_url": "https://pontedaboga.es",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2022",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2021"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/ponte_da_boga_pizarras_y_esquistos_2022_t/en"
   }
  ]
 },
 {
  "nombre": "Regina Viarum Expresión",
  "bodega": "Regina Viarum",
  "bodega_url": "https://reginaviarum.es/en/",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2022",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2019"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/regina_viarum_expresion_2022_t_ba/en"
   }
  ]
 },
 {
  "nombre": "Pazo de Monterrey Raúl Boo Godello",
  "bodega": "Bodega Pazos del Rey",
  "bodega_url": "https://www.pazosdelrey.com",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2023",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2023",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/pazo_de_monterrey_raul_boo_godello_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Pazo de Monterrey Raúl Boo Mencía",
  "bodega": "Bodega Pazos del Rey",
  "bodega_url": "https://www.pazosdelrey.com",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2022",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2022",
    "ed": "Guía Peñín 2024",
    "url": "https://guiapenin.wine/guide/wine/pazo_de_monterrey_raul_boo_mencia_2022_t/en"
   }
  ]
 },
 {
  "nombre": "Godello en Lágrimas de los Bancales de Olivedo",
  "bodega": "Bodegas Sampayolo",
  "bodega_url": "https://sampayolo.com",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2023",
    "ed": "Cata 2024",
    "url": "https://guiapenin.wine/guide/wine/sampayolo_godello_en_lagrimas_de_los_bancales_de_olivedo_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Ededia",
  "bodega": "Viña Somoza",
  "bodega_url": "https://vinosomoza.com/",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/ededia_2023_b_ba/es"
   }
  ]
 },
 {
  "nombre": "Martín Códax Lías",
  "bodega": "Bodegas Martín Códax",
  "bodega_url": "https://www.martincodax.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2022",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "2022",
    "ed": "",
    "url": "https://www.lavozdegalicia.es/noticia/somosagro/agricultura/2025/12/03/tim-atkin-elige-martin-codax-cooperativa-ano/00031764760367797143204.htm"
   }
  ]
 },
 {
  "nombre": "Attis Xión",
  "bodega": "Attis Bodegas y Viñedos",
  "bodega_url": "https://attisbyv.es",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "2024",
    "ed": "",
    "url": "https://vinogrande.pt/es/products/attis-xion-albarino-rias-baixas-2024"
   }
  ]
 },
 {
  "nombre": "Fefiñanes 1583",
  "bodega": "Bodegas del Palacio de Fefiñanes",
  "bodega_url": "https://www.fefinanes.com/en/the-winery/",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2024",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 92.0,
    "anada": "2024",
    "ed": "",
    "url": "https://guiapenin.wine/guide/wine/1583_albarino_de_fefinanes_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Alberto Nanclares",
  "bodega": "Nanclares y Prieto",
  "bodega_url": "https://nanclaresyprieto.es/",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2022",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "2022",
    "ed": "",
    "url": "https://www.bodeboca.it/vino/alberto-nanclares-2022"
   }
  ]
 },
 {
  "nombre": "Mencía Expresión",
  "bodega": "Regina Viarum",
  "bodega_url": "https://reginaviarum.es/en/",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2021",
  "g": 88.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 92.0,
    "anada": "2021",
    "ed": "",
    "url": "https://www.wineenthusiast.com/buying-guide/bodegas-regina-viarum-2021-expresion-mencia-mencia-ribeira-sacra/"
   }
  ]
 },
 {
  "nombre": "Pazo San Mauro",
  "bodega": "Pazo San Mauro (Marqués de Vargas)",
  "bodega_url": "https://www.marquesdevargas.com/es/bodegas/bodega-pazo-san-mauro/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2020",
  "g": 88.6,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": [
   88.0,
   92.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 92.0,
    "anada": "",
    "ed": "",
    "url": "https://araex.com/vinos/pazo-de-san-mauro/"
   },
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 88.0,
    "anada": "2020",
    "ed": "",
    "url": "https://www.winemag.com/buying-guide/pazo-san-mauro-2020-albarino-rias-baixas/"
   }
  ]
 },
 {
  "nombre": "Fillaboa",
  "bodega": "Bodegas Fillaboa",
  "bodega_url": "https://bodegasfillaboa.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/fillaboa_2024_b/es"
   }
  ]
 },
 {
  "nombre": "1583 Albariño de Fefiñanes",
  "bodega": "Bodegas del Palacio de Fefiñanes",
  "bodega_url": "https://www.fefinanes.com/en/the-winery/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/1583_albarino_de_fefinanes_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Morgadío",
  "bodega": "Adegas Morgadío",
  "bodega_url": "https://bodegasgrm.com/morgadio/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2021"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/morgadio_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Albariño Do Ferreiro",
  "bodega": "Bodegas Gerardo Méndez",
  "bodega_url": "https://bodegasgerardomendez.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2021",
   "2020"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/albarino_do_ferreiro_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Condado Laxas",
  "bodega": "Bodegas As Laxas",
  "bodega_url": "https://www.bodegasaslaxas.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "2024",
    "url": "https://guiapenin.wine/guide/wine/condado_laxas_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Eidosela Selección",
  "bodega": "Bodegas Eidosela",
  "bodega_url": "https://bodegaseidosela.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/eidosela_seleccion_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Manuel D’Amaro Albariño",
  "bodega": "Señorío de Rubiós",
  "bodega_url": "https://www.srubios.com/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/manuel_damaro_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Valmiñor",
  "bodega": "Adegas Valmiñor",
  "bodega_url": "https://adegasvalminor.com",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2025",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2024"
  ],
  "fuentes": [
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 91.0,
    "anada": "2025",
    "ed": "",
    "url": "https://www.winemag.com/buying-guide/valminor-2025-albarino-albarino-rias-baixas/"
   }
  ]
 },
 {
  "nombre": "Altos de Torona Barrica",
  "bodega": "Altos de Torona",
  "bodega_url": "https://altosdetorona.com",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/altos_de_torona_2023_b_ba/en"
   }
  ]
 },
 {
  "nombre": "Gran Novas Albariño",
  "bodega": "Bodegas Aldea de Abaixo",
  "bodega_url": "http://www.adegasnovas.com",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/gran_novas_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Pazo de Seoane O Rosal",
  "bodega": "Lagar de Cervera",
  "bodega_url": "https://www.riojalta.com/en/wines_lagar-de-fornelos/lagar-de-cervera/",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/pazo_de_seoane_o_rosal_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Quinta de Couselo",
  "bodega": "Quinta de Couselo",
  "bodega_url": "https://quintacouselo.com/",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2022",
   "2016"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/quinta_de_couselo_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Sin Palabras",
  "bodega": "Adegas Castrobrey",
  "bodega_url": "https://www.castrobrey.com",
  "do": "Rías Baixas",
  "subzona": "Ribeira do Ulla",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2014"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/sin_palabras_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Veigas de Padriñán",
  "bodega": "Adega Eidos",
  "bodega_url": "https://adegaeidos.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2009"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/veigas_de_padrinan_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Terra de Asorei",
  "bodega": "Adegas Terra de Asorei",
  "bodega_url": "https://www.terradeasorei.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/terra_de_asorei_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Albariño de Fefiñanes",
  "bodega": "Bodegas del Palacio de Fefiñanes",
  "bodega_url": "https://www.fefinanes.com/en/the-winery/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2022"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/albarino_de_fefinanes_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Baladiña",
  "bodega": "Lagar de Besada",
  "bodega_url": "https://www.lagardebesada.com/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/baladina_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Maior de Mendoza sobre Lías",
  "bodega": "Maior de Mendoza",
  "bodega_url": "https://maiordemendoza.com/en/home/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/maior_de_mendoza_sobre_lias_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Vía Romana do Camiño Mencía Garda",
  "bodega": "Vía Romana | Méndez-Rojo",
  "bodega_url": "https://www.mendezrojo.com/",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2022",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2022",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/via_romana_do_camino_mencia_garda_2022_t/en"
   }
  ]
 },
 {
  "nombre": "Vía Romana do Camiño Godello",
  "bodega": "Vía Romana | Méndez-Rojo",
  "bodega_url": "https://www.mendezrojo.com/",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/via_romana_do_camino_godello_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Luxuria",
  "bodega": "Vinos Con Personalidad - Vinos de Guarda de Galicia",
  "bodega_url": "https://www.vinosconpersonalidad.com/en/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/luxuria_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Ladairo Fermentado en Barrica Semiseco",
  "bodega": "Bodega Ladairo",
  "bodega_url": "https://bodegasladairo.com",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2021"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "",
    "url": "https://guiapenin.wine/guide/wine/ladairo_2023_b_fb_ss/en"
   }
  ]
 },
 {
  "nombre": "Joaquín Rebolledo Finca Trasdairelas",
  "bodega": "Joaquín Rebolledo",
  "bodega_url": "https://joaquinrebolledo.com/",
  "do": "Valdeorras",
  "subzona": "",
  "anada": "2023",
  "g": 88.4,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 91.0,
    "anada": "2023",
    "ed": "Cata 2025",
    "url": "https://guiapenin.wine/guide/wine/joaquin_rebolledo_finca_trasdairelas_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Leira Pondal",
  "bodega": "Pazo Pondal",
  "bodega_url": "http://pazopondal.com/en/winery/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 88.0,
  "banda": "muybueno",
  "estado": "ok",
  "nf": 2,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": [
   88.0,
   90.0
  ],
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 88.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/leira_pondal_2024_b/en"
   },
   {
    "f": "suckling",
    "fn": "James Suckling",
    "raw": 90.0,
    "anada": "",
    "ed": "",
    "url": "http://pazopondal.com/wp-content/uploads/2015/07/ficha-de-cata-Leira-Pondal-ENG.pdf"
   }
  ]
 },
 {
  "nombre": "Pazo San Mauro Albariño",
  "bodega": "Bodega Pazo de San Mauro",
  "bodega_url": "https://www.pazosanmauro.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2020"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/pazo_san_mauro_albarino_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Turonia",
  "bodega": "Quinta de Couselo",
  "bodega_url": "https://quintacouselo.com/",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/turonia_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Abadía de San Campio",
  "bodega": "Terras Gauda",
  "bodega_url": "https://www.terrasgauda.com/",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022",
   "2020"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/abadia_de_san_campio_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Val Do Sosego Albariño",
  "bodega": "Bodegas As Laxas",
  "bodega_url": "https://www.bodegasaslaxas.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2018"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/val_do_sosego_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Eidosela Albariño",
  "bodega": "Bodegas Eidosela",
  "bodega_url": "https://bodegaseidosela.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/eidosela_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Señorío de Rubiós Albariño",
  "bodega": "Señorío de Rubiós",
  "bodega_url": "https://www.srubios.com/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/senorio_de_rubios_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Torroxal Albariño",
  "bodega": "Adegas Valmiñor",
  "bodega_url": "https://adegasvalminor.com",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2018"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/torroxal_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Altos de Torona Caiño",
  "bodega": "Altos de Torona",
  "bodega_url": "https://altosdetorona.com",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2023",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/altos_de_torona_caino_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Altos de Torona Rosal",
  "bodega": "Altos de Torona",
  "bodega_url": "https://altosdetorona.com",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/altos_de_torona_rosal_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Rosa Ruiz",
  "bodega": "Santiago Ruiz",
  "bodega_url": "https://bodegasantiagoruiz.com/vinos/santiago-ruiz/",
  "do": "Rías Baixas",
  "subzona": "O Rosal",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/rosa_ruiz_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Troupe",
  "bodega": "Mar de Envero",
  "bodega_url": "https://mardeenvero.es/",
  "do": "Rías Baixas",
  "subzona": "Ribeira do Ulla",
  "anada": "2023",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/troupe_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Martín Códax",
  "bodega": "Bodegas Martín Códax",
  "bodega_url": "https://www.martincodax.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2025",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2024",
   "2018"
  ],
  "fuentes": [
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 90.0,
    "anada": "2025",
    "ed": "",
    "url": "https://www.winemag.com/buying-guide/martin-codax-2025-albarino-albarino-rias-baixas/"
   }
  ]
 },
 {
  "nombre": "Bouza Do Rei Albariño",
  "bodega": "Bouza do Rei",
  "bodega_url": "https://www.bouzadorei.com/en/our-winery/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/bouza_do_rei_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Rectoral do Umia Albariño Sobre Lías",
  "bodega": "Rectoral do Umia",
  "bodega_url": "https://rectoraldoumia.com/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2023",
    "ed": "2024",
    "url": "https://guiapenin.wine/guide/wine/rectoral_do_umia_albarino_sobre_lias_val_do_salnes_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Adega Viña Almirante",
  "bodega": "Viña Almirante",
  "bodega_url": "https://vinaalmirante.com/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/adega_vina_almirante_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Sameirás",
  "bodega": "Adega Sameirás",
  "bodega_url": "http://www.adegasameiras.com",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2023",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2023",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/sameiras_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Beade Primacía",
  "bodega": "Señorío de Beade",
  "bodega_url": "https://www.beadeprimacia.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/beade_primacia_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Ramón Do Casar Treixadura",
  "bodega": "Ramón do Casar",
  "bodega_url": "https://ramondocasar.es/en/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "Guía Peñín 2026",
    "url": "https://guiapenin.wine/guide/wine/ramon_do_casar_treixadura_2024_b/en"
   }
  ]
 },
 {
  "nombre": "G Godello Ponte da Boga",
  "bodega": "Adega Ponte da Boga",
  "bodega_url": "https://pontedaboga.es",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2023",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2023",
    "ed": "Guía Peñín 2025 (cata 2024)",
    "url": "https://guiapenin.wine/guide/wine/g_godello_ponte_da_boga_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Regina Viarum Finca La Capitana",
  "bodega": "Regina Viarum",
  "bodega_url": "https://reginaviarum.es/en/",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2021",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2021",
    "ed": "Guía Peñín 2026 (cata 2025)",
    "url": "https://guiapenin.wine/guide/wine/regina_viarum_finca_la_capitana_2021_t_c/en"
   }
  ]
 },
 {
  "nombre": "Ladairo Crianza",
  "bodega": "Bodega Ladairo",
  "bodega_url": "https://bodegasladairo.com",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2022",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2022",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/ladairo_2022_t_c/en"
   }
  ]
 },
 {
  "nombre": "Ladairo Colección Familia Godello & Treixadura",
  "bodega": "Bodega Ladairo",
  "bodega_url": "https://bodegasladairo.com",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2024",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/ladairo_coleccion_familia_godello__treixadura_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Pazo de Monterrey Mencía",
  "bodega": "Bodega Pazos del Rey",
  "bodega_url": "https://www.pazosdelrey.com",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2023",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2021"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2023",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/pazo_de_monterrey_mencia_2023_t/en"
   }
  ]
 },
 {
  "nombre": "Tres Mulleres Godello",
  "bodega": "Bodegas Triay",
  "bodega_url": "https://www.bodegastriay.es/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2023",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2023",
    "ed": "Guía Peñín 2025",
    "url": "https://guiapenin.wine/guide/wine/tres_mulleres_godello_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Quintas das Tapias Treixadura",
  "bodega": "Bodega Tapias Mariñán",
  "bodega_url": "https://www.xn--tapiasmarian-jhb.com",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2022",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 90.0,
    "anada": "2022",
    "ed": "Guía Peñín 2024",
    "url": "https://guiapenin.wine/guide/wine/quintas_das_tapias_treixadura_2022_b/en"
   }
  ]
 },
 {
  "nombre": "Quinta de Couselo Turonia",
  "bodega": "Quinta de Couselo",
  "bodega_url": "https://quintacouselo.com/",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2024",
  "g": 87.9,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "atkin",
    "fn": "Tim Atkin",
    "raw": 90.0,
    "anada": "2024",
    "ed": "",
    "url": "https://www.bodeboca.com/vino/turonia-2024"
   }
  ]
 },
 {
  "nombre": "Condes de Albarei Albariño",
  "bodega": "Adega Condes de Albarei",
  "bodega_url": "https://condesdealbarei.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 87.5,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2019"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 89.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/condes_de_albarei_albarino_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Castro Martín Sobre Lías",
  "bodega": "Bodegas Castro Martín",
  "bodega_url": "https://bodegascastromartin.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 87.5,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 89.0,
    "anada": "2023",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/castro_martin_sobre_lias_2023_b/es"
   }
  ]
 },
 {
  "nombre": "Puerta Santa",
  "bodega": "Adegas Morgadío",
  "bodega_url": "https://bodegasgrm.com/morgadio/",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 87.5,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 89.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/puerta_santa_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Torre La Moreira",
  "bodega": "Bodegas Marqués de Vizhoja",
  "bodega_url": "https://bodegasmarquesdevizhoja.com",
  "do": "Rías Baixas",
  "subzona": "Condado do Tea",
  "anada": "2024",
  "g": 87.5,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022",
   "2021"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 89.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/torre_la_moreira_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Benito Santos Albariño",
  "bodega": "Benito Santos",
  "bodega_url": "https://www.benitosantos.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2023",
  "g": 87.5,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 89.0,
    "anada": "2023",
    "ed": "2024",
    "url": "https://guiapenin.wine/guide/wine/benito_santos_albarino_2023_b/en"
   }
  ]
 },
 {
  "nombre": "Segrel Albariño",
  "bodega": "Bodegas Pablo Padín",
  "bodega_url": "https://pablopadin.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 87.5,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 89.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/segrel_albarino_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Viña Cartín",
  "bodega": "Viña Cartín",
  "bodega_url": "https://www.terrasdelantano.com/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 87.5,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 89.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/vina_cartin_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Condes de Albarei",
  "bodega": "Bodegas Condes de Albarei",
  "bodega_url": "https://condesdealbarei.com",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 87.5,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2022"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 89.0,
    "anada": "2024",
    "ed": "",
    "url": "https://guiapenin.wine/guide/wine/condes_de_albarei_albarino_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Veiga Naúm",
  "bodega": "Veiga Naúm",
  "bodega_url": "https://www.bodegasriojanas.com/bodegas/bodega-veiga-naum/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 87.0,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [
   "2023",
   "2021"
  ],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 88.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/veiga_naum_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Lagar de Besada",
  "bodega": "Lagar de Besada",
  "bodega_url": "https://www.lagardebesada.com/",
  "do": "Rías Baixas",
  "subzona": "Val do Salnés",
  "anada": "2024",
  "g": 87.0,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 88.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/lagar_de_besada_2024_b/es"
   }
  ]
 },
 {
  "nombre": "Alargo",
  "bodega": "Gómez y Rial",
  "bodega_url": "",
  "do": "Rías Baixas",
  "subzona": "Ribeira do Ulla",
  "anada": "2024",
  "g": 87.0,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 88.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/alargo_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Caralludo",
  "bodega": "Mar de Envero",
  "bodega_url": "https://mardeenvero.es/",
  "do": "Rías Baixas",
  "subzona": "Ribeira do Ulla",
  "anada": "2024",
  "g": 87.0,
  "banda": "muybueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 88.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/caralludo_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Compostelae",
  "bodega": "Gómez y Rial",
  "bodega_url": "",
  "do": "Rías Baixas",
  "subzona": "Ribeira do Ulla",
  "anada": "2024",
  "g": 86.5,
  "banda": "bueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": false,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "penin",
    "fn": "Guía Peñín",
    "raw": 87.0,
    "anada": "2024",
    "ed": "2025",
    "url": "https://guiapenin.wine/guide/wine/compostelae_2024_b/en"
   }
  ]
 },
 {
  "nombre": "Castro Martin Family Estate Selection",
  "bodega": "Bodegas Castro Martin",
  "bodega_url": "https://bodegascastromartin.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2013",
  "g": 85.0,
  "banda": "bueno",
  "estado": "dato_unico",
  "nf": 1,
  "nota": "",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": [
   {
    "f": "we",
    "fn": "Wine Enthusiast",
    "raw": 84.0,
    "anada": "2013",
    "ed": "",
    "url": "https://www.wineenthusiast.com/buying-guide/castro-martin-2013-family-estate-selection-albarino-rias-baixas/"
   }
  ]
 },
 {
  "nombre": "Granbazán Don Álvaro de Bazán",
  "bodega": "Bodega Granbazán",
  "bodega_url": "https://www.bodegasgranbazan.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "2021",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "Fai un Sol de Carallo",
  "bodega": "Bodegas El Paraguas",
  "bodega_url": "https://www.bodegaselparaguas.com",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2021",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "Armán Finca Misenhora",
  "bodega": "Casal de Armán",
  "bodega_url": "https://www.bodegascasaldearman.com/",
  "do": "Ribeiro",
  "subzona": "",
  "anada": "2021",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "Algueira Patrimonio",
  "bodega": "Algueira",
  "bodega_url": "https://www.adegaalgueira.com",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2020",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "Abadía da Cova Penafión",
  "bodega": "Abadía da Cova",
  "bodega_url": "https://www.adegasmoure.com",
  "do": "Ribeira Sacra",
  "subzona": "",
  "anada": "2021",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "Gorvia Fermentado en Barrica",
  "bodega": "Bodegas y Viñedos Quinta da Muradella",
  "bodega_url": "https://xadigal.es/marca/quinta-da-muradella/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2019",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "Alanda Barrica",
  "bodega": "Bodegas y Viñedos Quinta da Muradella",
  "bodega_url": "https://xadigal.es/marca/quinta-da-muradella/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2021",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "J.L. Vilela Ladairo Crianza",
  "bodega": "Bodega Ladairo",
  "bodega_url": "https://bodegasladairo.com",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2020",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "Triay 38",
  "bodega": "Bodegas Triay",
  "bodega_url": "https://www.bodegastriay.es/",
  "do": "Monterrei",
  "subzona": "",
  "anada": "2021",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 },
 {
  "nombre": "Terra de Asorei Pago de Xoán",
  "bodega": "Adegas Terra de Asorei",
  "bodega_url": "https://www.terradeasorei.com",
  "do": "Rías Baixas",
  "subzona": "",
  "anada": "",
  "g": null,
  "banda": "sin",
  "estado": "anada_historica",
  "nf": 0,
  "nota": "La puntuación corresponde a una añada que ya no está a la venta (verificado contra la web de la bodega).",
  "guardia": true,
  "consenso": false,
  "horq": null,
  "otras": [],
  "fuentes": []
 }
];
