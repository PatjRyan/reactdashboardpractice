import { supabase } from '../lib/supabase';
import type { Widget } from '../types/dashboard';

export interface DashboardConfig {
  user_id: string;
  config: {
    widgets: Widget[];
    backgroundUrl: string;
  };
}

/**
 * Service to handle dashboard configuration in Supabase.
 * The 'config' column should be of type 'jsonb' in Postgres.
 */
export const dashboardService = {
  /**
   * Upsert a user's dashboard configuration.
   * PostgreSQL's 'jsonb' handles this efficiently by storing it in a binary format.
   * 
   * @param userId The unique ID of the user
   * @param widgets Current array of widgets
   * @param backgroundUrl Current background URL
   */
  async upsertDashboardConfig(userId: string, widgets: Widget[], backgroundUrl: string) {
    const { data, error } = await supabase
      .from('user_dashboards')
      .upsert(
        { 
          user_id: userId, 
          config: { widgets, backgroundUrl },
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id' }
      )
      .select()
      .single();

    if (error) {
      console.error('Error upserting dashboard config:', error);
      throw error;
    }

    return data;
  },

  /**
   * Fetch a user's dashboard configuration.
   */
  async getDashboardConfig(userId: string) {
    const { data, error } = await supabase
      .from('user_dashboards')
      .select('config')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 is "no rows found"
      console.error('Error fetching dashboard config:', error);
      throw error;
    }

    return data?.config as DashboardConfig['config'] | null;
  }
};
