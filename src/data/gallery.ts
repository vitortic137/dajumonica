import galleryCurls from "@/assets/gallery-curls.jpg";
import galleryCut from "@/assets/gallery-cut.jpg";
import galleryColor from "@/assets/gallery-color.jpg";
import gallerySmooth from "@/assets/gallery-smooth.jpg";
import galleryCopper from "@/assets/gallery-copper.jpg";
import galleryTextured from "@/assets/gallery-textured.jpg";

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

// Sample placeholder royalty-free videos (silent loops will be muted on player)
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
  {
    id: "v-1",
    type: "video",
    src: "https://cdn.coverr.co/videos/coverr-a-woman-getting-her-hair-cut-1573/1080p.mp4",
    poster: galleryCut,
    caption: "Atendimento — corte",
  },
  {
    id: "v-2",
    type: "video",
    src: "https://cdn.coverr.co/videos/coverr-hairdresser-cutting-hair-3787/1080p.mp4",
    poster: galleryColor,
    caption: "Atendimento — cor",
  },
  {
    id: "v-3",
    type: "video",
    src: "https://cdn.coverr.co/videos/coverr-hair-stylist-blow-drying-hair-3789/1080p.mp4",
    poster: galleryCurls,
    caption: "Finalização",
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
