import { create } from "zustand";

// ============================================================================
// ANKAFORGE — TASARIM DURUM YÖNETİCİSİ (Design Store)
// Aktif tasarım oturumunun global state'ini yönetir
// ============================================================================

export type PipelineStage =
  | "idle"           // Henüz başlamadı
  | "generating"     // DALL-E çizim yapıyor
  | "removing-bg"    // Arka plan siliniyor
  | "upscaling"      // 300 DPI'a yükseltiliyor
  | "uploading"      // Supabase Storage'a yükleniyor
  | "complete"       // Tamamlandı
  | "error";         // Hata oluştu

export interface DesignResult {
  designId: string;
  finalImageUrl: string;
  prompt: string;
  category: string;
  style: string;
}

interface DesignState {
  // Kullanıcı seçimleri
  selectedCategory: string;
  selectedAnimal: string | null;
  selectedStyle: string | null;

  // Pipeline durumu
  pipelineStage: PipelineStage;
  pipelineProgress: number; // 0-100

  // Sonuç
  result: DesignResult | null;
  error: string | null;

  // Aksiyonlar
  setCategory: (category: string) => void;
  setAnimal: (animal: string) => void;
  setStyle: (style: string) => void;
  startPipeline: () => void;
  updateStage: (stage: PipelineStage, progress?: number) => void;
  setResult: (result: DesignResult) => void;
  setError: (error: string) => void;
  reset: () => void;
}

const initialState = {
  selectedCategory: "pets",
  selectedAnimal: null as string | null,
  selectedStyle: null as string | null,
  pipelineStage: "idle" as PipelineStage,
  pipelineProgress: 0,
  result: null as DesignResult | null,
  error: null as string | null,
};

export const useDesignStore = create<DesignState>((set) => ({
  ...initialState,

  setCategory: (category) => set({ selectedCategory: category }),
  setAnimal: (animal) => set({ selectedAnimal: animal }),
  setStyle: (style) => set({ selectedStyle: style }),

  startPipeline: () =>
    set({
      pipelineStage: "generating",
      pipelineProgress: 0,
      result: null,
      error: null,
    }),

  updateStage: (stage, progress) =>
    set({
      pipelineStage: stage,
      ...(progress !== undefined ? { pipelineProgress: progress } : {}),
    }),

  setResult: (result) =>
    set({
      pipelineStage: "complete",
      pipelineProgress: 100,
      result,
    }),

  setError: (error) =>
    set({
      pipelineStage: "error",
      error,
    }),

  reset: () => set(initialState),
}));
