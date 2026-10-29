import type { AnalyticsEventName, AnalyticsEventParams } from './events';

// Firebase Analytics needs native modules, which are missing in Expo Go and on web.
// Load it lazily so the app still runs there; events are logged to the console instead.
type FirebaseAnalyticsModule = typeof import('@react-native-firebase/analytics');

let firebase: { mod: FirebaseAnalyticsModule; instance: any } | null | undefined;

const getFirebase = () => {
    if (firebase !== undefined) return firebase;
    try {
        const mod: FirebaseAnalyticsModule = require('@react-native-firebase/analytics');
        firebase = { mod, instance: mod.getAnalytics() };
    } catch (e) {
        if (__DEV__) console.log('[analytics] Firebase unavailable, logging to console only');
        firebase = null;
    }
    return firebase;
};

// GA4 rejects parameter values that are not string / number, so flatten anything else.
const sanitize = (params?: Record<string, unknown>) => {
    if (!params) return undefined;
    const clean: Record<string, string | number> = {};
    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null) return;
        if (typeof value === 'number') clean[key] = value;
        else if (typeof value === 'boolean') clean[key] = value ? 1 : 0;
        else clean[key] = String(value).slice(0, 100);
    });
    return clean;
};

export function trackEvent<E extends AnalyticsEventName>(name: E, params?: AnalyticsEventParams[E]) {
    const clean = sanitize(params as Record<string, unknown> | undefined);
    if (__DEV__) console.log('[analytics]', name, clean ?? '');

    const fb = getFirebase();
    if (!fb) return;
    try {
        fb.mod.logEvent(fb.instance, name as string, clean);
    } catch (e) {
        if (__DEV__) console.warn('[analytics] logEvent failed', name, e);
    }
}

export function trackScreen(screenName: string, previousScreen?: string) {
    if (__DEV__) console.log('[analytics] screen_view', screenName);

    const fb = getFirebase();
    if (!fb) return;
    fb.mod
        .logScreenView(fb.instance, { screen_name: screenName, screen_class: screenName, previous_screen: previousScreen } as any)
        .catch(() => { });
}

// Log unhandled JS errors as app_exception, then hand them to the default handler.
export function installErrorTracking(getScreenName: () => string | undefined) {
    const errorUtils = (globalThis as any).ErrorUtils;
    if (!errorUtils?.getGlobalHandler) return;
    const defaultHandler = errorUtils.getGlobalHandler();
    errorUtils.setGlobalHandler((error: Error, isFatal?: boolean) => {
        trackEvent('app_exception', { error_message: error?.message ?? 'unknown', screen_name: getScreenName() });
        defaultHandler?.(error, isFatal);
    });
}

export function setAnalyticsUser(userId: string | null, properties?: { user_role?: 'central' | 'field' }) {
    const fb = getFirebase();
    if (!fb) return;
    fb.mod.setUserId(fb.instance, userId).catch(() => { });
    if (properties) fb.mod.setUserProperties(fb.instance, properties).catch(() => { });
}
