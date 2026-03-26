import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, Image, Alert, ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { useAuth } from '@/context/AuthContext';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { router } from 'expo-router';

type Step = 'welcome' | 'role' | 'user-form' | 'therapist-form' | 'login';

export default function RegisterScreen() {
  const { login, registerUser, registerTherapist } = useAuth();
  const [step, setStep] = useState<Step>('welcome');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  // user form
  const [uForm, setUForm] = useState({ nickname: '', email: '', password: '', ageBracket: '', avatar: null as string | null });
  // therapist form
  const [tForm, setTForm] = useState({ fullName: '', email: '', password: '', ageBracket: '', specialization: '', yearsExp: '', sessionRate: '', bio: '', avatar: null as string | null, certificateName: null as string | null });
  // login form
  const [lForm, setLForm] = useState({ email: '', password: '' });

  const pickAvatar = async (setter: (v: string) => void) => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 0.7, base64: true });
    if (!res.canceled && res.assets[0].base64) setter('data:image/jpeg;base64,' + res.assets[0].base64);
  };

  const pickCert = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ['application/pdf', 'image/*'] });
    if (!res.canceled && res.assets[0]) setTForm(p => ({ ...p, certificateName: res.assets[0].name }));
  };

  const handleLogin = async () => {
    setErr(''); setLoading(true);
    const result = await login(lForm.email, lForm.password);
    setLoading(false);
    if (result.success) router.replace('/');
    else setErr(result.error || 'Login failed');
  };

  const handleRegisterUser = async () => {
    const { nickname, email, password, ageBracket } = uForm;
    if (!nickname || !email || !password || !ageBracket) { setErr('Please fill all required fields'); return; }
    setErr(''); setLoading(true);
    const result = await registerUser(uForm);
    setLoading(false);
    if (result.success) router.replace('/');
    else setErr(result.error || 'Registration failed');
  };

  const handleRegisterTherapist = async () => {
    const { fullName, email, password, specialization, yearsExp } = tForm;
    if (!fullName || !email || !password || !specialization || !yearsExp) { setErr('Please fill all required fields'); return; }
    if (!tForm.certificateName) { setErr('Please upload your registration certificate'); return; }
    setErr(''); setLoading(true);
    const result = await registerTherapist({ ...tForm, certificate: tForm.certificateName });
    setLoading(false);
    if (result.success) router.replace('/');
    else setErr(result.error || 'Registration failed');
  };

  const inp = styles.input;
  const ErrBox = () => err ? <View style={styles.errBox}><Text style={styles.errText}>{err}</Text></View> : null;

  // ── WELCOME ──────────────────────────────────────────────
  if (step === 'welcome') return (
    <View style={styles.flex}>
      <View style={styles.heroWelcome}>
        <View style={styles.logoBubble}><Text style={{ fontSize: 34 }}>🧠</Text></View>
        <Text style={styles.brand}>Thera<Text style={styles.brandAccent}>care</Text></Text>
        <Text style={styles.brandSub}>YOUR MENTAL WELLNESS COMPANION</Text>
      </View>
      <View style={styles.formArea}>
        <Text style={styles.heading}>Welcome 💜</Text>
        <Text style={styles.subText}>Mental wellness support — always private, always safe.</Text>
        <TouchableOpacity style={styles.btnPrimary} onPress={() => setStep('role')}>
          <Text style={styles.btnPrimaryText}>Create Account</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnSecondary} onPress={() => { setStep('login'); setErr(''); }}>
          <Text style={styles.btnSecondaryText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // ── CHOOSE ROLE ──────────────────────────────────────────
  if (step === 'role') return (
    <ScrollView style={styles.flex} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.heroShort}>
        <TouchableOpacity onPress={() => setStep('welcome')} style={styles.backBtn}><Text style={styles.backTxt}>← Back</Text></TouchableOpacity>
        <Text style={styles.heading}>Who are you?</Text>
        <Text style={styles.subText}>Choose the account type that fits you.</Text>
      </View>
      <View style={styles.formArea}>
        {[
          { r: 'user', icon: '🙋', title: "I'm seeking support", sub: 'Access AI chat, therapist bookings, mood tracking and journaling.', color: Colors.primary },
          { r: 'therapist', icon: '🩺', title: "I'm a therapist", sub: 'Manage your profile, receive bookings and connect with clients.', color: '#0D9488' },
        ].map(opt => (
          <TouchableOpacity key={opt.r} style={[styles.roleCard, { borderColor: Colors.cardBorder }]}
            onPress={() => { setStep(opt.r === 'user' ? 'user-form' : 'therapist-form'); setErr(''); }}>
            <View style={[styles.roleIcon, { backgroundColor: opt.color + '22' }]}>
              <Text style={{ fontSize: 26 }}>{opt.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.roleTitle}>{opt.title}</Text>
              <Text style={styles.roleSub}>{opt.sub}</Text>
            </View>
          </TouchableOpacity>
        ))}
        <TouchableOpacity onPress={() => { setStep('login'); setErr(''); }}>
          <Text style={styles.linkText}>Already have an account? Sign in</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  // ── USER SIGN UP ─────────────────────────────────────────
  if (step === 'user-form') return (
    <ScrollView style={styles.flex} contentContainerStyle={{ paddingBottom: 60 }}>
      <View style={styles.heroShort}>
        <TouchableOpacity onPress={() => setStep('role')} style={styles.backBtn}><Text style={styles.backTxt}>← Back</Text></TouchableOpacity>
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.subText}>Anonymous — only your nickname is visible</Text>
      </View>
      <View style={styles.formArea}>
        <ErrBox />
        {/* Avatar */}
        <Text style={styles.label}>PROFILE PHOTO (OPTIONAL)</Text>
        <TouchableOpacity style={styles.avatarPicker} onPress={() => pickAvatar(v => setUForm(p => ({ ...p, avatar: v })))}>
          {uForm.avatar ? <Image source={{ uri: uForm.avatar }} style={styles.avatarImg} /> : <Text style={{ fontSize: 32 }}>📷</Text>}
        </TouchableOpacity>

        <Text style={styles.label}>NICKNAME *</Text>
        <TextInput style={inp} placeholder="e.g. CalmRiver, StarGazer" placeholderTextColor={Colors.textDim} value={uForm.nickname} onChangeText={v => setUForm(p => ({ ...p, nickname: v }))} />

        <Text style={styles.label}>EMAIL *</Text>
        <TextInput style={inp} placeholder="you@email.com" placeholderTextColor={Colors.textDim} keyboardType="email-address" autoCapitalize="none" value={uForm.email} onChangeText={v => setUForm(p => ({ ...p, email: v }))} />

        <Text style={styles.label}>PASSWORD *</Text>
        <TextInput style={inp} placeholder="Min 8 characters" placeholderTextColor={Colors.textDim} secureTextEntry value={uForm.password} onChangeText={v => setUForm(p => ({ ...p, password: v }))} />

        <Text style={styles.label}>AGE BRACKET *</Text>
        {['13-17', '18-24', '25-34', '35-44', '45-54', '55+'].map(a => (
          <TouchableOpacity key={a} style={[styles.optionBtn, uForm.ageBracket === a && styles.optionBtnActive]} onPress={() => setUForm(p => ({ ...p, ageBracket: a }))}>
            <Text style={[styles.optionTxt, uForm.ageBracket === a && { color: Colors.accent }]}>{a} years</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={[styles.btnPrimary, { marginTop: 16 }]} onPress={handleRegisterUser} disabled={loading}>
          {loading ? <ActivityIndicator color={Colors.white} /> : <Text style={styles.btnPrimaryText}>Create Account 💜</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  // ── THERAPIST SIGN UP ────────────────────────────────────
  if (step === 'therapist-form') return (
    <ScrollView style={styles.flex} contentContainerStyle={{ paddingBottom: 60 }}>
      <View style={[styles.heroShort, { backgroundColor: '#0D2B1A' }]}>
        <TouchableOpacity onPress={() => setStep('role')} style={styles.backBtn}><Text style={styles.backTxt}>← Back</Text></TouchableOpacity>
        <Text style={styles.heading}>Therapist Registration</Text>
        <Text style={[styles.subText, { color: '#6EE7B7' }]}>🩺 Your credentials will be verified</Text>
      </View>
      <View style={styles.formArea}>
        <ErrBox />

        <Text style={styles.label}>PROFILE PHOTO *</Text>
        <TouchableOpacity style={styles.avatarPicker} onPress={() => pickAvatar(v => setTForm(p => ({ ...p, avatar: v })))}>
          {tForm.avatar ? <Image source={{ uri: tForm.avatar }} style={styles.avatarImg} /> : <Text style={{ fontSize: 32 }}>📷</Text>}
        </TouchableOpacity>

        <Text style={styles.label}>FULL NAME *</Text>
        <TextInput style={inp} placeholder="Dr. Jane Smith" placeholderTextColor={Colors.textDim} value={tForm.fullName} onChangeText={v => setTForm(p => ({ ...p, fullName: v }))} />

        <Text style={styles.label}>PROFESSIONAL EMAIL *</Text>
        <TextInput style={inp} placeholder="doctor@clinic.com" placeholderTextColor={Colors.textDim} keyboardType="email-address" autoCapitalize="none" value={tForm.email} onChangeText={v => setTForm(p => ({ ...p, email: v }))} />

        <Text style={styles.label}>PASSWORD *</Text>
        <TextInput style={inp} placeholder="Min 8 characters" placeholderTextColor={Colors.textDim} secureTextEntry value={tForm.password} onChangeText={v => setTForm(p => ({ ...p, password: v }))} />

        <Text style={styles.label}>AGE BRACKET</Text>
        {['25-34', '35-44', '45-54', '55+'].map(a => (
          <TouchableOpacity key={a} style={[styles.optionBtn, tForm.ageBracket === a && styles.optionBtnActive]} onPress={() => setTForm(p => ({ ...p, ageBracket: a }))}>
            <Text style={[styles.optionTxt, tForm.ageBracket === a && { color: Colors.accent }]}>{a} years</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.label}>SPECIALIZATION(S) *</Text>
        <TextInput style={inp} placeholder="e.g. Anxiety, CBT, Trauma, Adolescents" placeholderTextColor={Colors.textDim} value={tForm.specialization} onChangeText={v => setTForm(p => ({ ...p, specialization: v }))} />

        <Text style={styles.label}>YEARS OF EXPERIENCE *</Text>
        {['1-2 years', '3-5 years', '6-10 years', '11-15 years', '15+ years'].map(y => (
          <TouchableOpacity key={y} style={[styles.optionBtn, tForm.yearsExp === y && styles.optionBtnActive]} onPress={() => setTForm(p => ({ ...p, yearsExp: y }))}>
            <Text style={[styles.optionTxt, tForm.yearsExp === y && { color: Colors.accent }]}>{y}</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.label}>SESSION RATE (₦) *</Text>
        <TextInput style={inp} placeholder="e.g. 8000" placeholderTextColor={Colors.textDim} keyboardType="numeric" value={tForm.sessionRate} onChangeText={v => setTForm(p => ({ ...p, sessionRate: v }))} />

        <Text style={styles.label}>SHORT BIO</Text>
        <TextInput style={[inp, { height: 90, textAlignVertical: 'top', paddingTop: 12 }]} placeholder="Briefly describe your approach…" placeholderTextColor={Colors.textDim} multiline value={tForm.bio} onChangeText={v => setTForm(p => ({ ...p, bio: v }))} />

        <Text style={styles.label}>REGISTRATION CERTIFICATE *</Text>
        <TouchableOpacity style={[styles.filePicker, tForm.certificateName && { borderColor: Colors.primary }]} onPress={pickCert}>
          <Text style={{ fontSize: 24 }}>{tForm.certificateName ? '✅' : '📄'}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.filePickerTxt, tForm.certificateName && { color: Colors.accent }]}>
              {tForm.certificateName || 'Tap to upload certificate'}
            </Text>
            <Text style={styles.filePickerHint}>PDF, JPG, PNG accepted</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.infoBanner}>
          <Text style={styles.infoTxt}>ℹ️ Your certificate will be reviewed within 24–48 hours.</Text>
        </View>

        <TouchableOpacity style={[styles.btnPrimary, { backgroundColor: '#0D9488', shadowColor: '#0D9488', marginTop: 16 }]} onPress={handleRegisterTherapist} disabled={loading}>
          {loading ? <ActivityIndicator color={Colors.white} /> : <Text style={styles.btnPrimaryText}>Submit Registration 🩺</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  // ── LOGIN ────────────────────────────────────────────────
  if (step === 'login') return (
    <ScrollView style={styles.flex} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.heroWelcome}>
        <View style={styles.logoBubble}><Text style={{ fontSize: 34 }}>🧠</Text></View>
        <Text style={styles.brand}>Thera<Text style={styles.brandAccent}>care</Text></Text>
      </View>
      <View style={styles.formArea}>
        <Text style={styles.heading}>Welcome back 💜</Text>
        <ErrBox />
        <Text style={styles.label}>EMAIL</Text>
        <TextInput style={inp} placeholder="you@email.com" placeholderTextColor={Colors.textDim} keyboardType="email-address" autoCapitalize="none" value={lForm.email} onChangeText={v => setLForm(p => ({ ...p, email: v }))} />
        <Text style={styles.label}>PASSWORD</Text>
        <TextInput style={inp} placeholder="••••••••" placeholderTextColor={Colors.textDim} secureTextEntry value={lForm.password} onChangeText={v => setLForm(p => ({ ...p, password: v }))} />
        <TouchableOpacity style={[styles.btnPrimary, { marginTop: 16 }]} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color={Colors.white} /> : <Text style={styles.btnPrimaryText}>Sign In</Text>}
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setStep('welcome'); setErr(''); }}>
          <Text style={styles.linkText}>← Back to welcome</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  return null;
}

const styles = StyleSheet.create({
  flex:             { flex: 1, backgroundColor: Colors.bg },
  heroWelcome:      { backgroundColor: '#F5F0F8"', padding: 48, alignItems: 'center', paddingTop: 80 },
  heroShort:        { backgroundColor: '#16213E', padding: 28, paddingTop: 60 },
  logoBubble:       { width: 76, height: 76, borderRadius: 38, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  brand:            { fontFamily: 'monospace', fontSize: 40, color: Colors.white },
  brandAccent:      { color: Colors.accent, fontStyle: 'italic' },
  brandSub:         { fontSize: 11, color: Colors.textMuted, letterSpacing: 2, marginTop: 6 },
  formArea:         { flex: 1, padding: 24, gap: 12 },
  heading:          { fontFamily: 'monospace', fontSize: 26, color: Colors.text, marginBottom: 4 },
  subText:          { fontSize: 13, color: Colors.textMuted },
  label:            { fontSize: 11, color: Colors.accent, fontWeight: '700', letterSpacing: 1 },
  input:            { backgroundColor: Colors.inputBg, borderWidth: 1.5, borderColor: Colors.cardBorder, borderRadius: Radius.md, padding: 14, fontSize: 14, color: Colors.text },
  errBox:           { backgroundColor: 'rgba(239,68,68,0.12)', borderWidth: 1, borderColor: 'rgba(239,68,68,0.3)', borderRadius: Radius.md, padding: 12 },
  errText:          { color: '#FCA5A5', fontSize: 13 },
  btnPrimary:       { backgroundColor: Colors.primary, borderRadius: Radius.md, padding: 15, alignItems: 'center', shadowColor: Colors.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 16, elevation: 8 },
  btnPrimaryText:   { color: Colors.white, fontWeight: '700', fontSize: 15 },
  btnSecondary:     { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: Radius.md, padding: 15, alignItems: 'center' },
  btnSecondaryText: { color: Colors.accent, fontWeight: '600', fontSize: 14 },
  linkText:         { color: Colors.accent, fontSize: 13, textAlign: 'center', textDecorationLine: 'underline', paddingVertical: 8 },
  backBtn:          { marginBottom: 12 },
  backTxt:          { color: Colors.textMuted, fontSize: 13 },
  avatarPicker:     { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.inputBg, borderWidth: 2, borderColor: Colors.cardBorder, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  avatarImg:        { width: '100%', height: '100%' },
  optionBtn:        { backgroundColor: Colors.card, borderWidth: 1.5, borderColor: Colors.cardBorder, borderRadius: Radius.md, padding: 12 },
  optionBtnActive:  { borderColor: Colors.accent, backgroundColor: Colors.primary + '22' },
  optionTxt:        { fontSize: 14, color: Colors.textMuted, fontWeight: '600' },
  roleCard:         { backgroundColor: Colors.card, borderWidth: 2, borderRadius: Radius.xl, padding: 18, flexDirection: 'row', gap: 14, alignItems: 'center' },
  roleIcon:         { width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  roleTitle:        { fontFamily: 'monospace', fontSize: 17, color: Colors.text, marginBottom: 4 },
  roleSub:          { fontSize: 12, color: Colors.textMuted, lineHeight: 18 },
  filePicker:       { backgroundColor: Colors.inputBg, borderWidth: 2, borderColor: Colors.cardBorder, borderStyle: 'dashed', borderRadius: Radius.md, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  filePickerTxt:    { fontSize: 13, fontWeight: '700', color: Colors.textMuted },
  filePickerHint:   { fontSize: 11, color: Colors.textDim, marginTop: 2 },
  infoBanner:       { backgroundColor: 'rgba(16,185,129,0.12)', borderWidth: 1, borderColor: 'rgba(16,185,129,0.3)', borderRadius: Radius.md, padding: 12 },
  infoTxt:          { fontSize: 12, color: '#6EE7B7', lineHeight: 18 },
});
