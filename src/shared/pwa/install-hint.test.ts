import { describe, expect, it } from 'vitest';
import { detectInstallHintState } from './install-hint';

describe('install-hint detection', () => {
  it('hides hints when already running standalone', () => {
    expect(
      detectInstallHintState({
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
        isStandalone: true,
        hasInstallPrompt: false,
      }),
    ).toEqual({ mode: 'standalone' });
  });

  it('detects LINE / X / Instagram / TikTok in-app browsers before OS checks', () => {
    expect(
      detectInstallHintState({
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Line/14.0',
        isStandalone: false,
        hasInstallPrompt: false,
      }),
    ).toEqual({ mode: 'in_app', appName: 'LINE' });
    expect(
      detectInstallHintState({
        userAgent: 'Mozilla/5.0 (Linux; Android 14) Twitter for Android',
        isStandalone: false,
        hasInstallPrompt: true,
      }),
    ).toEqual({ mode: 'in_app', appName: 'X' });
    expect(
      detectInstallHintState({
        userAgent: 'Mozilla/5.0 (iPhone) Instagram 310.0',
        isStandalone: false,
        hasInstallPrompt: false,
      }),
    ).toEqual({ mode: 'in_app', appName: 'Instagram' });
    expect(
      detectInstallHintState({
        userAgent: 'Mozilla/5.0 (iPhone) BytedanceWebview',
        isStandalone: false,
        hasInstallPrompt: false,
      }),
    ).toEqual({ mode: 'in_app', appName: 'TikTok' });
  });

  it('returns android_prompt, ios, or other appropriately', () => {
    expect(
      detectInstallHintState({
        userAgent: 'Mozilla/5.0 (Linux; Android 14) Chrome/128.0',
        isStandalone: false,
        hasInstallPrompt: true,
      }),
    ).toEqual({ mode: 'android_prompt' });
    expect(
      detectInstallHintState({
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Safari/604.1',
        isStandalone: false,
        hasInstallPrompt: false,
      }),
    ).toEqual({ mode: 'ios' });
    expect(
      detectInstallHintState({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) Safari/605.1',
        isStandalone: false,
        hasInstallPrompt: false,
      }),
    ).toEqual({ mode: 'other' });
  });
});
