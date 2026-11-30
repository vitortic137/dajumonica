import { useEffect, useState } from "react";
import { ArrowLeft, GripVertical, Star, Trash2, Upload, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import {
  defaultGallery,
  loadGallery,
  saveGallery,
  resetGallery,
  type GalleryItem,
} from "@/data/gallery";
import { toast } from "sonner";
import { Helmet } from "react-helmet-async";


const fileToDataUrl = (f: File): Promise<string> =>
  new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result as string);
    r.onerror = rej;
    r.readAsDataURL(f);
  });

export default function AdminGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  useEffect(() => {
    setItems(loadGallery());
  }, []);

  const persist = (next: GalleryItem[]) => {
    setItems(next);
    saveGallery(next);
  };

  const onDrop = (idx: number) => {
    if (dragIdx === null || dragIdx === idx) return;
    const next = [...items];
    const [moved] = next.splice(dragIdx, 1);
    next.splice(idx, 0, moved);
    persist(next);
    setDragIdx(null);
  };

  const remove = (id: string) => persist(items.filter((i) => i.id !== id));
  const toggleFeatured = (id: string) =>
    persist(items.map((i) => (i.id === id ? { ...i, featured: !i.featured } : i)));

  const addBeforeAfter = async (before: File, after: File) => {
    const [b, a] = await Promise.all([fileToDataUrl(before), fileToDataUrl(after)]);
    persist([
      ...items,
      { id: crypto.randomUUID(), type: "before-after", before: b, after: a },
    ]);
    toast.success("Antes/Depois adicionado");
  };

  const addVideo = async (file: File) => {
    const src = await fileToDataUrl(file);
    persist([...items, { id: crypto.randomUUID(), type: "video", src }]);
    toast.success("Vídeo adicionado");
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <Helmet>
        <title>Admin · Galeria · DAJU Hair Design</title>
        <meta name="description" content="Painel interno para gerenciar a galeria de antes/depois e vídeos do DAJU Hair Design." />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://dajuhair-editorial-style.lovable.app/admin/galeria" />
        <meta property="og:title" content="Admin · Galeria · DAJU Hair Design" />
        <meta property="og:url" content="https://dajuhair-editorial-style.lovable.app/admin/galeria" />
      </Helmet>
      <div className="container max-w-5xl">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao site
        </Link>

        <h1 className="font-display text-4xl mb-2">Gestão da Galeria</h1>
        <p className="text-sm text-muted-foreground mb-8">
          As alterações ficam salvas neste navegador (localStorage). Para persistir
          definitivamente, ative Lovable Cloud.
        </p>

        {/* Uploads */}
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          <BeforeAfterUploader onSubmit={addBeforeAfter} />
          <VideoUploader onSubmit={addVideo} />
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl">
            Itens ({items.length})
          </h2>
          <button
            onClick={() => {
              resetGallery();
              setItems(defaultGallery);
              toast("Galeria restaurada");
            }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary"
          >
            <RotateCcw className="w-3 h-3" /> Restaurar padrão
          </button>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(idx)}
              className={`flex items-center gap-4 p-4 border border-border rounded-lg bg-card transition-opacity ${
                dragIdx === idx ? "opacity-50" : ""
              }`}
            >
              <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />

              <div className="w-20 h-20 rounded overflow-hidden flex-shrink-0 bg-muted">
                {item.type === "before-after" ? (
                  <img src={item.after} alt="" className="w-full h-full object-cover" />
                ) : item.poster ? (
                  <img src={item.poster} alt="" className="w-full h-full object-cover" />
                ) : (
                  <video src={item.src} className="w-full h-full object-cover" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-body text-xs uppercase tracking-widest text-primary">
                  {item.type === "before-after" ? "Antes / Depois" : "Vídeo"}
                </p>
                <p className="font-body text-sm truncate">
                  {item.caption || "Sem legenda"}
                </p>
              </div>

              <button
                onClick={() => toggleFeatured(item.id)}
                className={`p-2 rounded ${
                  item.featured ? "text-primary" : "text-muted-foreground hover:text-primary"
                }`}
                aria-label="Marcar como destaque"
              >
                <Star className="w-4 h-4" fill={item.featured ? "currentColor" : "none"} />
              </button>
              <button
                onClick={() => remove(item.id)}
                className="p-2 rounded text-muted-foreground hover:text-destructive"
                aria-label="Remover"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BeforeAfterUploader({ onSubmit }: { onSubmit: (b: File, a: File) => void }) {
  const [before, setBefore] = useState<File | null>(null);
  const [after, setAfter] = useState<File | null>(null);
  return (
    <div className="p-5 border border-border rounded-lg bg-card">
      <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">
        Adicionar Antes/Depois
      </p>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <label className="text-xs cursor-pointer block p-3 border border-dashed border-border rounded text-center hover:border-primary">
          {before ? before.name.slice(0, 14) : "Antes"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setBefore(e.target.files?.[0] || null)}
          />
        </label>
        <label className="text-xs cursor-pointer block p-3 border border-dashed border-border rounded text-center hover:border-primary">
          {after ? after.name.slice(0, 14) : "Depois"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setAfter(e.target.files?.[0] || null)}
          />
        </label>
      </div>
      <button
        disabled={!before || !after}
        onClick={() => {
          if (before && after) {
            onSubmit(before, after);
            setBefore(null);
            setAfter(null);
          }
        }}
        className="w-full inline-flex items-center justify-center gap-2 py-2 bg-primary text-primary-foreground text-xs uppercase tracking-widest rounded disabled:opacity-40"
      >
        <Upload className="w-3 h-3" /> Adicionar par
      </button>
    </div>
  );
}

function VideoUploader({ onSubmit }: { onSubmit: (f: File) => void }) {
  return (
    <div className="p-5 border border-border rounded-lg bg-card">
      <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">
        Adicionar Vídeo curto (mp4)
      </p>
      <label className="block">
        <div className="p-6 border border-dashed border-border rounded text-center text-sm text-muted-foreground hover:border-primary cursor-pointer">
          Clique para escolher um vídeo
        </div>
        <input
          type="file"
          accept="video/mp4,video/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onSubmit(f);
          }}
        />
      </label>
      <p className="mt-2 text-[10px] text-muted-foreground">
        Recomendado: 10–15s, sem áudio. Máximo ~5MB.
      </p>
    </div>
  );
}
