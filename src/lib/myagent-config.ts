/**
 * Single boundary to the live Software Vala MyAgent backend.
 * Nothing here is mocked: until `LIVE_BACKEND_CONNECTED` is switched on, the site
 * shows sample data and sends people to MyAgent for sign-in, billing and downloads.
 */
export const MYAGENT_BASE_URL = "https://myagent.softwarevala.net";

export const LIVE_BACKEND_CONNECTED = false;

export const myAgentApi = {
  /** Hand-off for "Continue with Google" (sign-in is owned by MyAgent). */
  googleSignInUrl: `${MYAGENT_BASE_URL}/`,
  /** One-click MyAgent download / open link. */
  downloadUrl: `${MYAGENT_BASE_URL}/`,
  /** GET — territories available to the signed-in customer. */
  territories: `${MYAGENT_BASE_URL}/api/customer/territories`,
} as const;
