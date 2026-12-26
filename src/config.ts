/**
 * Settings for the test phase. Change these here, not in the screens.
 */
export const APP_VERSION = '0.28.2';

/** Show "Klopt deze stap niet met uw scherm?" under every step. Turn off after the pilot. */
export const SHOW_FEEDBACK = true;

/**
 * Reports are sent through FormSubmit (formsubmit.co), a free form-to-email relay: one tap, no mail app needed.
 * This is FormSubmit's random string for the maker's inbox, so the email address itself is not in the code.
 * New inbox? Put the address here, send one report, click "Activate Form" in FormSubmit's email,
 * then replace the address with the new random string FormSubmit sends.
 */
export const FEEDBACK_FORMSUBMIT_ID = 'a14af7252bf3bcb4e6822f11731a8e7c';
export const FEEDBACK_ENDPOINT = `https://formsubmit.co/ajax/${FEEDBACK_FORMSUBMIT_ID}`;
