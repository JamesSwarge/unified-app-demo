export type PlatformEventType =
    | 'logout'
    | 'theme-change'
    | 'notification'
    | 'permission-updated'
    | 'route-change'
    | 'user-session-refresh'
    | 'app-loaded'
    | 'app-error';

export interface PlatformEvent<T = unknown> {
    type: PlatformEventType;
    payload: T;
    source: string;
    timestamp: number;
}

export interface ThemeChangePayload {
    theme: 'light' | 'dark';
}

export interface NotificationPayload {
    title: string;
    message: string;
    severity: 'info' | 'warning' | 'error' | 'success';
}

export interface PermissionUpdatedPayload {
    userId: string;
    permissions: string[];
}

export interface RouteChangePayload {
    path: string;
    app: string;
}

type EventHandler<T = unknown> = (event: PlatformEvent<T>) => void;

class EventBus {
    private handlers: Map<PlatformEventType, Set<EventHandler>> = new Map();
    private static instance: EventBus | null = null;

    static getInstance(): EventBus {
        if (!EventBus.instance) {
            EventBus.instance = new EventBus();
        }
        return EventBus.instance;
    }

    on<T = unknown>(type: PlatformEventType, handler: EventHandler<T>): () => void {
        if (!this.handlers.has(type)) {
            this.handlers.set(type, new Set());
        }
        const typedHandler = handler as EventHandler;
        this.handlers.get(type)!.add(typedHandler);

        // Return unsubscribe function
        return () => {
            this.handlers.get(type)?.delete(typedHandler);
        };
    }

    emit<T = unknown>(type: PlatformEventType, payload: T, source: string): void {
        const event: PlatformEvent<T> = {
            type,
            payload,
            source,
            timestamp: Date.now(),
        };

        console.log(`[EventBus] ${type} from ${source}`, payload);

        const handlers = this.handlers.get(type);
        if (handlers) {
            handlers.forEach((handler) => {
                try {
                    handler(event as PlatformEvent);
                } catch (error) {
                    console.error(`[EventBus] Error in handler for ${type}:`, error);
                }
            });
        }

        // Also dispatch as a CustomEvent on window for cross-iframe communication
        if (typeof window !== 'undefined') {
            window.dispatchEvent(
                new CustomEvent('helo-platform-event', { detail: event })
            );
        }
    }

    off(type: PlatformEventType, handler: EventHandler): void {
        this.handlers.get(type)?.delete(handler);
    }

    removeAll(type?: PlatformEventType): void {
        if (type) {
            this.handlers.delete(type);
        } else {
            this.handlers.clear();
        }
    }
}

export const eventBus = EventBus.getInstance();
export { EventBus };
