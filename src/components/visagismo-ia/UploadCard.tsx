import { useState, useRef } from 'react';
import { Upload, Camera } from 'lucide-react';
import { VisagismoInput } from './types';

interface Props {
  onSubmit: (data: VisagismoInput) => void;
  loading: boolean;
}

export function UploadCard({ onSubmit, loading }: Props) {
  const [imageBase64, setImageBase64] = useState('');
  const [preview, setPreview] = useState('');
  const [hairType, setHairType] = useState<VisagismoInput['hair_type']>('ondulado');
  const [length, setLength] = useState<VisagismoInput['length']>('medio');
  const [timePerDay, setTimePerDay] = useState<VisagismoInput['time_per_day']>('15min');
  const inputRef = useRef<HTMLInputElement>(null);
  const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
  const [fileError, setFileError] = useState('');

  const handleFile = (file: File) => {
    setFileError('');
    if (!file.type.startsWith('image/')) {
      setFileError('Formato de imagem inválido. Use JPG, PNG, WebP ou HEIC.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError('Imagem muito grande. O limite é 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      setImageBase64(result.split(',')[1]);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };


  const handleSubmit = () => {
    if (!imageBase64) return;
    onSubmit({ image_base64: imageBase64, hair_type: hairType, length, time_per_day: timePerDay });
  };

  return (
    <div className="bg-white border border-[#E8D5C9] rounded-2xl p-6 md:p-8 max-w-2xl mx-auto">
      <div
        className="border-2 border-dashed border-[#E8D5C9] rounded-xl p-8 text-center cursor-pointer hover:border-[#B87E5F] transition-colors mb-6"
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {preview ? (
          <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
        ) : (
          <div className="flex flex-col items-center gap-3 py-6">
            <Camera className="w-10 h-10 text-[#B87E5F]" />
            <p className="font-sans text-[#2C2826] font-medium">Clica ou arrasta sua foto aqui</p>
            <p className="font-sans text-xs text-[#5C534D]">Foto de rosto, boa iluminação, sem filtro</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      {fileError && (
        <p className="font-sans text-xs text-red-600 mb-4 text-center">{fileError}</p>
      )}


      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-xs font-sans text-[#5C534D] mb-1">Tipo de cabelo</label>
          <select
            value={hairType}
            onChange={(e) => setHairType(e.target.value as VisagismoInput['hair_type'])}
            className="w-full border border-[#E8D5C9] rounded-lg px-3 py-2 text-sm font-sans text-[#2C2826] bg-white focus:outline-none focus:border-[#B87E5F]"
          >
            <option value="liso">Liso</option>
            <option value="ondulado">Ondulado</option>
            <option value="cacheado">Cacheado</option>
            <option value="crespo">Crespo</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-sans text-[#5C534D] mb-1">Comprimento atual</label>
          <select
            value={length}
            onChange={(e) => setLength(e.target.value as VisagismoInput['length'])}
            className="w-full border border-[#E8D5C9] rounded-lg px-3 py-2 text-sm font-sans text-[#2C2826] bg-white focus:outline-none focus:border-[#B87E5F]"
          >
            <option value="curto">Curto</option>
            <option value="medio">Médio</option>
            <option value="longo">Longo</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-sans text-[#5C534D] mb-1">Tempo de finalização por dia</label>
          <select
            value={timePerDay}
            onChange={(e) => setTimePerDay(e.target.value as VisagismoInput['time_per_day'])}
            className="w-full border border-[#E8D5C9] rounded-lg px-3 py-2 text-sm font-sans text-[#2C2826] bg-white focus:outline-none focus:border-[#B87E5F]"
          >
            <option value="5min">Até 5 minutos</option>
            <option value="15min">Uns 15 minutos</option>
            <option value="30min+">30 minutos ou mais</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading || !imageBase64}
        className="w-full inline-flex items-center justify-center gap-2 bg-[#B87E5F] hover:bg-[#a06e50] disabled:opacity-50 disabled:cursor-not-allowed text-white font-sans font-medium px-6 py-3 rounded-xl transition-colors"
      >
        <Upload className="w-4 h-4" />
        Analisar meu corte
      </button>
    </div>
  );
}
