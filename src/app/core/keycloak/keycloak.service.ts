import keycloak from './keycloak.config';

export async function initializeKeycloak() {
  return keycloak.init({
    onLoad: 'login-required',
    checkLoginIframe: false,
  });
}

export function getUserProfile() {
  return {
    username: keycloak.tokenParsed?.['preferred_username'] ?? '',
    email: keycloak.tokenParsed?.['email'] ?? '',
    firstName: keycloak.tokenParsed?.['given_name'] ?? '',
    lastName: keycloak.tokenParsed?.['family_name'] ?? '',
  };
}

export function getUserRoles(): string[] {
  return keycloak.realmAccess?.roles ?? [];
}

export async function logout() {
  await keycloak.logout({
    redirectUri: window.location.origin,
  });
}

export { keycloak };
