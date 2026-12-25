import { useState } from "react";
import { useRouter } from "expo-router";
import { signUp } from "../../lib/auth";
import { AuthScreen, Field, Message, PrimaryButton, SwitchLink } from "../../components/auth-ui";

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    setInfo(null);
    if (!name.trim() || !email.trim() || !password) {
      setError("تمام خانے پُر کریں");
      return;
    }
    if (password.length < 6) {
      setError("پاس ورڈ کم از کم ۶ حروف کا ہونا چاہیے");
      return;
    }
    if (password !== confirm) {
      setError("پاس ورڈ ایک جیسے نہیں ہیں");
      return;
    }
    setError(null);
    setLoading(true);
    const result = await signUp(name.trim(), email.trim(), password);
    setLoading(false);
    if (result.error) setError(result.error);
    else if (result.needsConfirmation)
      setInfo("اکاؤنٹ بن گیا! تصدیق کے لیے اپنی ای میل چیک کریں، پھر لاگ ان کریں۔");
    // Otherwise a session was created and the guard opens the home screen.
  }

  return (
    <AuthScreen title="نیا اکاؤنٹ" subtitle="کراپ ڈاکٹر استعمال کرنے کے لیے سائن اپ کریں">
      <Field
        label="نام"
        value={name}
        onChangeText={setName}
        placeholder="آپ کا نام"
        autoComplete="name"
        textContentType="name"
      />
      <Field
        label="ای میل"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
      />
      <Field
        label="پاس ورڈ"
        value={password}
        onChangeText={setPassword}
        placeholder="کم از کم ۶ حروف"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <Field
        label="پاس ورڈ دوبارہ"
        value={confirm}
        onChangeText={setConfirm}
        placeholder="••••••••"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
        onSubmitEditing={handleSignup}
      />
      <Message text={error} kind="error" />
      <Message text={info} kind="info" />
      <PrimaryButton label="سائن اپ" loading={loading} onPress={handleSignup} />
      <SwitchLink
        prompt="پہلے سے اکاؤنٹ ہے؟"
        action="لاگ ان کریں"
        onPress={() => router.replace("/login")}
      />
    </AuthScreen>
  );
}
