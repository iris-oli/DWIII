import fs from 'fs/promises';

function extraiLinks(texto) {
    const regex = /(https?:\/\/[^\s]+)/g;
    return texto.match(regex) || [];
}

export async function pegaLinks(entrada) {
    try {
        if (entrada.startsWith("http")) {
            return [entrada];
        }

        const texto = await fs.readFile(entrada, 'utf-8');
        return extraiLinks(texto);

    } catch (erro) {
        throw new Error("Erro ao ler arquivo ou entrada inválida.");
    }
}