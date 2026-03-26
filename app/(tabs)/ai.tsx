
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useAuth } from "@/context/AuthContext";
import { askThera } from "@/services/ai";
import { Colors, Spacing } from "@/constants/theme";

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function AIScreen() {
  const { user } = useAuth();

  const [msgs, setMsgs] = useState<Message[]>([ 
    {
      role: "ai",
      text: `Hello ${user?.nickname ?? "there"} 💜 I'm Thera, your wellness AI. I'm here to listen without judgment. How are you feeling right now?`,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<ScrollView | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [msgs, loading]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput("");
    setMsgs((prev) => [...prev, { role: "user", text }]);
    setLoading(true);
    try {
      const reply = await askThera(text, null, msgs);
      setMsgs((prev) => [...prev, { role: "ai", text: reply }]);
    } catch {
      setMsgs((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Having trouble connecting. Take a slow breath — I'll be right back. 💜",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.statusBar}>
        <View style={styles.statusAvatar}>
          <Text style={{ fontSize: 16 }}>🧠</Text>
        </View>
        <View>
          <Text style={styles.statusName}>Thera AI</Text>
          <Text style={styles.statusOnline}>🟢 Online · Confidential</Text>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.msgList}
        contentContainerStyle={styles.msgContent}
        showsVerticalScrollIndicator={false}
      >
        {msgs.map((m, i) => (
          <View key={i} style={{ alignItems: m.role === "user" ? "flex-end" : "flex-start" }}>
            <View style={[styles.bubble, m.role === "user" ? styles.userBubble : styles.aiBubble]}>
              <Text style={[styles.bubbleTxt, { color: m.role === "user" ? Colors.white : Colors.text }]}>
                {m.text}
              </Text>
            </View>
          </View>
        ))}

        {loading && (
          <View style={{ alignItems: "flex-start" }}>
            <View style={[styles.bubble, styles.aiBubble, styles.loadingBubble]}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.textInput}
          placeholder="Share how you're feeling…"
          placeholderTextColor={Colors.textDim}
          value={input}
          onChangeText={setInput}
          multiline
          blurOnSubmit={false}
        />
        <TouchableOpacity
          onPress={send}
          disabled={!input.trim() || loading}
          style={[
            styles.sendBtn,
            input.trim() && !loading ? styles.sendBtnActive : styles.sendBtnDisabled,
          ]}
        >
          <Text style={{ color: Colors.white, fontSize: 18 }}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: Colors.bg },
  statusBar:       { backgroundColor: Colors.primary + "15", borderBottomWidth: 1, borderBottomColor: Colors.primary + "33", padding: Spacing.md, flexDirection: "row", alignItems: "center" },
  statusAvatar:    { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, justifyContent: "center", alignItems: "center", marginRight: 10 },
  statusName:      { fontSize: 13, fontWeight: "700", color: Colors.text },
  statusOnline:    { fontSize: 11, color: Colors.accent },
  msgList:         { flex: 1 },
  msgContent:      { padding: 16, paddingBottom: 24 },
  bubble:          { maxWidth: "82%", padding: 14, borderRadius: 18, marginBottom: 10 },
  aiBubble:        { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.cardBorder, borderTopLeftRadius: 4 },
  userBubble:      { backgroundColor: Colors.primary, borderTopRightRadius: 4 },
  bubbleTxt:       { fontSize: 14, lineHeight: 22 },
  loadingBubble:   { flexDirection: "row", padding: 16 },
  dot:             { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.accent, marginRight: 6 },
  inputBar:        { flexDirection: "row", alignItems: "flex-end", padding: Spacing.md, backgroundColor: Colors.navBg, borderTopWidth: 1, borderTopColor: Colors.cardBorder },
  textInput:       { flex: 1, backgroundColor: Colors.inputBg, borderWidth: 1.5, borderColor: Colors.cardBorder, borderRadius: 20, padding: 12, fontSize: 14, color: Colors.text, maxHeight: 90, marginRight: 10 },
  sendBtn:         { width: 46, height: 46, borderRadius: 23, justifyContent: "center", alignItems: "center" },
  sendBtnActive:   { backgroundColor: Colors.primary },
  sendBtnDisabled: { backgroundColor: Colors.textDim },
});