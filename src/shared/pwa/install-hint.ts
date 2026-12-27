export type InAppAppName = 'LINE' | 'X' | 'Instagram' | 'TikTok' | 'Facebook' | null;

export type InstallHintState =
  | { readonly mode: 'standalone' }
  | { readonly mode: 'in_app'; readonly appName: InAppAppName }
  | { readonly mode: 'android_prompt' }
  | { readonly mode: 'ios' }
  | { readonly mode: 'other' };

export function detectInAppBrowser(userAgent: string): InAppAppName {
  if (/Line\//i.test(userAgent)) return 'LINE';
  if (/Twitter/i.test(userAgent)) return 'X';
  if (/Instagram/i.test(userAgent)) return 'Instagram';
  if (/BytedanceWebview|musical_ly|TikTok/i.test(userAgent)) return 'TikTok';
  if (/FBAN|FBAV/i.test(userAgent)) return 'Facebook';
  return null;
}

export function detectInstallHintState(params: {
  readonly userAgent: string;
  readonly isStandalone: boolean;
  readonly hasInstallPrompt: boolean;
}): InstallHintState {
  if (params.isStandalone) {
    return { mode: 'standalone' };
  }
  const inAppName = detectInAppBrowser(params.userAgent);
  if (inAppName) {
    return { mode: 'in_app', appName: inAppName };
  }
  if (params.hasInstallPrompt) {
    return { mode: 'android_prompt' };
  }
  if (/iPhone|iPad|iPod/i.test(params.userAgent)) {
    return { mode: 'ios' };
  }
  return { mode: 'other' };
}
