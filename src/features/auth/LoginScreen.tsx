import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormData } from './authValidation';
import { useLoginMutation } from '../../api/authApi';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setCredentials } from './authSlice';
import { selectThemeColors } from '../theme/themeSlice';
import { typography, spacing, layout } from '../theme/theme';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Icon from '../../components/common/Icon';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const colors = useAppSelector(selectThemeColors);
  const [login, { isLoading }] = useLoginMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    try {
      const response = await login({
        username: data.username.trim(),
        password: data.password,
      }).unwrap();

      // Dispatch credentials: saves token to secure keychain & user to Redux
      dispatch(
        setCredentials({
          user: {
            id: response.id,
            username: response.username,
            email: response.email,
            firstName: response.firstName,
            lastName: response.lastName,
            image: response.image,
          },
          token: response.accessToken,
        })
      );
    } catch (err: any) {
      const msg =
        err?.data?.message ||
        err?.error ||
        'Invalid username or password. Please try again.';
      setServerError(msg);
      Alert.alert('Login Failed', msg);
    }
  };

  // Quick fill helper for lecturers and evaluators
  const handleFillDemoCredentials = () => {
    setValue('username', 'emilys');
    setValue('password', 'emilyspass');
    setServerError(null);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandHeader}>
          <View style={[styles.logoIconCircle, { backgroundColor: colors.surfaceSubtle }]}>
            <Icon name="compass" size={44} color={colors.primary} />
          </View>
          <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>ORBIT</Text>
          <Text style={[styles.brandSubtitle, { color: colors.textSecondary }]}>
            Explore universe discoveries & space missions
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleFillDemoCredentials}
          style={[styles.demoPill, { backgroundColor: colors.badgeBackground, borderColor: colors.primary }]}
        >
          <Icon name="zap" size={16} color={colors.primary} />
          <Text style={[styles.demoPillText, { color: colors.primary }]}>
            Demo user: <Text style={{ fontWeight: '700' }}>emilys / emilyspass</Text> (tap to fill)
          </Text>
        </TouchableOpacity>

        {serverError && (
          <View style={[styles.errorBox, { backgroundColor: 'rgba(239, 68, 68, 0.12)' }]}>
            <Icon name="alert-circle" size={16} color={colors.danger} />
            <Text style={[styles.serverErrorText, { color: colors.danger }]}>
              {serverError}
            </Text>
          </View>
        )}

        <View style={styles.formCard}>
          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Username"
                placeholder="e.g. emilys"
                leftIcon="user"
                autoCapitalize="none"
                autoCorrect={false}
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.username?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Password"
                placeholder="Enter password"
                leftIcon="lock"
                isPassword
                autoCapitalize="none"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.password?.message}
              />
            )}
          />

          <Button
            title="Sign In"
            iconName="log-in"
            loading={isLoading}
            onPress={() => handleSubmit(onSubmit)()}
            fullWidth
            style={styles.submitBtn}
          />

          <View style={styles.switchAuthRow}>
            <Text style={[styles.switchAuthText, { color: colors.textSecondary }]}>
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Register')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={[styles.switchAuthLink, { color: colors.primary }]}>
                Register here
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    padding: spacing.xl,
    justifyContent: 'center',
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logoIconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  brandTitle: {
    fontSize: typography.hero,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: spacing.xs,
  },
  brandSubtitle: {
    fontSize: typography.sm,
    textAlign: 'center',
  },
  demoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: layout.borderRadius.full,
    borderWidth: 1,
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  demoPillText: {
    fontSize: typography.xs,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: layout.borderRadius.md,
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  serverErrorText: {
    fontSize: typography.sm,
    flex: 1,
  },
  formCard: {
    marginTop: spacing.xs,
  },
  submitBtn: {
    marginTop: spacing.sm,
  },
  switchAuthRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
    minHeight: layout.minTouchTarget,
  },
  switchAuthText: {
    fontSize: typography.sm,
  },
  switchAuthLink: {
    fontSize: typography.sm,
    fontWeight: '700',
  },
});

export default LoginScreen;
