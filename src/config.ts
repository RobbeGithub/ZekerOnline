/**
 * Settings for the test phase. Change these here, not in the screens.
 */
export const APP_VERSION = '0.7';

/** Show "Klopt deze stap niet met uw scherm?" under every step. Turn off after the pilot. */
export const SHOW_FEEDBACK = true;

/** Where testers can report a step on GitHub (issue form .github/ISSUE_TEMPLATE/uitleg-klopt-niet.yml). */
export const FEEDBACK_GITHUB = 'https://github.com/RobbeGithub/ZekerOnline/issues/new';

/** Optional email address for reports. Empty: the share menu lets the tester choose (WhatsApp, mail, sms). */
export const FEEDBACK_EMAIL = '';
