/**
 * Gemeinsame peppigminze-Leiste (src/pm-kit.js, als klassisches Script vor main.js geladen):
 * Rück-Link zum Hub und das einheitliche Anleitungs-Fenster – im selben Look wie alle
 * Spiele und Apps auf peppigminze.com. Sitzt rechts in der Kopfzeile. PhishGuard hat keinen Ton.
 */
export function mountBar(container) {
  if (typeof window === 'undefined' || !window.PMKit || !container) return null;
  return window.PMKit.mount({
    id: 'phishguard',
    name: 'PhishGuard',
    container,
    plain: true,
    compact: '(max-width: 760px)', // auf dem Handy nur das Blatt, damit die Kopfzeile nicht überläuft
    theme: {
      bg: '#0F1B2D',
      surface: '#16253B',
      text: '#E6EDF7',
      muted: '#9AABC5',
      accent: '#F5B83D',
      onAccent: '#2A1D00',
      line: '#24395A',
      lineStrong: 'rgba(245, 184, 61, 0.5)',
      font: '"Bahnschrift", "DIN Alternate", "DIN 2014", "Barlow", "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif',
      mono: '"Cascadia Mono", "SF Mono", Consolas, "Liberation Mono", monospace',
      radius: 10,
    },
    mode: 'home', // App ohne laufende Runde: Der Link darf immer sichtbar sein, gespeichert wird laufend
    info: {
      title: 'So funktioniert PhishGuard',
      intro: 'Ein Phishing-Trainer als reine Simulation: Du bekommst realistische Mails, SMS und Anrufe und entscheidest, wie du reagierst. Es wird nichts versendet.',
      sections: [
        {
          h: 'Ablauf',
          list: [
            'Im Training gehst du eine Nachricht nach der anderen durch.',
            'Entscheide jedes Mal: als sicher einstufen, Phishing melden oder Link/Anhang öffnen.',
            'Danach siehst du genau, woran man den Betrug erkennt – und sammelst XP, Level und Abzeichen.',
          ],
        },
        {
          h: 'Bereiche',
          keys: [
            ['Cockpit', 'Überblick, Fortschritt und Start ins Training'],
            ['Training', 'Szenarien durchspielen'],
            ['Lexikon', 'Merkmale und Begriffe nachschlagen'],
            ['Fortschritt', 'Statistik, Verlauf und Export'],
            ['Trainer', 'Simulierte Kampagnen für Teams planen'],
          ],
        },
        {
          h: 'Tipp',
          p: 'Fahre mit der Maus über Links (oder fokussiere sie mit Tab), um das echte Ziel zu sehen.',
        },
        {
          h: 'Datenschutz',
          p: 'Alles passiert nur in diesem Browser. Dein Fortschritt bleibt lokal und lässt sich als Datei sichern.',
        },
      ],
    },
  });
}
