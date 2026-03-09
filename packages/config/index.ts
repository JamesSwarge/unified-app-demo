export const PLATFORM_NAME = 'Helo Platform';
export const PLATFORM_VERSION = '1.0.0';

export const PORTS = {
    HOST: 3000,
    CLARITY: 3001,
    BROADCAST: 3002,
    GATEWAY: 4000,
    KEYCLOAK: 8080,
} as const;

export const SUBDOMAINS = {
    local: {
        host: `http://host.localhost:${PORTS.HOST}`,
        clarity: `http://clarity.localhost:${PORTS.CLARITY}`,
        broadcast: `http://broadcast.localhost:${PORTS.BROADCAST}`,
        gateway: `http://gateway.localhost:${PORTS.GATEWAY}`,
        keycloak: `http://keycloak.localhost:${PORTS.KEYCLOAK}`,
    },
    production: {
        host: 'https://app.helo.com',
        clarity: 'https://clarity.helo.com',
        broadcast: 'https://broadcast.helo.com',
        gateway: 'https://api.helo.com',
        keycloak: 'https://auth.helo.com',
    },
} as const;

export const ROUTES = {
    HOME: '/',
    CLARITY: '/clarity',
    CLARITY_DASHBOARD: '/clarity/dashboard',
    CLARITY_REPORTS: '/clarity/reports',
    CLARITY_SETTINGS: '/clarity/settings',
    BROADCAST: '/broadcast',
    BROADCAST_DASHBOARD: '/broadcast/dashboard',
    BROADCAST_ARCHIVE: '/broadcast/archive',
    BROADCAST_CHANNELS: '/broadcast/channels',
    SETTINGS: '/settings',
} as const;
