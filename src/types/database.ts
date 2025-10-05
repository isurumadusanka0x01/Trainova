export interface Database {
  public: {
    Tables: {
      courses: {
        Row: {
          id: string
          title: string
          description: string
          short_description: string
          price: number
          duration_hours: number
          level: 'beginner' | 'intermediate' | 'advanced'
          category: string
          instructor: string
          thumbnail_url: string
          video_url?: string
          created_at: string
          updated_at: string
          published: boolean
        }
        Insert: {
          id?: string
          title: string
          description: string
          short_description: string
          price: number
          duration_hours: number
          level: 'beginner' | 'intermediate' | 'advanced'
          category: string
          instructor: string
          thumbnail_url: string
          video_url?: string
          created_at?: string
          updated_at?: string
          published?: boolean
        }
        Update: {
          id?: string
          title?: string
          description?: string
          short_description?: string
          price?: number
          duration_hours?: number
          level?: 'beginner' | 'intermediate' | 'advanced'
          category?: string
          instructor?: string
          thumbnail_url?: string
          video_url?: string
          created_at?: string
          updated_at?: string
          published?: boolean
        }
      }
      enrollments: {
        Row: {
          id: string
          user_id: string
          course_id: string
          enrolled_at: string
          completed_at?: string
          progress: number
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          enrolled_at?: string
          completed_at?: string
          progress?: number
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          enrolled_at?: string
          completed_at?: string
          progress?: number
        }
      }
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          avatar_url?: string
          role: 'student' | 'instructor' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          avatar_url?: string
          role?: 'student' | 'instructor' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          avatar_url?: string
          role?: 'student' | 'instructor' | 'admin'
          created_at?: string
          updated_at?: string
        }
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
  }
}

