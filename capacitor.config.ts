import type { CapacitorConfig } from '@capacitor/cli'

// PulseWave runs as a BUNDLED native app by default: the built website (dist/) ships inside the app and loads from the device.
// No Safari and no Netlify redirect. A live website is only loaded when you opt in with BOTH PULSEWAVE_LIVE=1 and CAP_SERVER_URL=<https url>.
// scripts/verify-ios-mode.py fails the build if a live URL ends up in the package, so a stray repo variable cannot switch the mode.
const live = process.env.PULSEWAVE_LIVE === '1' ? process.env.CAP_SERVER_URL?.trim() : undefined

const config: CapacitorConfig = {
  appId: 'com.pulsewave.music',
  appName: 'PulseWave',
  webDir: 'dist',
  backgroundColor: '#07070d',
  server: {
    // Serve the bundled files from https://localhost instead of capacitor://localhost. YouTube's embedded player rejects
    // custom-scheme origins (error 153), and Google sign-in and crypto.subtle need a secure https origin.
    iosScheme: 'https',
    hostname: 'localhost',
    ...(live ? { url: live, cleartext: false } : {}),
  },
  ios: {
    // 'never' = web content runs edge-to-edge under the status bar / home indicator and the CSS env(safe-area-inset-*) values do the spacing
    // (index.html already has viewport-fit=cover). 'automatic' would let iOS inset the page itself and double up the padding.
    contentInset: 'never',
    backgroundColor: '#07070d',
    allowsLinkPreview: false,
    preferredContentMode: 'mobile',
  },
}
export default config
