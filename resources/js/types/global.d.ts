import type { PageProps as InertiaPageProps } from '@inertiajs/core';
import type { AxiosStatic } from 'axios';

type LaravelRoute = {
    current: (name?: string) => boolean;
};

declare global {
    type User = {
        id: number;
        name: string;
        email: string;
        email_verified_at?: string | null;
    };

    type PageProps<T extends Record<string, unknown> = Record<string, unknown>> =
        T &
            InertiaPageProps & {
                auth: {
                    user: User;
                };
            };

    function route(): LaravelRoute;
    function route(
        name: string,
        params?: unknown,
        absolute?: boolean,
        config?: unknown,
    ): string;

    interface Window {
        axios: AxiosStatic;
    }
}

export {};
