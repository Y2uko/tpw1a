/**
 * Vytvoří relativní odkaz vzhledem k aktuální vygenerované stránce.
 * Díky tomu fungují i vnořené stránky při nasazení do podsložky nebo při otevření buildu.
 */
export function getRelativePath(path: string, currentPath: string): string {
    // Počet částí URL určí, kolikrát je třeba vystoupat z vnořeného adresáře.
    const depth = currentPath.split('/').filter(Boolean).length;
    const prefix = depth > 0 ? '../'.repeat(depth) : './';
    // Vstupní cesty v datech jsou kořenové (začínají lomítkem); relativní URL ho nepotřebuje.
    const relativePath = path.replace(/^\/+/, '');
    // Cesta na adresář se v produkčním výstupu převede na odpovídající soubor index.html.
    const staticPath =
        import.meta.env.PROD && (relativePath === '' || relativePath.endsWith('/'))
            ? `${relativePath}index.html`
            : relativePath;

    return `${prefix}${staticPath}`;
}
