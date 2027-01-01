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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      admin_invites: {
        Row: {
          created_at: string
          email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
        }
        Update: {
          created_at?: string
          email?: string
        }
        Relationships: []
      }
      admin_members: {
        Row: {
          active: boolean
          created_at: string
          display_name: string
          permissions: string[]
          role_name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          display_name?: string
          permissions?: string[]
          role_name?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          display_name?: string
          permissions?: string[]
          role_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_private_states: {
        Row: {
          data: NonNullable<Json>
          key: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          key: string
          updated_at?: string
          version?: number
        }
        Update: {
          data?: NonNullable<Json>
          key?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      admin_moderation_log: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          id: string
          target_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          id?: string
          target_id: string
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          id?: string
          target_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_moderation_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_moderation_log_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      architecture_plans: {
        Row: {
          clan_id: string | null
          created_at: string
          data: NonNullable<Json>
          id: string
          item_count: number
          name: string
          owner_id: string | null
          scope: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          clan_id?: string | null
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          item_count?: number
          name?: string
          owner_id?: string | null
          scope: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          clan_id?: string | null
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          item_count?: number
          name?: string
          owner_id?: string | null
          scope?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "architecture_plans_clan_id_fkey"
            columns: ["clan_id"]
            isOneToOne: false
            referencedRelation: "clans"
            referencedColumns: ["id"]
          },
        ]
      }
      clans: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          updated_at: string
          version: number
          phh_clan_payload: Json | null
        }
        ComputedFields: "phh_clan_payload"
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id: string
          updated_at?: string
          version?: number
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      lot_catalog: {
        Row: {
          code: string
          dist_name: string
          lot_id: string
          num: string
          price_hb: number
          road: string
          tier_label: string
        }
        ComputedFields: never
        Insert: {
          code: string
          dist_name: string
          lot_id: string
          num: string
          price_hb: number
          road: string
          tier_label: string
        }
        Update: {
          code?: string
          dist_name?: string
          lot_id?: string
          num?: string
          price_hb?: number
          road?: string
          tier_label?: string
        }
        Relationships: []
      }
      phh_cases: {
        Row: {
          closed: boolean
          clue_case: string | null
          created_at: string
          id: string
          opened_on: string
          title: string
        }
        ComputedFields: never
        Insert: {
          closed?: boolean
          clue_case?: string | null
          created_at?: string
          id?: string
          opened_on: string
          title: string
        }
        Update: {
          closed?: boolean
          clue_case?: string | null
          created_at?: string
          id?: string
          opened_on?: string
          title?: string
        }
        Relationships: []
      }
      phh_clue_draws: {
        Row: {
          clue_id: number
          code: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          clue_id: number
          code: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          clue_id?: number
          code?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "phh_clue_draws_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      phh_clue_offers: {
        Row: {
          clue_ids: number[]
          created_at: string
          kw: string
          lvl: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          clue_ids: number[]
          created_at?: string
          kw: string
          lvl: string
          reason: string
          user_id: string
        }
        Update: {
          clue_ids?: number[]
          created_at?: string
          kw?: string
          lvl?: string
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "phh_clue_offers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      phh_clues: {
        Row: {
          data: NonNullable<Json>
          id: number
        }
        ComputedFields: never
        Insert: {
          data: NonNullable<Json>
          id: number
        }
        Update: {
          data?: NonNullable<Json>
          id?: number
        }
        Relationships: []
      }
      phh_item_offers: {
        Row: {
          buyer_id: string
          created_at: string
          id: string
          item: NonNullable<Json>
          price: number
          qty: number
          seller_id: string
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          created_at?: string
          id?: string
          item: NonNullable<Json>
          price: number
          qty: number
          seller_id: string
        }
        Update: {
          buyer_id?: string
          created_at?: string
          id?: string
          item?: NonNullable<Json>
          price?: number
          qty?: number
          seller_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "phh_item_offers_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "phh_item_offers_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      phh_roulette_settings: {
        Row: {
          id: number
          mv_normal: number
          mv_overstep: number
          tqtp_weights: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          mv_normal?: number
          mv_overstep?: number
          tqtp_weights?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          id?: number
          mv_normal?: number
          mv_overstep?: number
          tqtp_weights?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      phh_scenes: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          note: string
          place: string
          place_key: string
          starts_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at: string
          id?: string
          note?: string
          place: string
          place_key: string
          starts_at: string
          user_id: string
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          note?: string
          place?: string
          place_key?: string
          starts_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "phh_scenes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      phh_tqtp_history: {
        Row: {
          created_at: string
          id: string
          slot_index: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          slot_index: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          slot_index?: number
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          approved: boolean
          created_at: string
          data: NonNullable<Json>
          extras: NonNullable<Json>
          id: string
          suspended: boolean
          updated_at: string
          username: string
          version: number
          phh_profile_payload: Json | null
        }
        ComputedFields: "phh_profile_payload"
        Insert: {
          approved?: boolean
          created_at?: string
          data?: NonNullable<Json>
          extras?: NonNullable<Json>
          id: string
          suspended?: boolean
          updated_at?: string
          username: string
          version?: number
        }
        Update: {
          approved?: boolean
          created_at?: string
          data?: NonNullable<Json>
          extras?: NonNullable<Json>
          id?: string
          suspended?: boolean
          updated_at?: string
          username?: string
          version?: number
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      quest_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          completed_at: string | null
          decline_resolved_at: string | null
          id: string
          push_sent_at: string | null
          quest_id: string
          responded_at: string | null
          source: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          completed_at?: string | null
          decline_resolved_at?: string | null
          id?: string
          push_sent_at?: string | null
          quest_id: string
          responded_at?: string | null
          source?: string
          status?: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          completed_at?: string | null
          decline_resolved_at?: string | null
          id?: string
          push_sent_at?: string | null
          quest_id?: string
          responded_at?: string | null
          source?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quest_assignments_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "quests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quest_assignments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      quest_rewards: {
        Row: {
          amount_hk: number
          assignment_id: string
          created_at: string
          paid_by: string | null
          tx_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_hk: number
          assignment_id: string
          created_at?: string
          paid_by?: string | null
          tx_id?: string | null
          user_id: string
        }
        Update: {
          amount_hk?: number
          assignment_id?: string
          created_at?: string
          paid_by?: string | null
          tx_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quest_rewards_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: true
            referencedRelation: "quest_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quest_rewards_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      quests: {
        Row: {
          auto_assign: boolean
          content: string
          created_at: string
          created_by: string | null
          id: string
          kind: string
          reward_hk: number
          title: string
        }
        ComputedFields: never
        Insert: {
          auto_assign?: boolean
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind: string
          reward_hk?: number
          title: string
        }
        Update: {
          auto_assign?: boolean
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          reward_hk?: number
          title?: string
        }
        Relationships: []
      }
      site_states: {
        Row: {
          data: NonNullable<Json>
          key: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          key: string
          updated_at?: string
          version?: number
        }
        Update: {
          data?: NonNullable<Json>
          key?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_player_search: {
        Args: { _query: string }
        Returns: {
          profile_id: string
          username: string
          email: string
          approved: boolean
          suspended: boolean
          created_at: string
          assets: Json
        }[]
      }
      admin_assert_can_assign: {
        Args: { _perms: string[]; _role: string; _target: string }
        Returns: undefined
      }
      admin_can_delete_player: { Args: { _user_id: string }; Returns: boolean }
      admin_grant: {
        Args: {
          _display_name: string
          _permissions: string[]
          _role_name: string
          _username: string
        }
        Returns: string
      }
      admin_log_append: { Args: { _entries: Json }; Returns: number }
      admin_log_clear: { Args: Record<PropertyKey, never>; Returns: undefined }
      admin_permission_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      admin_remove: { Args: { _user_id: string }; Returns: undefined }
      admin_role_names: { Args: Record<PropertyKey, never>; Returns: string[] }
      admin_roster: {
        Args: Record<PropertyKey, never>
        Returns: {
          active: boolean
          created_at: string
          display_name: string
          permissions: string[]
          role_name: string
          user_id: string
          username: string
        }[]
      }
      admin_set_active: {
        Args: { _active: boolean; _user_id: string }
        Returns: undefined
      }
      admin_state_key_perms: { Args: { _key: string }; Returns: string[] }
      admin_update_member: {
        Args: { _permissions: string[]; _role_name: string; _user_id: string }
        Returns: undefined
      }
      architecture_plan_targets: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      bank_auto_credit: { Args: Record<PropertyKey, never>; Returns: boolean }
      bank_clan_adjust: {
        Args: {
          _amount: number
          _clan_id: string
          _mode: string
          _note: string
        }
        Returns: Json
      }
      bank_clan_decide: {
        Args: {
          _approve: boolean
          _clan_id: string
          _invoice_id: string
          _note: string
        }
        Returns: Json
      }
      bank_clan_deposit: {
        Args: { _amount: number; _clan_id: string; _note: string }
        Returns: Json
      }
      bank_clan_pay_invoice: {
        Args: { _clan_id: string; _invoice_id: string }
        Returns: Json
      }
      bank_clan_request: {
        Args: {
          _amount: number
          _category: string
          _clan_id: string
          _item: string
          _kind: string
          _note: string
          _vendor: string
        }
        Returns: Json
      }
      bank_now: { Args: Record<PropertyKey, never>; Returns: string }
      bank_offering: { Args: { _action: string; _name: string }; Returns: Json }
      bank_offering_price: {
        Args: { _name: string }
        Returns: {
          cd: number
          grp: string
          hb: number
        }[]
      }
      bank_pick: { Args: { _data: Json; _keys: string[] }; Returns: Json }
      bank_transfer: {
        Args: { _amount: number; _note: string; _username: string }
        Returns: Json
      }
      bank_tx_id: { Args: { _prefix: string }; Returns: string }
      bank_wallet_apply: {
        Args: { _data: Json; _delta: number; _key: string; _tx: Json }
        Returns: Json
      }
      bank_week: { Args: { _data: Json }; Returns: Json }
      case_list: { Args: Record<PropertyKey, never>; Returns: Json }
      case_save: {
        Args: {
          _closed: boolean
          _clue_case: string
          _id: string
          _opened_on: string
          _title: string
        }
        Returns: Json
      }
      cgc_adjust_merit: {
        Args: { _clan: boolean; _delta: number; _note: string; _target: string }
        Returns: number
      }
      cgc_claim_merit: { Args: Record<PropertyKey, never>; Returns: Json }
      cgc_grant_spins: {
        Args: { _delta: number; _username: string }
        Returns: number
      }
      cgc_roster: { Args: Record<PropertyKey, never>; Returns: Json }
      cgc_set_rite: {
        Args: { _open: boolean; _username: string }
        Returns: boolean
      }
      cgc_use_voucher: {
        Args: { _kind: string; _username: string }
        Returns: boolean
      }
      clan_claim_merit: { Args: { _clan_id: string }; Returns: Json }
      clan_guard_assign: {
        Args: {
          _clan_id: string
          _guard_id: string
          _qty: number
          _target: string
        }
        Returns: Json
      }
      clan_item_decide: {
        Args: { _approve: boolean; _clan_id: string; _req_id: string }
        Returns: Json
      }
      clan_item_request: {
        Args: { _clan_id: string; _name: string; _note: string; _qty: number }
        Returns: Json
      }
      clan_plan_access: {
        Args: { _clan_id: string; _write: boolean }
        Returns: boolean
      }
      clan_voucher_give: {
        Args: { _clan_id: string; _kind: string; _username: string }
        Returns: Json
      }
      deed_transfer: {
        Args: { _kind: string; _lot_id: string; _to: string }
        Returns: Json
      }
      dhc_board: { Args: Record<PropertyKey, never>; Returns: Json }
      dhc_decide: {
        Args: { _approve: boolean; _order_id: string; _username: string }
        Returns: boolean
      }
      dhc_hire: {
        Args: { _qty: number; _reason: string; _unit: string }
        Returns: Json
      }
      dhc_transfer: {
        Args: { _qty: number; _unit: string; _username: string }
        Returns: Json
      }
      dhc_use: {
        Args: { _qty: number; _unit: string; _username: string }
        Returns: boolean
      }
      grant_admin_by_username: { Args: { _username: string }; Returns: string }
      guard_lend: {
        Args: { _qty: number; _target: string; _unit: string }
        Returns: Json
      }
      guard_recall: { Args: { _id: string }; Returns: Json }
      has_admin_perm: { Args: { _perm: string }; Returns: boolean }
      has_any_admin_perm: { Args: { _perms: string[] }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_active_player: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin_member: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_clan_head: { Args: { _data: Json }; Returns: boolean }
      is_clan_manager: { Args: { _data: Json }; Returns: boolean }
      is_clan_member: { Args: { _data: Json }; Returns: boolean }
      is_clan_steward: { Args: { _data: Json }; Returns: boolean }
      item_offer_close: {
        Args: { _accept: boolean; _id: string }
        Returns: Json
      }
      item_offers: { Args: Record<PropertyKey, never>; Returns: Json }
      item_send: {
        Args: { _name: string; _price: number; _qty: number; _username: string }
        Returns: Json
      }
      item_to_clan: {
        Args: { _clan_id: string; _name: string; _note: string; _qty: number }
        Returns: Json
      }
      lot_order_cancel: { Args: { _order_id: string }; Returns: Json }
      lot_order_submit: {
        Args: {
          _buyer_name: string
          _buyer_type: string
          _clan_id: string
          _lot_id: string
          _note: string
          _pay_source: string
          _rep_name: string
        }
        Returns: Json
      }
      matvong_admin_get_tokens: { Args: { _user_id: string }; Returns: number }
      matvong_admin_set_tokens: {
        Args: { _tokens: number; _user_id: string }
        Returns: number
      }
      matvong_clear_history: { Args: Record<PropertyKey, never>; Returns: Json }
      matvong_clue_vault: { Args: Record<PropertyKey, never>; Returns: Json }
      matvong_offer: {
        Args: { _kw: string; _lvl: string; _reason: string }
        Returns: Json
      }
      matvong_open: { Args: { _box: number }; Returns: Json }
      matvong_score_case: {
        Args: { _id: string; _note: string; _score: number; _valid: boolean }
        Returns: Json
      }
      matvong_submit_case: {
        Args: {
          _case_id: string
          _clues: string
          _content: string
          _link: string
        }
        Returns: Json
      }
      matvong_submit_deduction: {
        Args: { _clues: string; _content: string; _title: string }
        Returns: Json
      }
      matvong_submit_rumor: {
        Args: { _content: string; _overstep: boolean; _scope: string }
        Returns: Json
      }
      matvong_submit_trace: {
        Args: {
          _action: string
          _count: number
          _level: string
          _reason: string
          _target: string
        }
        Returns: Json
      }
      phh_add_assassin: {
        Args: { _data: Json; _qty: number; _unit: string }
        Returns: Json
      }
      phh_add_guard: {
        Args: { _data: Json; _qty: number; _unit: string }
        Returns: Json
      }
      phh_add_spins: { Args: { _data: Json; _qty: number }; Returns: Json }
      phh_add_tokens: { Args: { _extras: Json; _qty: number }; Returns: Json }
      phh_add_voucher: {
        Args: { _data: Json; _kind: string; _qty: number }
        Returns: Json
      }
      phh_admin_state_view: { Args: { _doc: Json }; Returns: Json }
      phh_assassin_orders: { Args: { _data: Json }; Returns: Json }
      phh_clan_add_guard: {
        Args: { _data: Json; _place: string; _qty: number; _unit: string }
        Returns: Json
      }
      phh_clan_payload: {
        Args: {
          _c: Omit<
            Database["public"]["Tables"]["clans"]["Row"],
            Database["public"]["Tables"]["clans"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      phh_clue_open: { Args: { _clue: Json }; Returns: boolean }
      phh_clues_live: {
        Args: { _all: boolean }
        Returns: {
          data: Json
          id: number
        }[]
      }
      phh_guard_info: {
        Args: { _unit: string }
        Returns: {
          label: string
          placed: boolean
          pts: number
        }[]
      }
      phh_in_clan: {
        Args: { _data: Json; _username: string }
        Returns: boolean
      }
      phh_is_auto_username: { Args: { _username: string }; Returns: boolean }
      phh_item_of: {
        Args: { _data: Json; _name: string; _qty: number }
        Returns: Json
      }
      phh_items_add: {
        Args: { _item: Json; _list: Json; _qty: number }
        Returns: Json
      }
      phh_loans: { Args: { _data: Json }; Returns: Json }
      phh_main_route: { Args: { _id: string }; Returns: boolean }
      phh_matvong_defaults: { Args: Record<PropertyKey, never>; Returns: Json }
      phh_matvong_normalize: { Args: { _state: Json }; Returns: Json }
      phh_matvong_store_self: { Args: { _state: Json }; Returns: Json }
      phh_matvong_week_key: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      phh_merit_steps: { Args: { _clan: boolean }; Returns: Json }
      phh_money: {
        Args: {
          _category: string
          _data: Json
          _delta: number
          _key: string
          _reason: string
        }
        Returns: Json
      }
      phh_order_status: {
        Args: { _data: Json; _order_id: string; _status: string }
        Returns: Json
      }
      phh_profile_payload: {
        Args: {
          _p: Omit<
            Database["public"]["Tables"]["profiles"]["Row"],
            Database["public"]["Tables"]["profiles"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      phh_provision_user: {
        Args: { _email: string; _name: string; _user_id: string }
        Returns: undefined
      }
      phh_rumor_reaches: {
        Args: { _rumor_id: string; _username: string }
        Returns: boolean
      }
      phh_stock_log: { Args: { _data: Json }; Returns: Json }
      profile_register: {
        Args: { _meta: Json; _username: string }
        Returns: string
      }
      push_subscribe: {
        Args: { _auth: string; _endpoint: string; _p256dh: string }
        Returns: undefined
      }
      push_unsubscribe: { Args: { _endpoint: string }; Returns: undefined }
      quest_admin_overview: { Args: Record<PropertyKey, never>; Returns: Json }
      quest_complete: { Args: { _assignment_id: string }; Returns: Json }
      quest_create: {
        Args: {
          _auto: boolean
          _content: string
          _kind: string
          _reward: number
          _title: string
          _user_ids: string[]
        }
        Returns: Json
      }
      quest_decline_dismiss: {
        Args: { _assignment_id: string }
        Returns: undefined
      }
      quest_delete: { Args: { _quest_id: string }; Returns: undefined }
      quest_hint_reroll: { Args: { _assignment_id: string }; Returns: Json }
      quest_my_list: { Args: Record<PropertyKey, never>; Returns: Json }
      quest_random_hint: { Args: { _user_id: string }; Returns: boolean }
      quest_respond: {
        Args: { _accept: boolean; _assignment_id: string }
        Returns: Json
      }
      quest_send: {
        Args: { _quest_id: string; _user_ids: string[] }
        Returns: string[]
      }
      quest_set_auto: {
        Args: { _auto: boolean; _quest_id: string }
        Returns: undefined
      }
      quest_withdraw: { Args: { _assignment_id: string }; Returns: undefined }
      roulette_admin_spin_matvong: {
        Args: { _rumor_id: string }
        Returns: Json
      }
      roulette_admin_spin_mtad: { Args: { _order_id: string }; Returns: Json }
      roulette_clear_tqtp_history: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      roulette_get_settings: { Args: Record<PropertyKey, never>; Returns: Json }
      roulette_investigate_matvong: {
        Args: { _rumor_id: string }
        Returns: Json
      }
      roulette_reset_mv_rates: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      roulette_reset_tqtp_weights: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      roulette_set_mv_rates: {
        Args: { _normal: number; _overstep: number }
        Returns: boolean
      }
      roulette_set_tqtp_weights: { Args: { _weights: Json }; Returns: boolean }
      roulette_spin_mv_demo: { Args: { _overstep: boolean }; Returns: boolean }
      roulette_spin_tqtp: { Args: Record<PropertyKey, never>; Returns: Json }
      scene_cancel: { Args: { _id: string }; Returns: Json }
      scene_list: { Args: Record<PropertyKey, never>; Returns: Json }
      scene_register: {
        Args: { _hours: number; _note: string; _place: string; _start: string }
        Returns: Json
      }
      set_admin_role: {
        Args: { _enabled: boolean; _user_id: string }
        Returns: undefined
      }
      site_admin_state_read: { Args: Record<PropertyKey, never>; Returns: Json }
      tcl_hire: {
        Args: { _family: boolean; _note: string; _qty: number; _unit: string }
        Returns: Json
      }
      username_available: { Args: { _username: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin"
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
      app_role: ["admin"],
    },
  },
} as const
