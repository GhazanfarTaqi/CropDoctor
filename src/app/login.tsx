import { useState } from "react";
import { useRouter } from "expo-router";
import { signIn } from "../../lib/auth";
import { AuthScreen, Field, Message, PrimaryButton, SwitchLink } from "../../components/auth-ui";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !password) {
      setError("ای میل اور پاس ورڈ درج کریں");
      return;
    }
    setError(null);
    setLoading(true);
    const message = await signIn(email.trim(), password);
    setLoading(false);
    // On success the auth listener updates the session and the
    // protected-route guard moves the user to the home screen.
    if (message) setError(message);
  }

  return (
    <AuthScreen title="خوش آمدید" subtitle="اپنے اکاؤنٹ میں لاگ ان کریں">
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
        placeholder="••••••••"
        secureTextEntry
        autoComplete="password"
        textContentType="password"
        onSubmitEditing={handleLogin}
      />
      <Message text={error} kind="error" />
      <PrimaryButton label="لاگ ان" loading={loading} onPress={handleLogin} />
      <SwitchLink
        prompt="اکاؤنٹ نہیں ہے؟"
        action="سائن اپ کریں"
        onPress={() => router.replace("/signup")}
      />
    </AuthScreen>
  );
}
