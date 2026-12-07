export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      enrollment_children: {
        Row: {
          address: string | null
          alternate_weeks: boolean
          attendance_anchor_date: string | null
          attendance_days: string[] | null
          created_at: string
          days_per_week: number | null
          dob: string | null
          end_date: string | null
          fall_plan: string | null
          id: string
          name: string
          notes: string | null
          parent: string | null
          parent_email: string | null
          parent_phone: string | null
          pending_room: string | null
          pending_room_date: string | null
          room: string
          schedule: string
          share_seat_group: string | null
          start_date: string | null
          status: string
          updated_at: string
          weekly_rate_override: number | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          alternate_weeks?: boolean
          attendance_anchor_date?: string | null
          attendance_days?: string[] | null
          created_at?: string
          days_per_week?: number | null
          dob?: string | null
          end_date?: string | null
          fall_plan?: string | null
          id?: string
          name: string
          notes?: string | null
          parent?: string | null
          parent_email?: string | null
          parent_phone?: string | null
          pending_room?: string | null
          pending_room_date?: string | null
          room: string
          schedule?: string
          share_seat_group?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
          weekly_rate_override?: number | null
        }
        Update: {
          address?: string | null
          alternate_weeks?: boolean
          attendance_anchor_date?: string | null
          attendance_days?: string[] | null
          created_at?: string
          days_per_week?: number | null
          dob?: string | null
          end_date?: string | null
          fall_plan?: string | null
          id?: string
          name?: string
          notes?: string | null
          parent?: string | null
          parent_email?: string | null
          parent_phone?: string | null
          pending_room?: string | null
          pending_room_date?: string | null
          room?: string
          schedule?: string
          share_seat_group?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
          weekly_rate_override?: number | null
        }
        Relationships: []
      }
      enrollment_rooms: {
        Row: {
          capacity: number
          classroom: string
          code: string
          created_at: string
          max_twos: number | null
          max_under_2: number | null
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capacity: number
          classroom: string
          code: string
          created_at?: string
          max_twos?: number | null
          max_under_2?: number | null
          notes?: string | null
          updated_at?: string
        }
        Update: {
          capacity?: number
          classroom?: string
          code?: string
          created_at?: string
          max_twos?: number | null
          max_under_2?: number | null
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      enrollment_waitlist: {
        Row: {
          created_at: string
          date_inquired: string | null
          desired_start: string
          dob_or_due_date: string
          email: string | null
          id: string
          name: string
          notes: string | null
          parent: string | null
          phone: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_inquired?: string | null
          desired_start: string
          dob_or_due_date: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          parent?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_inquired?: string | null
          desired_start?: string
          dob_or_due_date?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          parent?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      jotform_dismissed: {
        Row: {
          created_at: string
          dismissed_by: string | null
          reason: string | null
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dismissed_by?: string | null
          reason?: string | null
          submission_id: string
        }
        Update: {
          created_at?: string
          dismissed_by?: string | null
          reason?: string | null
          submission_id?: string
        }
        Relationships: []
      }
      payroll_rates: {
        Row: {
          created_at: string
          id: string
          rate: number
          schedule_id: string
          staff_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          rate?: number
          schedule_id: string
          staff_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          rate?: number
          schedule_id?: string
          staff_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_rates_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "schedules"
            referencedColumns: ["id"]
          },
        ]
      }
      schedules: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          is_current: boolean
          is_live: boolean
          start_date: string
          updated_at: string
          week_label: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data: NonNullable<Json>
          id?: string
          is_current?: boolean
          is_live?: boolean
          start_date: string
          updated_at?: string
          week_label: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          is_current?: boolean
          is_live?: boolean
          start_date?: string
          updated_at?: string
          week_label?: string
        }
        Relationships: []
      }
      staff_default_rates: {
        Row: {
          rate: number
          staff_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          rate?: number
          staff_name: string
          updated_at?: string | null
        }
        Update: {
          rate?: number
          staff_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      staff_pins: {
        Row: {
          pin_hash: string
          staff_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          pin_hash: string
          staff_name: string
          updated_at?: string
        }
        Update: {
          pin_hash?: string
          staff_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      time_clock_entries: {
        Row: {
          clock_in: string
          clock_out: string | null
          created_at: string
          id: string
          staff_name: string
        }
        ComputedFields: never
        Insert: {
          clock_in: string
          clock_out?: string | null
          created_at?: string
          id?: string
          staff_name: string
        }
        Update: {
          clock_in?: string
          clock_out?: string | null
          created_at?: string
          id?: string
          staff_name?: string
        }
        Relationships: []
      }
      time_off_requests: {
        Row: {
          created_at: string | null
          date_from: string | null
          date_requested: string
          date_to: string | null
          decided_at: string | null
          decided_by: string | null
          decided_by_email: string | null
          id: string
          reason: string
          staff_name: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date_from?: string | null
          date_requested: string
          date_to?: string | null
          decided_at?: string | null
          decided_by?: string | null
          decided_by_email?: string | null
          id?: string
          reason: string
          staff_name: string
          status?: string
        }
        Update: {
          created_at?: string | null
          date_from?: string | null
          date_requested?: string
          date_to?: string | null
          decided_at?: string | null
          decided_by?: string | null
          decided_by_email?: string | null
          id?: string
          reason?: string
          staff_name?: string
          status?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      all_staff_names: { Args: Record<PropertyKey, never>; Returns: string[] }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      set_staff_pin: {
        Args: { _pin: string; _staff_name: string }
        Returns: boolean
      }
      staff_hours_in_range: {
        Args: { _end: string; _name: string; _start: string }
        Returns: number
      }
      verify_staff_pin: {
        Args: { _pin: string; _staff_name: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "staff"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "staff"],
    },
  },
} as const
