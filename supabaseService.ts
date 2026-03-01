import { supabase } from './supabase';
import { UserProfile, Task, Note, ShopItem, Goal } from './types';

export const supabaseService = {
  async saveUserData(userName: string, data: {
    profile: UserProfile;
    tasks: Task[];
    goals: Goal[];
    notes: Note[];
    shopItems: ShopItem[];
  }) {
    const { error } = await supabase
      .from('guardian_data')
      .upsert({ 
        user_name: userName, 
        profile: data.profile,
        tasks: data.tasks,
        goals: data.goals,
        notes: data.notes,
        shop_items: data.shopItems,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_name' });
    
    if (error) {
      console.error('Error saving to Supabase:', error);
      return false;
    }
    return true;
  },

  async loadUserData(userName: string) {
    const { data, error } = await supabase
      .from('guardian_data')
      .select('*')
      .eq('user_name', userName)
      .single();

    if (error) {
      if (error.code !== 'PGRST116') { // PGRST116 is "no rows found"
        console.error('Error loading from Supabase:', error);
      }
      return null;
    }
    return data;
  }
};
