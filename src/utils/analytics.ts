type AnalyticsWindow = Window & {
    goatcounter?: {
        count?: (options: { path: string; title: string; event: boolean }) => void;
    };
};

export function trackEvent(name: string) {
    (window as AnalyticsWindow).goatcounter?.count?.({
        path: name,
        title: name,
        event: true
    });
}
