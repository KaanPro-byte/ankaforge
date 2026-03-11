// ============================================================================
// ANKAFORGE — KATEGORİ BAZLI PROMPT MÜHENDİSLİĞİ (Dynamic Prompt Injection)
// SRS 4.1: Kullanıcılar asla DALL-E 3 ile doğrudan konuşamaz.
// ============================================================================

export interface PromptConfig {
  category: string;
  style: string;
  userInput: string;
}

// ─── KATEGORİ STİL HARİTASI ──────────────────────────────────────────────
// Her kategori-stil kombinasyonu için önceden hazırlanmış System Prompt'lar

const STYLE_PROMPTS: Record<string, string> = {
  cyberpunk:
    "in a futuristic cyberpunk style with neon lights, holographic elements, circuit board patterns, and glowing energy effects",
  renaissance:
    "in a classical Renaissance oil painting style with dramatic lighting, rich textures, and ornate baroque details",
  watercolor:
    "in a delicate watercolor painting style with soft gradients, flowing colors, and artistic splashes",
  neon:
    "in a vibrant neon art style with bright fluorescent colors, dark background, and electric glow effects",
  minimal:
    "in a clean minimalist vector art style with simple geometric shapes, limited color palette, and bold flat design",
  anime:
    "in a detailed Japanese anime art style with expressive features, dynamic shading, and vivid colors",
  retro:
    "in a retro 80s synthwave style with sunset gradients, chrome text effects, and vintage grid landscapes",
  geometric:
    "in a modern geometric low-poly art style with triangular facets, sharp angles, and gradient color fills",
};

const CATEGORY_CONTEXT: Record<string, string> = {
  pets:
    "A highly detailed illustration of a [INPUT] (pet animal). The subject must be the centerpiece, facing forward with expressive features. Full body or portrait composition.",
  gaming:
    "A highly detailed illustration of a [INPUT] (gaming/fantasy character). Epic stance, dynamic pose, dramatic atmosphere. The character exudes power and mystique.",
  couples:
    "A highly detailed romantic illustration of [INPUT] (couple/love theme). Emotional connection, artistic composition, dreamy atmosphere.",
};

// ─── GÜVENLİK KALKILARI ──────────────────────────────────────────────────
// SRS 7.2.1: Telif hakkı ve NSFW filtresi

const SAFETY_SUFFIX = `
Do not generate any copyrighted characters, logos, or trademarked intellectual property (e.g., Disney, Marvel, Nintendo, Pokemon, Star Wars, DC Comics).
If the request implies a copyrighted character, create a generic, legally safe, original alternative instead.
Do not generate any violent, sexual, hateful, or NSFW content.
The illustration must be suitable for premium t-shirt printing.`;

const QUALITY_SUFFIX = `
Solid white background (#FFFFFF). No text, no watermarks, no borders.
Clean lines, high detail, centered composition.
Suitable for premium t-shirt chest print at 300 DPI.
Professional quality vector-style illustration.`;

// ─── ANA FONKSİYON ───────────────────────────────────────────────────────

export function buildPrompt(config: PromptConfig): string {
  const categoryTemplate =
    CATEGORY_CONTEXT[config.category] || CATEGORY_CONTEXT.pets;

  const styleDescription =
    STYLE_PROMPTS[config.style] || STYLE_PROMPTS.cyberpunk;

  // Kullanıcı girdisini template'e enjekte et
  const subjectLine = categoryTemplate.replace("[INPUT]", config.userInput);

  // Final prompt: Konu + Stil + Kalite + Güvenlik
  const finalPrompt = `${subjectLine}, ${styleDescription}. ${QUALITY_SUFFIX} ${SAFETY_SUFFIX}`;

  return finalPrompt.trim();
}

// ─── DALL-E API PARAMETRELERİ ─────────────────────────────────────────────

export const DALLE_CONFIG = {
  model: "dall-e-3" as const,
  size: "1024x1024" as const, // Kare — tişört göğüs baskısı için ideal
  quality: "standard" as const, // Hız ve maliyet optimizasyonu
  n: 1,
} as const;
