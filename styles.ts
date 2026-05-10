import { StyleSheet, Platform, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const GREEN = '#46C75C';
export const BG = '#F5F5F5';
export const WHITE = '#FFFFFF';
export const DARK = '#1A1A1A';
export const GRAY = '#888888';
export const BORDER = '#E0E0E0';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
    paddingTop: Platform.OS === 'android' ? 32 : 0,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Math.min(28, width * 0.07),
    paddingTop: Platform.OS === 'ios' ? 64 : 48,
    paddingBottom: 56,
    alignItems: 'center',
  },

  logoCard: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  heading: {
    fontSize: 34,
    fontWeight: '700',
    color: DARK,
    letterSpacing: 0.2,
    marginBottom: 8,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 14,
    color: GRAY,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 40,
  },

  label: {
    alignSelf: 'flex-start',
    fontSize: 13,
    fontWeight: '600',
    color: DARK,
    marginBottom: 8,
  },
  labelTop: {
    marginTop: 20,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WHITE,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BORDER,
    paddingHorizontal: 14,
    height: 54,
    width: '100%',
  },
  inputRowFocused: {
    borderColor: GREEN,
  },
  iconLeft: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: DARK,
    paddingVertical: 0,
  },
  eyeBtn: {
    paddingLeft: 8,
  },

  signInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GREEN,
    borderRadius: 16,
    height: 56,
    width: '100%',
    marginTop: 32,
    shadowColor: GREEN,
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  signInBtnText: {
    color: WHITE,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  arrowIcon: {
    marginLeft: 10,
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 36,
  },
  socialBtn: {
    width: 58,
    height: 58,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: BORDER,
    backgroundColor: WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },

  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 36,
  },
  footerText: {
    fontSize: 14,
    color: '#555555',
  },
  linkText: {
    fontSize: 14,
    color: GREEN,
    fontWeight: '600',
  },
  forgotBtn: {
    marginTop: 10,
    marginBottom: 8,
  },
});
