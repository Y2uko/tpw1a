/** Struktura záznamu tvůrce načítaného ze souboru creators.json. */
export interface Creator {
    id: string; // Stabilní identifikátor použitý v URL a ve vazbách na díla.
    name: string; // Jméno zobrazené na kartách a profilech.
    role: string; // Profesní označení autora.
    bio: string; // Stručný životopis pro kartu i stránku profilu.
    image: string; // Cesta k portrétu v adresáři public.
    quote?: string; // Citát je volitelný; profil se vykreslí i bez něj.
}

/** Struktura díla v galerii; volitelná pole určují projekty s vlastní stránkou detailu. */
export interface GalleryItem {
    id: number;
    creatorId: string;
    artist: string;
    title: string;
    image: string;
    alt: string;
    type?: string; // Označí hlavní dílo jako projekt, například manga nebo game art.
    workSlug?: string; // Sdružuje související obrázky a určuje adresu detailní stránky.
    summary?: string; // Úvodní popis projektu použitý na jeho detailu.
}
