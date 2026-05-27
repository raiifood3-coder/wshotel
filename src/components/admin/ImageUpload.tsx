import React, { useState } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  className?: string;
  label?: string;
}

export function ImageUpload({ value, onChange, className = "", label }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setError("");
      setUploading(true);

      if (!e.target.files || e.target.files.length === 0) {
        throw new Error("Você precisa selecionar uma imagem.");
      }

      const file = e.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
      const filePath = `site/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage.from("images").getPublicUrl(filePath);

      onChange(publicUrl);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-xs font-semibold text-white/50 uppercase tracking-wider">{label}</label>}
      <div className="relative">
        {value ? (
          <div className="relative group overflow-hidden rounded-lg border border-white/10 bg-black/20" style={{ height: "140px" }}>
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <button
                type="button"
                onClick={() => onChange("")}
                className="p-2 bg-red-500/90 text-white rounded-full hover:bg-red-500 transition-colors shadow-lg"
                title="Remover Imagem"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center w-full h-[140px] border-2 border-dashed border-white/20 rounded-lg cursor-pointer hover:bg-white/5 hover:border-[#B8926A]/50 transition-colors relative bg-black/15">
            <div className="flex flex-col items-center justify-center px-4 text-center">
              {uploading ? (
                <Loader2 className="w-7 h-7 mb-2 text-white/40 animate-spin" />
              ) : (
                <Upload className="w-7 h-7 mb-2 text-white/40" />
              )}
              <p className="text-xs text-white/50">
                <span className="font-semibold text-[#B8926A]">Clique para enviar</span> ou arraste
              </p>
              <p className="text-[10px] text-white/30 mt-1">PNG, JPG ou WEBP (Max 5MB)</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              accept="image/png, image/jpeg, image/webp" 
              onChange={handleUpload}
              disabled={uploading}
            />
          </label>
        )}
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
      </div>
    </div>
  );
}
