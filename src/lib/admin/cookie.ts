// The session cookie's name and path, in a file with nothing else in it, so
// that the proxy can share them with the session code.

export const SESSION_COOKIE = "kendsa_admin_session";
/** The cookie goes to the dashboard only, never to the public pages. */
export const SESSION_COOKIE_PATH = "/admin";
export const LOGIN_PATH = "/admin/login";
