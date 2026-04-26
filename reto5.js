function organizeShoes(shoes) {

    //mapa para contar la cantidad de botas izquierdas y derechas por talla
    const shoeMap = {};

    //array para almacenar las tallas de los pares encontrados
    const pairs = [];

    //se cuenta la cantidad de botas izquierdas y derechas por talla
    for (const shoe of shoes) {
        const { type, size } = shoe;

        //si la talla no existe se inicializa
        if (!shoeMap[size]) {
            shoeMap[size] = { I: 0, R: 0 };
        }

        //se incrementa dependiendo del tipo de bota
        shoeMap[size][type]++;
    }

    //aqui se calculan los pares por talla y se agregan al resultado
    for (const size in shoeMap) {
        const { I, R } = shoeMap[size];

        //aqui se guarda la cantidad de pares que se pueden formar y el math asegura que no se cuenten pares que no etan completos
        const totalPairs = Math.min(I, R);

        //se agrega al resultado la cantidad de pares encontrados por talla
        for (let i = 0; i < totalPairs; i++) {
            //se castea a numero porque las claves del objeto son strings
            pairs.push(Number(size));
        }
    }

    return pairs;
}

// Pruebas de validación:
const shoes1 = [
    { type: 'I', size: 38 },
    { type: 'R', size: 38 },
    { type: 'R', size: 42 },
    { type: 'I', size: 41 },
    { type: 'I', size: 42 }
];
console.log(organizeShoes(shoes1)); // [38, 42]

const shoes2 = [
    { type: 'I', size: 38 },
    { type: 'R', size: 38 },
    { type: 'I', size: 38 },
    { type: 'I', size: 38 },
    { type: 'R', size: 38 }
];
console.log(organizeShoes(shoes2)); // [38, 38]

const shoes3 = [
    { type: 'I', size: 38 },
    { type: 'R', size: 36 },
    { type: 'R', size: 42 },
    { type: 'I', size: 41 },
    { type: 'I', size: 43 }
];
console.log(organizeShoes(shoes3)); // []