
const maquinas = [
    {
        nombre: "Trompos",
        descripcion: "Mezcladoras de concreto",
        modelos: [
            "Media bolsa",
            "1 bolsa",
            "Bolsa y media",
            "2 bolsas"
        ]
    },
    {
        nombre: "Winches",
        descripcion: "Máquinas y equipos de elevación",
        modelos: [
            "Modelo 1",
            "Modelo 2"
        ]
    },
    {
        nombre: "Otras máquinas",
        descripcion: "Otros equipos y estructuras",
        modelos: [
            "Modelo 1"
        ]
    }
];

const categorias = [
    ["Medidas de corte", "medidas-corte"],
    ["Trazados", "trazados"],
    ["Perforaciones", "perforaciones"],
    ["Planchas", "planchas"],
    ["Tubos", "tubos"],
    ["Piezas y accesorios", "piezas-accesorios"],
    ["Planos y dibujos técnicos", "planos"]
];

// Aquí agregarás tus registros.
// No se incluyen medidas de ejemplo para evitar confusiones.



const registros = [
    {
        maquina: "Trompos",
        modelo: "Bolsa y media",
        categoria: "medidas-corte",
        codigo: "TR-001",
        pieza: "Cortes para cilindro de la olla",

        planchaOriginal: "240 x 120 cm",

        procedimiento: [
            {
                paso: 1,
                titulo: "Corte de largo",
                detalle: "Cortar la plancha a 150 cm de largo."
            },
            {
                paso: 2,
                titulo: "Corte de ancho",
                detalle: "De la sección de 150 x 88 cm, dividir el ancho en dos partes de 44 cm."
            },
            {
                paso: 3,
                titulo: "Aprovechamiento del sobrante",
                detalle: "Del sobrante de 90 x 120 cm, cortar a 88 cm y dividir en dos partes de 44 cm."
            }
        ],

        medida: "150 x 44",
        cantidad: 2,
        unidad: "cm",

        piezasAdicionales: [
            {
                nombre: "Corte del sobrante",
                medida: "120 x 44",
                cantidad: 2
            }
        ],

        descripcion: "De una plancha estándar de 240 x 120 cm se obtienen cuatro piezas.",

        imagen: "",
        plano: ""
    },


    {
        maquina: "Trompos",
        modelo: "Bolsa y media",
        categoria: "medidas-corte",
        codigo: "TR-002",
        pieza: "Corte para tapa de la olla",

        planchaOriginal: "120 x 240 cm",
        grosor: "4 mm",

        procedimiento: [
            {
                paso: 1,
                titulo: "Corte de largo",
                detalle: "Cortar la plancha a 190 cm de largo."
            },
            {
                paso: 2,
                titulo: "Segundo corte",
                detalle: "Girar la plancha y cortar a 95 cm."
            },
            {
                paso: 3,
                titulo: "Tercer corte",
                detalle: "Girar nuevamente y cortar a 95 cm."
            }
        ],

        medida: "95 x 95",
        cantidad: 2,
        unidad: "cm",

        descripcion: "Plancha de 4 mm de grosor. Se obtienen dos piezas de 95 x 95 cm.",

        imagen: "",
        plano: ""
    }

];


