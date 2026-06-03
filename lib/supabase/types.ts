export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: number
          role: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: never
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: never
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      interactions: {
        Row: {
          challenge_attempted: boolean
          challenge_correct: boolean | null
          created_at: string
          id: number
          liked: boolean
          saved: boolean
          short_id: number
          user_id: string
          xp_earned: number
        }
        Insert: {
          challenge_attempted?: boolean
          challenge_correct?: boolean | null
          created_at?: string
          id?: never
          liked?: boolean
          saved?: boolean
          short_id: number
          user_id: string
          xp_earned?: number
        }
        Update: {
          challenge_attempted?: boolean
          challenge_correct?: boolean | null
          created_at?: string
          id?: never
          liked?: boolean
          saved?: boolean
          short_id?: number
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "interactions_short_id_fkey"
            columns: ["short_id"]
            isOneToOne: false
            referencedRelation: "shorts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          challenges_done: number
          created_at: string
          goal: string | null
          id: string
          last_activity_date: string | null
          level: string | null
          longest_streak: number
          name: string | null
          streak: number
          xp: number
        }
        Insert: {
          challenges_done?: number
          created_at?: string
          goal?: string | null
          id: string
          last_activity_date?: string | null
          level?: string | null
          longest_streak?: number
          name?: string | null
          streak?: number
          xp?: number
        }
        Update: {
          challenges_done?: number
          created_at?: string
          goal?: string | null
          id?: string
          last_activity_date?: string | null
          level?: string | null
          longest_streak?: number
          name?: string | null
          streak?: number
          xp?: number
        }
        Relationships: []
      }
      shorts: {
        Row: {
          accent: string | null
          audio_url: string | null
          challenge_correct: number | null
          challenge_explanation: string | null
          challenge_options: Json | null
          challenge_question: string | null
          challenge_xp: number
          country: string | null
          created_at: string
          flag: string | null
          full_text: string | null
          gradient_from: string | null
          gradient_to: string | null
          id: number
          level: string | null
          quote: string | null
          sort_order: number
          speaker: string | null
          title: string
          topic: string | null
          topic_color: string | null
          vocab_def: string | null
          vocab_example: string | null
          vocabulary: string | null
        }
        Insert: {
          accent?: string | null
          audio_url?: string | null
          challenge_correct?: number | null
          challenge_explanation?: string | null
          challenge_options?: Json | null
          challenge_question?: string | null
          challenge_xp?: number
          country?: string | null
          created_at?: string
          flag?: string | null
          full_text?: string | null
          gradient_from?: string | null
          gradient_to?: string | null
          id?: never
          level?: string | null
          quote?: string | null
          sort_order?: number
          speaker?: string | null
          title: string
          topic?: string | null
          topic_color?: string | null
          vocab_def?: string | null
          vocab_example?: string | null
          vocabulary?: string | null
        }
        Update: {
          accent?: string | null
          audio_url?: string | null
          challenge_correct?: number | null
          challenge_explanation?: string | null
          challenge_options?: Json | null
          challenge_question?: string | null
          challenge_xp?: number
          country?: string | null
          created_at?: string
          flag?: string | null
          full_text?: string | null
          gradient_from?: string | null
          gradient_to?: string | null
          id?: never
          level?: string | null
          quote?: string | null
          sort_order?: number
          speaker?: string | null
          title?: string
          topic?: string | null
          topic_color?: string | null
          vocab_def?: string | null
          vocab_example?: string | null
          vocabulary?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">
type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<T extends keyof DefaultSchema["Tables"]> =
  DefaultSchema["Tables"][T]["Row"]

export type Short = Tables<"shorts">
export type Profile = Tables<"profiles">
export type Interaction = Tables<"interactions">
export type ChatMessage = Tables<"chat_messages">
