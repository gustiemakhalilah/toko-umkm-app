/**
 * Konfigurasi Playwright End-to-End (E2E) Testing untuk aplikasi TokoKita.
 * - Menggunakan TypeScript dan browser Chromium saja.
 * - Mengaktifkan trace, video untuk setiap pengujian, serta screenshot otomatis saat gagal.
 * - Menyimpan laporan HTML di docs/testing/playwright-report/.
 */

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: 1,
    timeout: 45_000,

    // Folder penyimpanan artefak mentah (terpisah dari HTML report agar tidak bentrok)
    outputDir: 'docs/testing/playwright-artifacts',

    // Laporan terminal + HTML disimpan ke docs/testing/playwright-report/
    reporter: [
        ['list'],
        ['html', { outputFolder: 'docs/testing/playwright-report', open: 'never' }],
    ],

    use: {
        baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:8000',
        locale: 'id-ID',
        timezoneId: 'Asia/Jakarta',

        // Aktifkan trace, screenshot saat gagal, dan video untuk setiap test
        trace: 'on',
        screenshot: 'only-on-failure',
        video: 'on',
    },

    // Hanya gunakan browser Chromium (tanpa Firefox dan WebKit/Safari)
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
            },
        },
    ],
});
