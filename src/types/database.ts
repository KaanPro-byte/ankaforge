// ============================================================================
// ANKAFORGE — SUPABASE VERİTABANI TİP TANIMLARI
// Bu dosya SQL şemasıyla (%100) uyumludur.
// Supabase client'ın generic tipi olarak kullanılır:
//   createClient<Database>(url, key)
// ============================================================================

// ────────────────────────────────────────────────────────────────────────────
// ENUM Tipleri (PostgreSQL ENUM karşılıkları)
// ────────────────────────────────────────────────────────────────────────────

export type UserRole = "user" | "superadmin";

export type OrderStatus =
  | "pending"
  | "paid"
  | "processing"
  | "shipped"
  | "cancelled"
  | "refunded";

// ────────────────────────────────────────────────────────────────────────────
// Analitik Olay Tipleri (admin_analytics.event_type değerleri)
// ────────────────────────────────────────────────────────────────────────────

export type AnalyticsEventType =
  | "page_view"
  | "design_generated"
  | "design_failed"
  | "checkout_started"
  | "purchase_completed"
  | "cart_abandoned"
  | "auth_signup"
  | "auth_login"
  | "soft_wall_triggered"
  | "rate_limit_hit";

// ────────────────────────────────────────────────────────────────────────────
// Teslimat Adresi (JSONB yapısı)
// ────────────────────────────────────────────────────────────────────────────

export interface ShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

// ────────────────────────────────────────────────────────────────────────────
// Analitik Metadata (JSONB yapısı — esnek)
// ────────────────────────────────────────────────────────────────────────────

export interface AnalyticsMetadata {
  button_id?: string;
  referrer?: string;
  device_type?: "mobile" | "tablet" | "desktop";
  ip_address?: string;
  user_agent?: string;
  page_path?: string;
  category?: string;
  duration_ms?: number;
  [key: string]: unknown; // Esnek JSONB — gelecek alanlar için
}

// ────────────────────────────────────────────────────────────────────────────
// Ana Veritabanı Tipi (Supabase Client Generic)
// ────────────────────────────────────────────────────────────────────────────

export interface Database {
  public: {
    Tables: {
      // ─── USERS ──────────────────────────────────────────────────────
      users: {
        Row: {
          id: string;
          email: string;
          role: UserRole;
          free_credits: number;
          avatar_url: string | null;
          full_name: string | null;
          is_banned: boolean;
          banned_reason: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role?: UserRole;
          free_credits?: number;
          avatar_url?: string | null;
          full_name?: string | null;
          is_banned?: boolean;
          banned_reason?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: UserRole;
          free_credits?: number;
          avatar_url?: string | null;
          full_name?: string | null;
          is_banned?: boolean;
          banned_reason?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };

      // ─── DESIGNS ────────────────────────────────────────────────────
      designs: {
        Row: {
          id: string;
          user_id: string;
          prompt: string;
          category: string;
          style: string;
          raw_image_url: string | null;
          clean_image_url: string | null;
          printify_ready_url: string | null;
          storage_path: string | null;
          is_favorite: boolean;
          generation_time_ms: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          prompt: string;
          category: string;
          style: string;
          raw_image_url?: string | null;
          clean_image_url?: string | null;
          printify_ready_url?: string | null;
          storage_path?: string | null;
          is_favorite?: boolean;
          generation_time_ms?: number | null;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          prompt?: string;
          category?: string;
          style?: string;
          raw_image_url?: string | null;
          clean_image_url?: string | null;
          printify_ready_url?: string | null;
          storage_path?: string | null;
          is_favorite?: boolean;
          generation_time_ms?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "designs_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };

      // ─── ORDERS ─────────────────────────────────────────────────────
      orders: {
        Row: {
          id: string;
          user_id: string;
          design_id: string;
          stripe_session_id: string | null;
          stripe_payment_intent: string | null;
          printify_order_id: string | null;
          printify_status: string | null;
          tracking_number: string | null;
          tracking_url: string | null;
          product_variant_id: string | null;
          product_size: string | null;
          product_color: string | null;
          shipping_name: string | null;
          shipping_address: ShippingAddress | null;
          total_price: number;
          currency: string;
          production_cost: number | null;
          status: OrderStatus;
          tos_accepted: boolean;
          tos_accepted_at: string | null;
          paid_at: string | null;
          shipped_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          design_id: string;
          stripe_session_id?: string | null;
          stripe_payment_intent?: string | null;
          printify_order_id?: string | null;
          printify_status?: string | null;
          tracking_number?: string | null;
          tracking_url?: string | null;
          product_variant_id?: string | null;
          product_size?: string | null;
          product_color?: string | null;
          shipping_name?: string | null;
          shipping_address?: ShippingAddress | null;
          total_price: number;
          currency?: string;
          production_cost?: number | null;
          status?: OrderStatus;
          tos_accepted?: boolean;
          tos_accepted_at?: string | null;
          paid_at?: string | null;
          shipped_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          design_id?: string;
          stripe_session_id?: string | null;
          stripe_payment_intent?: string | null;
          printify_order_id?: string | null;
          printify_status?: string | null;
          tracking_number?: string | null;
          tracking_url?: string | null;
          product_variant_id?: string | null;
          product_size?: string | null;
          product_color?: string | null;
          shipping_name?: string | null;
          shipping_address?: ShippingAddress | null;
          total_price?: number;
          currency?: string;
          production_cost?: number | null;
          status?: OrderStatus;
          tos_accepted?: boolean;
          tos_accepted_at?: string | null;
          paid_at?: string | null;
          shipped_at?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "orders_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_design_id_fkey";
            columns: ["design_id"];
            isOneToOne: false;
            referencedRelation: "designs";
            referencedColumns: ["id"];
          },
        ];
      };

      // ─── ADMIN_ANALYTICS ────────────────────────────────────────────
      admin_analytics: {
        Row: {
          id: string;
          event_type: string;
          user_id: string | null;
          session_id: string | null;
          category: string | null;
          metadata: AnalyticsMetadata;
          created_at: string;
        };
        Insert: {
          id?: string;
          event_type: string;
          user_id?: string | null;
          session_id?: string | null;
          category?: string | null;
          metadata?: AnalyticsMetadata;
          created_at?: string;
        };
        Update: {
          event_type?: string;
          user_id?: string | null;
          session_id?: string | null;
          category?: string | null;
          metadata?: AnalyticsMetadata;
        };
        Relationships: [
          {
            foreignKeyName: "admin_analytics_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };

      // ─── IP_BLACKLIST ───────────────────────────────────────────────
      ip_blacklist: {
        Row: {
          id: string;
          ip_address: string | null;
          fingerprint: string | null;
          reason: string;
          blocked_by: string | null;
          is_active: boolean;
          created_at: string;
          expires_at: string | null;
        };
        Insert: {
          id?: string;
          ip_address?: string | null;
          fingerprint?: string | null;
          reason?: string;
          blocked_by?: string | null;
          is_active?: boolean;
          created_at?: string;
          expires_at?: string | null;
        };
        Update: {
          ip_address?: string | null;
          fingerprint?: string | null;
          reason?: string;
          blocked_by?: string | null;
          is_active?: boolean;
          expires_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "ip_blacklist_blocked_by_fkey";
            columns: ["blocked_by"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
        ];
      };
    };

    Views: Record<string, never>;

    Functions: {
      get_user_role: {
        Args: Record<string, never>;
        Returns: UserRole;
      };
    };

    Enums: {
      user_role: UserRole;
      order_status: OrderStatus;
    };

    CompositeTypes: Record<string, never>;
  };
}

// ────────────────────────────────────────────────────────────────────────────
// YARDIMCI TİPLER (Shorthand Aliases)
// Projenin geri kalanında kolay erişim için
// ────────────────────────────────────────────────────────────────────────────

/** Veritabanından okunan kullanıcı satırı */
export type User = Database["public"]["Tables"]["users"]["Row"];
/** Yeni kullanıcı oluştururken kullanılacak tip */
export type UserInsert = Database["public"]["Tables"]["users"]["Insert"];
/** Kullanıcı güncellerken kullanılacak tip */
export type UserUpdate = Database["public"]["Tables"]["users"]["Update"];

/** Veritabanından okunan tasarım satırı */
export type Design = Database["public"]["Tables"]["designs"]["Row"];
/** Yeni tasarım oluştururken kullanılacak tip */
export type DesignInsert = Database["public"]["Tables"]["designs"]["Insert"];
/** Tasarım güncellerken kullanılacak tip */
export type DesignUpdate = Database["public"]["Tables"]["designs"]["Update"];

/** Veritabanından okunan sipariş satırı */
export type Order = Database["public"]["Tables"]["orders"]["Row"];
/** Yeni sipariş oluştururken kullanılacak tip */
export type OrderInsert = Database["public"]["Tables"]["orders"]["Insert"];
/** Sipariş güncellerken kullanılacak tip */
export type OrderUpdate = Database["public"]["Tables"]["orders"]["Update"];

/** Veritabanından okunan analitik satırı */
export type AdminAnalytic =
  Database["public"]["Tables"]["admin_analytics"]["Row"];
/** Yeni analitik event eklerken kullanılacak tip */
export type AdminAnalyticInsert =
  Database["public"]["Tables"]["admin_analytics"]["Insert"];

/** Veritabanından okunan IP blacklist satırı */
export type IpBlacklist = Database["public"]["Tables"]["ip_blacklist"]["Row"];
/** Yeni IP blacklist kaydı eklerken kullanılacak tip */
export type IpBlacklistInsert =
  Database["public"]["Tables"]["ip_blacklist"]["Insert"];
/** IP blacklist güncellerken kullanılacak tip */
export type IpBlacklistUpdate =
  Database["public"]["Tables"]["ip_blacklist"]["Update"];
