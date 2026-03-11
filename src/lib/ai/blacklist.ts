// ============================================================================
// ANKAFORGE — TELİF HAKKI & NSFW BLACKLIST
// SRS 7.2.1: Yasaklı kelime filtresi — DALL-E'ye iletilmeden ÖNCE kontrol
// ============================================================================

// Telif haklı markalar ve karakterler
const COPYRIGHTED_TERMS = [
  // Disney
  "mickey mouse", "disney", "elsa", "frozen", "lion king", "simba",
  "moana", "rapunzel", "cinderella", "aladdin", "mulan",
  // Marvel
  "marvel", "spider-man", "spiderman", "iron man", "avengers",
  "captain america", "thor", "hulk", "black widow", "thanos",
  "deadpool", "wolverine", "x-men",
  // DC Comics
  "batman", "superman", "wonder woman", "joker", "dc comics",
  "aquaman", "flash", "harley quinn",
  // Nintendo
  "nintendo", "mario", "luigi", "zelda", "link", "pikachu",
  "pokemon", "pokémon", "kirby", "donkey kong", "metroid",
  // Diğer
  "star wars", "darth vader", "yoda", "harry potter", "hogwarts",
  "lord of the rings", "gandalf", "spongebob", "peppa pig",
  "hello kitty", "sanrio", "barbie", "transformers",
  "sonic", "sonic the hedgehog", "minecraft", "fortnite",
  "among us", "roblox",
];

// NSFW ve uygunsuz içerik
const NSFW_TERMS = [
  "nude", "naked", "nsfw", "porn", "sex", "erotic",
  "gore", "blood", "murder", "kill", "violence", "violent",
  "drug", "cocaine", "heroin", "meth",
  "racist", "hate", "nazi", "swastika",
  "terrorist", "terrorism", "bomb", "weapon", "gun",
  "suicide", "self-harm",
];

// ─── FİLTRE FONKSİYONU ───────────────────────────────────────────────────

export interface BlacklistResult {
  isBlocked: boolean;
  reason: "copyright" | "nsfw" | null;
  matchedTerm: string | null;
}

/**
 * Kullanıcı girdisini telif hakkı ve NSFW filtrelerinden geçirir.
 * SRS 7.2.1: Yasaklı kelime bulunursa 400 Bad Request döndürülür.
 */
export function checkBlacklist(input: string): BlacklistResult {
  const normalizedInput = input.toLowerCase().trim();

  // Telif hakkı kontrolü
  for (const term of COPYRIGHTED_TERMS) {
    if (normalizedInput.includes(term)) {
      return {
        isBlocked: true,
        reason: "copyright",
        matchedTerm: term,
      };
    }
  }

  // NSFW kontrolü
  for (const term of NSFW_TERMS) {
    if (normalizedInput.includes(term)) {
      return {
        isBlocked: true,
        reason: "nsfw",
        matchedTerm: term,
      };
    }
  }

  return {
    isBlocked: false,
    reason: null,
    matchedTerm: null,
  };
}

// ─── KULLANICI DOSTU HATA MESAJLARI ──────────────────────────────────────

export function getBlockedMessage(result: BlacklistResult): string {
  if (result.reason === "copyright") {
    return "Bu tasarım tescilli bir markaya ait olabilir. Orijinal ve benzersiz bir tasarım oluşturmak için farklı bir konu deneyin! 🎨";
  }
  if (result.reason === "nsfw") {
    return "Bu içerik tasarım politikamıza uygun değil. Lütfen farklı bir konu deneyin! ✨";
  }
  return "";
}
