import { useEffect, useState } from 'react';
import './App.css';

const BASE_QUESTIONS = [
    { q: "Welches WLAN-Band eignet sich besser für dicke Betonwände?", answers: ["5 GHz", "2,4 GHz", "6 GHz", "60 GHz"], correct: 1 },
    { q: "Welche Frequenz nutzt ein Bluetooth-Kopfhörer?", answers: ["433 MHz", "868 MHz", "2,4 GHz", "5 GHz"], correct: 2 },
    { q: "Welche Frequenz verwendet eine Mikrowelle?", answers: ["433 MHz", "868 MHz", "1,8 GHz", "2,45 GHz"], correct: 3 },
    // --- Full question list continued ---
    { q: "Welche Wellenlänge ist länger?", answers: ["2,4 GHz", "5 GHz", "Beide gleich", "Keine von beiden"], correct: 0 },
    { q: "Welche Geräte können 2,4 GHz oder 868 MHz nutzen?", answers: ["TV-Fernbedienung", "Intelligente Steckdosen", "PlayStation Controller", "Satellitenfernsehen"], correct: 1 },
    { q: "Welche Frequenzen nutzt WLAN üblicherweise?", answers: ["1 & 3 GHz", "2,4 & 5 GHz", "10 & 20 GHz", "100 & 300 MHz"], correct: 1 },
    { q: "Welche Störung tritt bei 2,4 GHz auf, wenn die Mikrowelle läuft?", answers: ["Keine", "Verstärkung", "Interferenzen", "Farbverluste"], correct: 2 },
    { q: "Warum hat 5 GHz eine geringere Reichweite?", answers: ["Größere Wellen", "Stärkere Absorption", "Geringere Bandbreite", "Mehr Störungen"], correct: 1 },
    { q: "Was ermöglicht MIMO?", answers: ["Mehr parallele Datenströme", "Stromsparen", "Kleiner Router", "Bluetooth-Optimierung"], correct: 0 },
    { q: "Was bedeutet Beamforming?", answers: ["gleichmäßige Verteilung", "Signal zum Gerät richten", "Signal dämpfen", "Routerleistung erhöhen"], correct: 1 },
    { q: "Warum ist Wi-Fi 6E zukunftsweisend?", answers: ["Niedrige Frequenzen", "Mehr freie Kanäle", "Nur mit DSL", "Nur Smartphones"], correct: 1 },
    { q: "Wie berechnet man die Wellenlänge?", answers: ["λ=c/f", "λ=f/c", "λ=f²/c", "λ=c×f"], correct: 0 },
    { q: "Was ist Freiraumdämpfung?", answers: ["Verstärkung", "Dämpfung über Entfernung", "Störungen", "Frequenzverdopplung"], correct: 1 },
    // --- More questions continue ---
    { q: "Welches Material blockiert WLAN-Signale stark?", answers: ["Holz", "Kunststoff", "Glas", "Beton"], correct: 3 },
    { q: "Was passiert bei Kanalgleichheit?", answers: ["Geschwindigkeit steigt", "Interferenzen", "Nichts", "Router schaltet ab"], correct: 1 },
    { q: "Was verbessert Reichweite?", answers: ["Bodenposition", "zentral & hoch", "Schrank", "hinter TV"], correct: 1 },
    { q: "Was bedeutet dBi?", answers: ["Bitrate", "Antennengewinn", "Stromverbrauch", "Frequenzbreite"], correct: 1 },
    { q: "Warum ist ein Repeater langsam?", answers: ["illegal", "sendet & empfängt abwechselnd", "falsche Verschlüsselung", "inkompatibel"], correct: 1 },
    { q: "Was ist Mesh-WLAN?", answers: ["Kabel", "intelligente Verteilung", "LTE", "nur 2,4 GHz"], correct: 1 },
    { q: "Welche 2,4 GHz-Kanäle überlappen nicht?", answers: ["3/6/9/12", "1/4/7/11", "2/6/10/14", "1/5/9/13"], correct: 3 },
    { q: "Wie viele Kanäle hat 2,4 GHz in EU?", answers: ["9", "11", "13", "15"], correct: 2 },
    { q: "Wer nutzt 5 GHz?", answers: ["Bluetooth", "Militär/Radar", "Kopfhörer", "Smartwatch"], correct: 1 },
    { q: "Wofür steht DFS?", answers: ["Digital Freq System", "Dynamic Frequency Selection", "Data Sharing", "Dual Spectrum"], correct: 1 },
    { q: "Warum DFS?", answers: ["Radar schützen", "Bandbreite erhöhen", "Strom sparen", "Passwörter prüfen"], correct: 0 },
    { q: "Welche 5 GHz Kanäle frei?", answers: ["100-140", "36-48", "1-11", "180-200"], correct: 1 },
    { q: "Reichweite 5 GHz?", answers: ["100 m", "50 m", "30 m", "10 m"], correct: 2 },
    { q: "Geschwindigkeit 5 GHz?", answers: ["1,3 Gbit/s", "0,45 Gbit/s", "9,6 Gbit/s", "100 Mbit/s"], correct: 0 },
    { q: "Besonderheit 6 GHz?", answers: ["niedrig", "schnell & viele Kanäle", "Militär", "Bluetooth"], correct: 1 },
    { q: "Für welche Version 6 GHz?", answers: ["Wi-Fi 4", "Wi-Fi 5", "Wi-Fi 6E", "Wi-Fi 3"], correct: 2 },
    { q: "Welches Band überholt?", answers: ["5 GHz", "6 GHz", "2,4 GHz", "10 GHz"], correct: 2 },
    { q: "Welche Generation in Entwicklung?", answers: ["Wi-Fi 5", "Wi-Fi 6E", "Wi-Fi 7", "Wi-Fi 4"], correct: 2 },
    { q: "Was ist ein WLAN-Kanal?", answers: ["Geschwindigkeit", "Frequenzbereich", "Verschlüsselung", "Antenne"], correct: 1 },
    // --- Next block continues ---
    { q: "Welches Band wird stärker gedämpft?", answers: ["2,4 GHz", "5 GHz", "100 MHz", "868 MHz"], correct: 1 },
    { q: "Was beschreibt Ausbreitung?", answers: ["Bewegung elektromagnetischer Wellen", "CPU-Geschwindigkeit", "Datenkompression", "Lichtbrechung"], correct: 0 },
    { q: "50 mW entsprechen wie viel dBm?", answers: ["0", "10", "17", "50"], correct: 2 },
    { q: "Dämpfung bei Ue=5V, Ua=3V?", answers: ["1 dB", "2 dB", "3 dB", "ca. 4,4 dB"], correct: 3 },
    { q: "Was reduziert WLAN-Signal NICHT?", answers: ["Richtantenne", "Mesh", "gute Positionierung", "Metall-Schrank"], correct: 3 },
    { q: "Entfernung verdoppelt: Änderung?", answers: ["+6 dB", "-6 dB", "keine", "+20 dB"], correct: 1 },
    { q: "Welche Einheit misst Leistung?", answers: ["dBi", "dBm", "GHz", "Volt"], correct: 1 },
    { q: "Was reduziert Dämpfung?", answers: ["mehr Wände", "Router hinter TV", "freie Sichtlinie", "Router im Schrank"], correct: 2 },
    { q: "Warum WPA eingeführt?", answers: ["WEP unsicher", "WLAN billig", "Router groß", "Reichweite gering"], correct: 0 },
    { q: "Welche Verschlüsselung nutzt WPA2?", answers: ["TKIP", "AES", "RC4", "DES"], correct: 1 },
    { q: "WPA3 nutzt…", answers: ["offenes WLAN", "SAE", "RC4", "AES deaktiviert"], correct: 1 },
    { q: "Ziel WPA?", answers: ["WEP ersetzen", "Reichweite erhöhen", "DSL ersetzen", "Ping verbessern"], correct: 0 },
    { q: "PSK steht für…", answers: ["Pair Shared Key", "Pre Shared Key", "Post Secure Key", "Password System Key"], correct: 1 },
    { q: "Enterprise-Mode nutzt…", answers: ["gemeinsames Passwort", "QR-Code", "RADIUS", "Bluetooth"], correct: 2 },
    { q: "WPA3 kombiniert…", answers: ["RC4", "TKIP", "AES + SAE", "DES + MIC"], correct: 2 },
    { q: "Offline Passworttest heißt…", answers: ["Chop-Chop", "Offline Wörterbuchangriff", "KRACK", "Flooding"], correct: 1 },
    { q: "Perfect Forward Secrecy bedeutet…", answers: ["alte Sitzungen bleiben sicher", "Passwort bleibt geheim", "Router schneller", "Kanalwechsel"], correct: 0 },
    { q: "KRACK nutzte…", answers: ["Nonce-Reset", "Antenne kaputt", "Routing-Fehler", "CPU-Überlastung"], correct: 0 },
    { q: "Was schützt vor Manipulation?", answers: ["TKIP", "MIC", "SSID", "MAC Filter"], correct: 1 },
    { q: "Zukunft der Sicherheit?", answers: ["WPA4 morgen", "KI-basierte Erkennung", "nur Kabel", "biometrisch Pflicht"], correct: 1 },
    // --- Next block continues ---
    { q: "Was ist eine isotrope Antenne?", answers: ["sehr stark", "strahlt in alle Richtungen", "Parabol", "Smartphone-Antenne"], correct: 1 },
    { q: "Kleiner Öffnungswinkel bedeutet…", answers: ["weniger Gewinn", "gleich", "mehr Gewinn", "kein Empfang"], correct: 2 },
    { q: "Ursache hoher Richtwirkung?", answers: ["große effiziente Antenne", "kleine Antenne", "Rundstrahlung", "kaputte Kabel"], correct: 0 },
    { q: "Richtwirkung D bei U=7V/m und U0=10V/m", answers: ["0,3", "0,5", "0,7", "1,0"], correct: 2 },
    { q: "Antennengewinn G bei D=0,7, η=0,8", answers: ["0,1", "0,56", "1,4", "7,0"], correct: 1 },
    { q: "Welche ist Richtantenne?", answers: ["Dipol", "Parabol", "Stab", "Kugel"], correct: 1 },
    { q: "Was bedeutet Antennengewinn?", answers: ["Passwort", "Fokussierung", "Gerätezahl", "Akkulaufzeit"], correct: 1 },
    { q: "Welche Antenne sendet rundum?", answers: ["Parabol", "Yagi", "Dipol", "Panel"], correct: 2 },
    { q: "Grundlage WLAN-Kommunikation?", answers: ["GSM", "IEEE 802.11", "5G", "UMTS"], correct: 1 },
    { q: "Was ist Ad-Hoc?", answers: ["direkt Gerät↔Gerät", "mit Router", "Glasfaser", "nur Unternehmen"], correct: 0 },
    { q: "Ad-Hoc heißt auch…", answers: ["Cloud", "Peer-to-Peer", "Tunnel", "Proxy"], correct: 1 },
    { q: "Infrastruktur-WLAN bedeutet…", answers: ["ohne Hardware", "direkt Gerät→Gerät", "mit Access Point", "offline"], correct: 2 },
    { q: "Beispiel Ad-Hoc?", answers: ["Schul-WLAN", "Heimrouter", "AirDrop", "NAS"], correct: 2 },
    { q: "Wo nutzt man Infrastruktur?", answers: ["Notfall", "Parkbank", "Zuhause/Büro", "nur Smartphone"], correct: 2 },
    { q: "Vorteil Mesh?", answers: ["2 Geräte", "schlecht", "nahtlose Abdeckung", "nur 2,4 GHz"], correct: 2 },
    { q: "Zukunftstechnologien?", answers: ["2G", "5G & Wi-Fi 7", "3G", "Kabel"], correct: 1 },
    { q: "Hybrid-Netz ist…", answers: ["drahtlos", "Mischung", "nur Kabel", "Satellit"], correct: 1 },
    { q: "Fazit Ad-Hoc/Infrastruktur?", answers: ["Infra besser", "Ad-Hoc nutzlos", "beide sinnvoll", "nur Mesh"], correct: 2 },
    { q: "Was ist SSID?", answers: ["Passwort", "Netzwerkname", "MAC", "Kanal"], correct: 1 },
    { q: "Gerät weit weg bei 2,4 GHz?", answers: ["Rate sinkt", "Rate steigt", "Frequenz erhöht", "Band verdoppelt"], correct: 0 },
    // --- Next block continues ---
    { q: "Was ist MAC-Filter?", answers: ["Gerätesperre", "Passwortgenerator", "Kanaloptimierer", "Verschlüsselung"], correct: 0 },
    { q: "Was macht ein Repeater?", answers: ["HDMI", "Repeaten", "Bluetooth", "Glasfaser verstärken"], correct: 1 },
    { q: "Wozu dient ein Access Point?", answers: ["Internet filtern", "WLAN bereitstellen", "DNS ersetzen", "Telefonie"], correct: 1 },
    { q: "Was ist Hidden SSID?", answers: ["unsichtbares WLAN", "Passwort verschlüsselt", "Router aus", "Kanal versteckt"], correct: 0 },
    { q: "Wechsel zwischen APs heißt…", answers: ["Hopping", "Roaming", "Shadowing", "Transcoding"], correct: 1 },
    { q: "Was bewirkt Kanalüberlappung?", answers: ["mehr Speed", "weniger Störungen", "schlechtere Verbindung", "stabilere Pakete"], correct: 2 },
    { q: "Welches Band hat beste Wanddurchdringung?", answers: ["6 GHz", "5 GHz", "2,4 GHz", "60 GHz"], correct: 2 },
    { q: "Welche Einheit misst Frequenz?", answers: ["Watt", "Hz", "Ohm", "Volt"], correct: 1 },
    { q: "Was ist Interferenz?", answers: ["Stromausfall", "Signalüberlagerung", "Passwortverlust", "Routerdefekt"], correct: 1 },
    { q: "Welcher Standard ist älter?", answers: ["Wi-Fi 6", "Wi-Fi 5", "Wi-Fi 6E", "Wi-Fi 7"], correct: 1 },
    { q: "Zu viele Geräte im WLAN?", answers: ["mehr Speed", "Überlastung", "bessere Reichweite", "Kanalabschaltung"], correct: 1 },
    { q: "Übliche Routerantenne?", answers: ["Dipol", "Yagi", "Panel", "Horn"], correct: 0 },
    { q: "6 GHz Vorteil?", answers: ["beste Reichweite", "viele freie Kanäle", "kaum nutzbar", "Kabelersatz"], correct: 1 },
    { q: "802.11ax ist…", answers: ["Wi-Fi 6", "Wi-Fi 4", "Wi-Fi 5", "Wi-Fi 7"], correct: 0 },
    { q: "WLAN-Modulation?", answers: ["AM", "FM", "OFDM", "PCM"], correct: 2 },
    { q: "Welche Welle nutzt WLAN?", answers: ["Schall", "Licht/EM", "Wasser", "Ultraschall"], correct: 1 },
    { q: "Routerfunktion?", answers: ["WLAN färben", "Routing ins Internet", "Handy laden", "TV reparieren"], correct: 1 },
    { q: "Was passiert beim 4-Way Handshake?", answers: ["Passwort öffentlich", "Schlüsselaustausch", "Router reboot", "Kanalwechsel"], correct: 1 },
    { q: "Was ist Band Steering?", answers: ["Bandwahl 2,4/5 GHz", "Passwort", "Kanal löschen", "LED-Steuerung"], correct: 0 },
    { q: "Welche Verschlüsselung unsicher?", answers: ["AES", "WPA2", "WEP", "WPA3"], correct: 2 },
    // --- Final block continues and completes all 120 questions ---
    { q: "Vorteil von Zertifikaten?", answers: ["leicht zu teilen", "sehr sicher", "kostenlos", "serverlos"], correct: 1 },
    { q: "Wie heißt Messung der Signalqualität?", answers: ["Roaming", "Monitoring", "Polling", "Hashing"], correct: 1 },
    { q: "Hidden-Node entsteht wenn…", answers: ["Geräte sehen sich nicht", "Router sendet stark", "Kanal verschlüsselt", "Router offline"], correct: 0 },
    { q: "Was ist Airtime?", answers: ["Sendezeit", "Router-Reboot", "Uploadrate", "Scanzeit"], correct: 0 },
    { q: "Was erhöht Airtime-Verbrauch?", answers: ["alte Geräte", "neue Geräte", "kein Client", "Router aus"], correct: 0 },
    { q: "Vorteil 5 GHz?", answers: ["hohe Geschwindigkeit", "beste Reichweite", "wenige Kanäle", "viele Störer"], correct: 0 },
    { q: "Welche Generation nutzt OFDMA?", answers: ["Wi-Fi 4", "Wi-Fi 6", "Wi-Fi 3", "Wi-Fi 1"], correct: 1 },
    { q: "Was ist MU-MIMO?", answers: ["Multi User MIMO", "Multi Unit Modem", "Ultra Mesh", "Modem MIMO"], correct: 0 },
    { q: "Transmit Power Control ändert…", answers: ["MAC", "Sendeleistung", "WPA", "Frequenz"], correct: 1 },
    { q: "BSSID ist…", answers: ["Netzname", "AP MAC-Adresse", "Passwort", "Kanal"], correct: 1 },
    { q: "Wozu dient Ping?", answers: ["Verbindungstest", "Passworttest", "DNS löschen", "WLAN verschlüsseln"], correct: 0 },
    { q: "Welche Authentifizierung nutzt WPA3?", answers: ["SAE", "PSK", "WEP Key", "MAC Filter"], correct: 0 },
    { q: "802.1X nutzt…", answers: ["RADIUS", "Bluetooth", "USB", "GPS"], correct: 0 },
    { q: "Warum geringe Reichweite bei 6 GHz?", answers: ["lange Wellen", "hohe Absorption", "hohe Datenrate", "keine Kanäle"], correct: 1 },
    { q: "Vorteil OFDM?", answers: ["robust", "geringe Bandbreite", "nur Kabel", "nie WLAN"], correct: 0 },
    { q: "AP steht für…", answers: ["Average Power", "Access Point", "Admin Password", "Air Protocol"], correct: 1 },
    { q: "Kanalüberlastung erzeugt…", answers: ["mehr Durchsatz", "Paketverlust", "Ruhe", "Kanal verdoppelt"], correct: 1 },
    { q: "PHY-Schicht ist…", answers: ["physikalische Layer", "Router Reset", "Passwort Protokoll", "UI Menü"], correct: 0 },

    {
        q: "Welche WLAN-Generation führte erstmals OFDMA zur besseren Client-Verteilung ein?",
        answers: ["Wi-Fi 4", "Wi-Fi 5", "Wi-Fi 6", "Wi-Fi 7"],
        correct: 2
    },
    {
        q: "Was beschreibt den Begriff 'Roaming' im WLAN?",
        answers: ["Wechsel des Kanals", "Wechsel zwischen Access Points", "Neustart des Routers", "Erhöhung der Sendeleistung"],
        correct: 1
    },
    {
        q: "Welcher Kanal ist im 2,4-GHz-Band üblicherweise überlappungsfrei?",
        answers: ["Kanal 1", "Kanal 3", "Kanal 5", "Kanal 11"],
        correct: 3
    },
    {
        q: "Welche Aussage zu 6-GHz-WLAN ist korrekt?",
        answers: ["Beste Reichweite", "Kein DFS erforderlich", "Wird nur vom Militär genutzt", "Ist langsamer als 2,4 GHz"],
        correct: 1
    },
    {
        q: "Was beschreibt die 'Latenz' im WLAN?",
        answers: ["Maximale Datenrate", "Signalstärke in dBm", "Verzögerung von Datenpaketen", "Verschlüsselungsgrad"],
        correct: 2
    },
    {
        q: "Welche Technik verbessert die Reichweite eines WLANs am wenigsten?",
        answers: ["Repeater", "Mesh-System", "Richtantenne", "Router im Schrank platzieren"],
        correct: 3
    },
    {
        q: "Welche IEEE-Norm steht für WLAN?",
        answers: ["802.3", "802.11", "802.15", "802.5"],
        correct: 1
    },
    {
        q: "Was bedeutet Wi-Fi Protected Setup (WPS)?",
        answers: ["Schnellverbindung per Knopf", "Sicherheitsstandard wie WPA3", "Kanaloptimierung", "Firewall-Aktivierung"],
        correct: 0
    },
    {
        q: "Welche Verschlüsselung ist heute nicht mehr sicher?",
        answers: ["AES", "WEP", "WPA3-SAE", "WPA2-AES"],
        correct: 1
    },
    {
        q: "Was ist der Hauptzweck eines WLAN-Controllers?",
        answers: ["Grafikberechnung", "Zentrale Verwaltung vieler Access Points", "Erhöhung der Netzspannung", "Bluetooth-Steuerung"],
        correct: 1
    }
];

const QUESTIONS = BASE_QUESTIONS.map((q, idx) => ({ ...q, id: idx }));
const WRONG_KEY = 'wlan-quiz-wrong';

function shuffle(array) {
    const a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function loadStoredWrong() {
    try {
        const stored =
            localStorage.getItem(WRONG_KEY) ||
            sessionStorage.getItem(WRONG_KEY) ||
            '[]';
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function persistWrong(ids) {
    if (ids.length) {
        const payload = JSON.stringify(ids);
        localStorage.setItem(WRONG_KEY, payload);
        sessionStorage.setItem(WRONG_KEY, payload);
    } else {
        localStorage.removeItem(WRONG_KEY);
        sessionStorage.removeItem(WRONG_KEY);
    }
}

export default function App() {
    const [quiz, setQuiz] = useState([]);
    const [index, setIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [results, setResults] = useState([]);
    const [finished, setFinished] = useState(false);
    const [usingRecovery, setUsingRecovery] = useState(false);

    const current = quiz[index];
    const currentCorrectAnswer = current
        ? current.answers.find((a) => a.idx === current.correct)?.text
        : '';
    const isCurrentCorrect =
        showFeedback &&
        selected !== null &&
        current?.answers[selected]?.idx === current?.correct;

    const initializeQuiz = () => {
        const storedWrong = loadStoredWrong();
        const pool = storedWrong.length
            ? QUESTIONS.filter((q) => storedWrong.includes(q.id))
            : QUESTIONS;

        const prepared = shuffle(pool).map((q) => ({
            ...q,
            answers: shuffle(q.answers.map((a, i) => ({ text: a, idx: i }))),
        }));

        setUsingRecovery(storedWrong.length > 0);
        setQuiz(prepared);
        setIndex(0);
        setScore(0);
        setSelected(null);
        setShowFeedback(false);
        setResults([]);
        setFinished(false);
    };

    useEffect(() => {
        initializeQuiz();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (!quiz.length) return <div className="loading">Lade Fragen...</div>;

    const checkAnswer = () => {
        if (selected === null || !current || showFeedback) return;

        const isCorrect = current.answers[selected].idx === current.correct;

        setScore((prev) => prev + (isCorrect ? 1 : 0));
        setResults((prev) => [
            ...prev,
            {
                id: current.id,
                question: current.q,
                correct: isCorrect,
                correctAnswer: currentCorrectAnswer,
            },
        ]);
        setShowFeedback(true);
    };

    const goNext = () => {
        if (!showFeedback) return;

        const isLast = index + 1 >= quiz.length;
        if (isLast) {
            const wrongIds = results.filter((r) => !r.correct).map((r) => r.id);
            persistWrong(wrongIds);
            setFinished(true);
            setShowFeedback(false);
            return;
        }

        setIndex((prev) => prev + 1);
        setSelected(null);
        setShowFeedback(false);
    };

    const clearProgress = () => {
        persistWrong([]);
        initializeQuiz();
    };

    if (finished) {
        const wrong = results.filter((r) => !r.correct);
        const correctCount = results.length - wrong.length;

        return (
            <div className="app-shell">
                <div className="quiz-card">
                    <div className="pill">Auswertung</div>
                    <h1 className="title">Test abgeschlossen</h1>
                    <p className="score">
                        {score} / {quiz.length} Punkte
                    </p>
                    <p className="stat">
                        Richtig: {correctCount} · Falsch: {wrong.length}
                    </p>

                    {wrong.length === 0 ? (
                        <div className="banner success">
                            Glückwunsch! Es gibt keine offenen Fehler mehr. Fortschritt wurde
                            zurückgesetzt.
                        </div>
                    ) : (
                        <div className="banner info">
                            Beim nächsten Durchlauf bekommst du nur die {wrong.length}{' '}
                            falsch beantworteten Fragen.
                        </div>
                    )}

                    {wrong.length > 0 && (
                        <div className="wrong-list">
                            <h3>Falsche Antworten</h3>
                            <ul>
                                {wrong.map((item, i) => (
                                    <li key={i}>
                                        <span className="question-text">{item.question}</span>
                                        <span className="correct-hint">
                                            Richtige Antwort: {item.correctAnswer}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="actions">
                        <button className="primary" onClick={initializeQuiz}>
                            Neu starten
                        </button>
                        <button className="ghost" onClick={clearProgress}>
                            Fortschritt leeren
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const actionLabel = showFeedback
        ? index + 1 === quiz.length
            ? 'Ergebnis anzeigen'
            : 'Nächste Frage'
        : 'Antwort prüfen';

    const answerState = (answerIndex) => {
        if (!showFeedback) return selected === answerIndex ? 'selected' : '';
        const answer = current.answers[answerIndex];
        if (answer.idx === current.correct) return 'correct';
        if (selected === answerIndex) return 'wrong';
        return 'dimmed';
    };

    return (
        <div className="app-shell">
            <div className="quiz-card">
                <div className="pill">WLAN Quiz</div>
                <div className="header">
                    <h1>Frage {index + 1} von {quiz.length}</h1>
                    <span className="score-small">{score} Punkte</span>
                </div>

                {usingRecovery && (
                    <div className="banner subtle">
                        Wiederholung: es werden nur die zuletzt falsch beantworteten Fragen gestellt.
                    </div>
                )}

                <p className="question">{current.q}</p>

                <div className="answers">
                    {current.answers.map((a, i) => (
                        <button
                            key={i}
                            className={`answer-button ${answerState(i)}`}
                            onClick={() => !showFeedback && setSelected(i)}
                            disabled={showFeedback}
                        >
                            <span className="chip">{String.fromCharCode(65 + i)}</span>
                            {a.text}
                        </button>
                    ))}
                </div>

                {showFeedback && (
                    <div className={`feedback ${isCurrentCorrect ? 'good' : 'bad'}`}>
                        {isCurrentCorrect ? (
                            <>Richtig!</>
                        ) : (
                            <>Falsch. Richtige Antwort: {currentCorrectAnswer}</>
                        )}
                    </div>
                )}

                <div className="controls">
                    <button className="secondary" onClick={clearProgress}>
                        Fortschritt löschen
                    </button>
                    <button
                        className="primary"
                        onClick={showFeedback ? goNext : checkAnswer}
                        disabled={!showFeedback && selected === null}
                    >
                        {actionLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
