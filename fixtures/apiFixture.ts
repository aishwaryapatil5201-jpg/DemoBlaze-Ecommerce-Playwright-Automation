
import { test as base, expect } from '@playwright/test';

type ApiFixtures = {
    apiBaseURL: string;
};

export const test = base.extend<ApiFixtures>({
    apiBaseURL: async ({}, use) => {
        await use('https://dummyjson.com');
    }
});

export { expect };
