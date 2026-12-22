/**
 * Settings for the test phase. Change these here, not in the screens.
 */
export const APP_VERSION = '0.7';

/** Show "Klopt deze stap niet met uw scherm?" under every step. Turn off after the pilot. */
export const SHOW_FEEDBACK = true;

/** Reports are emailed here. */
export const FEEDBACK_EMAIL = 'Mordka.strong@hotmail.com';

/**
 * Reports are sent through FormSubmit (formsubmit.co), a free form-to-email relay: one tap, no mail app needed.
 * The first report triggers a confirmation email to FEEDBACK_EMAIL; click "Activate Form" once.
 * FormSubmit then also sends a random string: put it here instead of the address, so the address is no
 * longer visible in the app's code.
 */
export const FEEDBACK_FORMSUBMIT_ID = FEEDBACK_EMAIL;
export const FEEDBACK_ENDPOINT = `https://formsubmit.co/ajax/${FEEDBACK_FORMSUBMIT_ID}`;
