import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { TopBar } from '@/components/TopBar';
import { HamburgerDrawer } from '@/components/HamburgerDrawer';
import { Colors } from '@/constants/theme';

export const TabContext = React.createContext<{
  tab: string;
  setTab: (t: string) => void; // also navigates
}>({ tab: 'home', setTab: () => {} });

export default function TabsLayout() {
  const { user } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  const defaultTab = user?.role === 'therapist' ? 'dashboard' : 'home';
  const [tab, setTabState] = useState(defaultTab);
  const [menuOpen, setMenuOpen] = useState(false);

  // sync state when router path changes (deep links, manual URL)
  useEffect(() => {
    const last = segments[segments.length - 1];
    if (last && last !== tab) {
      setTabState(last);
    }
  }, [segments]);

  if (!user) return null;

  const changeTab = (t: string) => {
    setTabState(t);
    // navigate to the corresponding screen under the tabs group
    router.replace(`/(tabs)/${t}` as any);
  };

  return (
    <TabContext.Provider value={{ tab, setTab: changeTab }}>
      <View style={styles.container}>
        <TopBar tab={tab} onOpenMenu={() => setMenuOpen(true)} user={user} />
        <View style={styles.screen}>
          <Slot />
        </View>
        {menuOpen && (
          <HamburgerDrawer
            active={tab}
            onNav={(t) => { changeTab(t); setMenuOpen(false); }}
            user={user}
            onClose={() => setMenuOpen(false)}
          />
        )}
      </View>
    </TabContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.Background },
  screen:    { flex: 1 },
});
