// ─────────────────────────────────────────────────────────────
// constants/theme.ts
// TheraCare Design System — colors, typography, spacing, data
// ─────────────────────────────────────────────────────────────

export const Colors = {
 primary:      "#7C3AED",
  primaryLight: "#EDE9FE",
  teal:         "#0D9488",
  tealLight:    "#CCFBF1",
  
  muted:        "#6B7280",
  bg:           "#1E1B4B",   // ← dark purple background
  bgCard:       "#2D2A5E",   // ← slightly lighter for cards
  white:        "#FFFFFF",
  border:       "#3D3A7A",   // ← darker border


 
  surface:      '#1A1A2E',
  card:         '#16213E',
  cardBorder:   '#0F3460',
  inputBg:      '#16213E',
  navBg:        '#0F0A1E',
  
  primaryDark:  '#F5F0F8"',
  accent:       '#E879F9',
  text:         '#FFFFFF',
  textMuted:    '#B0B0B0',
  textDim:      '#808080',
  success:      '#10B981',
  warning:      '#F59E0B',
  danger:       '#EF4444',
  info:         '#3B82F6',
  

  // Therapist theme (teal)
  therapistBg:      '#0D2B1A',
  therapistSurface: '#1A3A2E',
  therapistAccent:  '#6EE7B7',
} as const;

export const Typography = {
  serif:    'monospace',
  sans:     'System',
  xs:   10, sm: 12, base: 14, md: 16, lg: 18, xl: 22, '2xl': 26, '3xl': 32,
  light:   '300' as const,
  regular: '400' as const,
  medium:  '500' as const,
  semibold:'600' as const,
  bold:    '700' as const,
  extrabold:'800' as const,
} as const;

export const Spacing = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 20, '2xl': 24, '3xl': 32, '4xl': 48,
} as const;

export const Radius = {
  sm: 8, md: 14, lg: 20, xl: 28, full: 9999,
} as const;

export const Shadows = {
  card: {
    shadowColor: '#A300A3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  glow: {
    shadowColor: '#A300A3',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  tealGlow: {
    shadowColor: '#0D9488',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
} as const;

export const MOODS = [
  { key: 'great', emoji: '😄', label: 'Great', color: '#A300A3' },
  { key: 'good',  emoji: '🙂', label: 'Good',  color: '#A300A3' },
  { key: 'okay',  emoji: '😐', label: 'Okay',  color: '#A300A3' },
  { key: 'low',   emoji: '😔', label: 'Low',   color: '#A300A3' },
  { key: 'awful', emoji: '😢', label: 'Awful', color: '#A300A3' },
] as const;

export const USER_NAV = [
  { id: 'home',       label: 'Home',       icon: '🏠', desc: 'Dashboard & mood' },
  { id: 'ai',         label: 'Thera AI',   icon: '🧠', desc: 'AI wellness chat' },
  { id: 'journal',    label: 'Journal',    icon: '📓', desc: 'Private entries' },
  { id: 'therapists', label: 'Therapists', icon: '👥', desc: 'Book a session' },
  { id: 'resources',  label: 'Resources',  icon: '📚', desc: 'Read & learn' },
  { id: 'profile',    label: 'Profile',    icon: '👤', desc: 'Your account' },
] as const;

export const THERAPIST_NAV = [
  { id: 'dashboard', label: 'Dashboard',  icon: '📊', desc: 'Overview & stats' },
  { id: 'bookings',  label: 'Bookings',   icon: '📅', desc: 'Sessions & clients' },
  { id: 'clients',   label: 'Clients',    icon: '👥', desc: 'Your client list' },
  { id: 'resources', label: 'Resources',  icon: '📚', desc: 'Share materials' },
  { id: 'profile',   label: 'Profile',    icon: '👤', desc: 'Your profile' },
] as const;

export const RESOURCES = [
  { id: 1, cat: 'Anxiety',       title: 'Understanding Anxiety',           desc: 'What anxiety really is and practical ways to manage it daily.',     icon: '💭', grad: 'linear-gradient(135deg,#A300A3,#A300A3)' },
  { id: 2, cat: 'Self-Care',     title: 'Building Your Emotional Toolkit',  desc: 'Five powerful habits that support your mental wellbeing.',           icon: '🧰', grad: 'linear-gradient(135deg,#A300A3,#A300A3)' },
  { id: 3, cat: 'Relationships', title: 'Communicating Your Feelings',      desc: 'Express yourself without conflict or emotional withdrawal.',         icon: '💬', grad: 'linear-gradient(135deg,#A300A3,#A300A3)' },
  { id: 4, cat: 'Mindfulness',   title: 'The Science of Breathwork',        desc: 'Why controlled breathing genuinely calms your nervous system.',      icon: '🌿', grad: 'linear-gradient(135deg,#A300A3,#A300A3)' },
] as const;

export const DEMO_THERAPISTS = [
  { id: 1, name: 'Dr. Amara Osei',  spec: ['Anxiety','Trauma','CBT'],         bio: '8 years helping individuals navigate challenges using evidence-based CBT.', rating: 4.9, reviews: 47, emoji: '👩🏾‍⚕️', rate: '₦8,000', avail: 'Mon–Fri', yearsExp: '8 years' },
  { id: 2, name: 'David Mensah',    spec: ['Relationships','Grief','Growth'],  bio: 'Warm counsellor specialising in relationship dynamics and personal growth.', rating: 4.7, reviews: 31, emoji: '👨🏿‍⚕️', rate: '₦6,000', avail: 'Tue–Sat', yearsExp: '5 years' },
  { id: 3, name: 'Dr. Chisom Eze',  spec: ['Adolescents','Family','ADHD'],     bio: 'Child & family therapist bringing empathy to young minds across West Africa.', rating: 4.8, reviews: 58, emoji: '👩🏽‍⚕️', rate: '₦7,500', avail: 'Mon–Thu', yearsExp: '12 years' },
] as const;

export const DEMO_BOOKINGS = [
  { id: 'b1', clientName: 'Anonymous_User42', clientAge: '18-24', date: 'Mon 9 Jun', time: '10:00 AM', status: 'pending',   note: 'Struggling with anxiety and sleep issues', paid: true },
  { id: 'b2', clientName: 'Anonymous_User17', clientAge: '25-34', date: 'Wed 11 Jun', time: '2:00 PM',  status: 'confirmed', note: 'Grief counselling follow-up', paid: true },
  { id: 'b3', clientName: 'Anonymous_User88', clientAge: '18-24', date: 'Fri 13 Jun', time: '11:30 AM', status: 'pending',   note: 'First session — general support', paid: false },
] as const;

export const DEMO_CLIENTS = [
  { id: 'c1', name: 'Anonymous_User42', age: '18-24', sessions: 3, lastSeen: '2 days ago', mood: 'low',  note: 'Making progress with sleep routines' },
  { id: 'c2', name: 'Anonymous_User17', age: '25-34', sessions: 7, lastSeen: 'Yesterday',  mood: 'okay', note: 'Working through grief stages' },
  { id: 'c3', name: 'Anonymous_User88', age: '18-24', sessions: 1, lastSeen: 'Today',      mood: 'awful',note: 'New client — first session completed' },
] as const;
