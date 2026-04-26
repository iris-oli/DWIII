import fetch from 'node-fetch';
import chalk from 'chalk';

function traduzStatus(status) {
    switch (status) {
        case 200:
            return chalk.green("Site no ar e operante!");
        
        case 400:
        case 404:
            return chalk.red("Página não encontrada.");
        
        case 500:
            return chalk.yellow("Erro interno no servidor do site.");
        
        default:
            return chalk.gray(`Status desconhecido: ${status}`);
    }
}
export async function validaLinks(listaLinks) {
    const resultados = [];

    for (let url of listaLinks) {
        try {
            const response = await fetch(url);
            const status = response.status;

            // 👇 COLOCA AQUI
            console.log(`URL: ${url}`);
            console.log(`Status: ${traduzStatus(status)}`);
            console.log('------------------------');

            resultados.push({
                url,
                status: traduzStatus(status)
            });

        } catch (erro) {

            console.log(`URL: ${url}`);
            console.log(`Status: ${chalk.red("Domínio inexistente ou erro de rede.")}`);
            console.log('------------------------');

            resultados.push({
                url,
                status: chalk.red("Domínio inexistente ou erro de rede.")
            });
        }
    }

    return resultados;
}