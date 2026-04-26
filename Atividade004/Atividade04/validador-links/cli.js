import { pegaLinks } from './leitor.js';
import { validaLinks } from './httpValidacao.js';

const entrada = process.argv[2];

async function main() {
    if (!entrada) {
        console.log("❌ Você precisa passar uma URL ou arquivo.");
        return;
    }

    const links = await pegaLinks(entrada);
    const resultados = await validaLinks(links);

    console.log(resultados);
}

main();