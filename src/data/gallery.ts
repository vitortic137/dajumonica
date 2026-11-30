import galleryCurls from "@/assets/gallery-curls.webp";
import galleryCut from "@/assets/gallery-cut.webp";
import galleryColor from "@/assets/gallery-color.webp";
import gallerySmooth from "@/assets/gallery-smooth.webp";
import galleryCopper from "@/assets/gallery-copper.webp";
import galleryTextured from "@/assets/gallery-textured.webp";

export type GalleryItem =
  | {
      id: string;
      type: "before-after";
      before: string;
      after: string;
      caption?: string;
      featured?: boolean;
    }
  | {
      id: string;
      type: "video";
      src: string;
      poster?: string;
      caption?: string;
      featured?: boolean;
    };

// Galeria padrão — apenas pares antes/depois locais, sem dependência de vídeos externos.
export const defaultGallery: GalleryItem[] = [
  {
    id: "ba-1",
    type: "before-after",
    before: gallerySmooth,
    after: galleryColor,
    caption: "Cor natural, baixa manutenção",
    featured: true,
  },
  {
    id: "ba-2",
    type: "before-after",
    before: galleryTextured,
    after: galleryCurls,
    caption: "Modelagem de cachos",
  },
  {
    id: "ba-3",
    type: "before-after",
    before: galleryCut,
    after: galleryCopper,
    caption: "Design de corte autoral",
  },
];

const STORAGE_KEY = "daju-gallery-v1";

export function loadGallery(): GalleryItem[] {
  if (typeof window === "undefined") return defaultGallery;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultGallery;
    const parsed = JSON.parse(raw) as GalleryItem[];
    return Array.isArray(parsed) && parsed.length ? parsed : defaultGallery;
  } catch {
    return defaultGallery;
  }
}

export function saveGallery(items: GalleryItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function resetGallery() {
  localStorage.removeItem(STORAGE_KEY);
}
