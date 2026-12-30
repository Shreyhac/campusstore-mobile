import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FormField from '@/components/FormField';
import { colors } from '@/constants/colors';

import { submitAccount } from '../../utils/submitAccount';
import {
  validateAccount,
  type AccountErrors,
  type AccountMode,
  type AccountValues,
} from '../../utils/validateAccount';

const OFFLINE_LOGOUT =
  'You are logged out on this phone. There was no connection, so the server was not told.';

const emptyValues: AccountValues = { fullName: '', email: '', password: '', confirmPassword: '' };

// A16: one screen for new and returning students. The mode decides which fields are shown.
// A17: a valid form is sent to Supabase Auth. Only a real session opens the profile.
export default function SignupScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<AccountMode>('signup');
  const [values, setValues] = useState<AccountValues>(emptyValues);
  const [errors, setErrors] = useState<AccountErrors>({});
  // A19: set by the profile when the phone is logged out but the server could not be reached.
  const { notice } = useLocalSearchParams<{ notice?: string }>();
  const [message, setMessage] = useState(notice === 'offline' ? OFFLINE_LOGOUT : '');
  const [isSending, setIsSending] = useState(false);
  // Two fast taps can both arrive before the button is redrawn. The ref blocks the second one.
  const sendingRef = useRef(false);
  const isOpenRef = useRef(true);

  const isSignup = mode === 'signup';

  useEffect(() => {
    isOpenRef.current = true;
    return () => {
      isOpenRef.current = false;
    };
  }, []);

  const changeField = (field: keyof AccountValues, text: string) => {
    setValues((current) => ({ ...current, [field]: text }));
    // The old error is about the old text, so it goes away while typing.
    setErrors((current) => ({ ...current, [field]: undefined }));
    setMessage('');
  };

  const changeMode = (nextMode: AccountMode) => {
    if (nextMode === mode || isSending) return;
    setMode(nextMode);
    // Name and email may stay, but passwords and errors never carry over.
    setValues((current) => ({ ...current, password: '', confirmPassword: '' }));
    setErrors({});
    setMessage('');
  };

  const handleSubmit = async () => {
    if (sendingRef.current) return;

    const nextErrors = validateAccount(mode, values);
    setErrors(nextErrors);
    setMessage('');
    if (Object.keys(nextErrors).length > 0) return;

    sendingRef.current = true;
    setIsSending(true);
    const result = await submitAccount(mode, values);
    sendingRef.current = false;

    // The user went back while waiting. Do not pull them to another screen.
    if (!isOpenRef.current) return;
    setIsSending(false);

    if (result.status === 'error') {
      setMessage(result.message);
      return;
    }

    // The server accepted the password, so it is not needed any more.
    setValues((current) => ({ ...current, password: '', confirmPassword: '' }));

    if (result.status === 'signedIn') {
      // replace, not push: Back must not return to the form.
      router.replace('/profile');
    } else {
      setMessage('Check your email to confirm your account, then sign in. You are not signed in yet.');
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      {/* Makes room for the keyboard, so the button can always be reached by scrolling */}
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title} accessibilityRole="header">
            {isSignup ? 'Create your account' : 'Welcome back'}
          </Text>
          <Text style={styles.intro}>You can browse and fill your cart without an account.</Text>

          <View style={styles.modes}>
            <ModeButton label="Sign up" selected={isSignup} onPress={() => changeMode('signup')} />
            <ModeButton label="Sign in" selected={!isSignup} onPress={() => changeMode('signin')} />
          </View>

          {isSignup && (
            <FormField
              label="Full name"
              value={values.fullName}
              onChangeText={(text) => changeField('fullName', text)}
              error={errors.fullName}
              editable={!isSending}
              autoCapitalize="words"
              autoComplete="name"
            />
          )}
          <FormField
            label="Email"
            value={values.email}
            onChangeText={(text) => changeField('email', text)}
            error={errors.email}
            editable={!isSending}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
          />
          <FormField
            // The key gives each mode its own input, so nothing typed in one shows in the other.
            key={`password-${mode}`}
            label="Password"
            value={values.password}
            onChangeText={(text) => changeField('password', text)}
            error={errors.password}
            editable={!isSending}
            placeholder={isSignup ? 'At least 8 characters' : undefined}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete={isSignup ? 'new-password' : 'current-password'}
          />
          {isSignup && (
            <FormField
              label="Confirm password"
              value={values.confirmPassword}
              onChangeText={(text) => changeField('confirmPassword', text)}
              error={errors.confirmPassword}
              editable={!isSending}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
            />
          )}

          <Pressable
            onPress={handleSubmit}
            disabled={isSending}
            accessibilityRole="button"
            accessibilityState={{ disabled: isSending, busy: isSending }}
            style={({ pressed }) => [styles.submit, (pressed || isSending) && styles.pressed]}>
            {isSending && <ActivityIndicator color={colors.navy} />}
            <Text style={styles.submitText}>{getSubmitLabel(isSignup, isSending)}</Text>
          </Pressable>

          {message !== '' && (
            <Text style={styles.message} accessibilityLiveRegion="polite">
              {message}
            </Text>
          )}

          <Pressable
            onPress={() => router.dismissTo('/')}
            accessibilityRole="button"
            style={({ pressed }) => [styles.guest, pressed && styles.pressed]}>
            <Text style={styles.guestText}>Continue without an account</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function getSubmitLabel(isSignup: boolean, isSending: boolean) {
  if (isSending) return isSignup ? 'Creating account…' : 'Signing in…';
  return isSignup ? 'Create account' : 'Sign in';
}

type ModeButtonProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

function ModeButton({ label, selected, onPress }: ModeButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      style={[styles.mode, selected && styles.modeSelected]}>
      <Text style={[styles.modeText, selected && styles.modeTextSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.navy,
  },
  intro: {
    marginTop: 4,
    fontSize: 14,
    color: colors.muted,
  },
  modes: {
    flexDirection: 'row',
    marginVertical: 16,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.card,
  },
  mode: {
    flex: 1,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 9,
  },
  modeSelected: {
    backgroundColor: colors.navy,
  },
  modeText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.navy,
  },
  modeTextSelected: {
    color: '#FFFFFF',
  },
  submit: {
    marginTop: 4,
    minHeight: 50,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: colors.amber,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.navy,
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    textAlign: 'center',
    color: colors.text,
  },
  guest: {
    marginTop: 8,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guestText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.navy,
    textDecorationLine: 'underline',
  },
  pressed: {
    opacity: 0.7,
  },
});
