/**
 * MastoLand Web Portal Core Script
 * Logic for responsive navigation, theme toggle, accent color selector, scroll interactions,
 * and dynamic multi-language localization (ES, EN, DE, FR, JA, PT).
 */

// Force scroll to top on refresh (prevent browser scroll restoration early)
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

window.addEventListener('pageshow', () => {
    window.scrollTo(0, 0);
});

document.addEventListener('DOMContentLoaded', () => {
    window.scrollTo(0, 0);

    // DOM Elements
    const header = document.getElementById('main-header');
    const themeBtn = document.getElementById('theme-btn');
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const navigationMenu = document.getElementById('navigation-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const logoImage = document.getElementById('logo-image');
    
    // Language Dropdown Elements
    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    
    // Theme Switcher Logic
    const initTheme = () => {
        const savedTheme = localStorage.getItem('mastoland-theme');
        const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        
        if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            updateLogoForTheme('light');
        } else {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            updateLogoForTheme('dark');
        }
    };

    const updateLogoForTheme = (theme) => {
        if (!logoImage) return;
        if (theme === 'light') {
            logoImage.src = 'img/ic_launcher_light.png';
        } else {
            logoImage.src = 'img/ic_launcher_dark.png';
        }
    };

    themeBtn.addEventListener('click', () => {
        if (document.body.classList.contains('light-theme')) {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            localStorage.setItem('mastoland-theme', 'dark');
            updateLogoForTheme('dark');
        } else {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            localStorage.setItem('mastoland-theme', 'light');
            updateLogoForTheme('light');
        }
    });

    // Accent Colors Configuration
    const accentColors = {
        indigo: {
            primary: '#6364ff',
            secondary: '#a259ff',
            gradient: 'linear-gradient(135deg, #6364ff 0%, #a259ff 100%)',
            glow: 'rgba(99, 100, 255, 0.4)'
        },
        blue: {
            primary: '#3088d4',
            secondary: '#00d2ff',
            gradient: 'linear-gradient(135deg, #3088d4 0%, #00d2ff 100%)',
            glow: 'rgba(48, 136, 212, 0.4)'
        },
        green: {
            primary: '#10b981',
            secondary: '#059669',
            gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            glow: 'rgba(16, 185, 129, 0.4)'
        },
        amber: {
            primary: '#f59e0b',
            secondary: '#d97706',
            gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            glow: 'rgba(245, 158, 11, 0.4)'
        },
        rose: {
            primary: '#f43f5e',
            secondary: '#e11d48',
            gradient: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
            glow: 'rgba(244, 63, 94, 0.4)'
        }
    };

    const setAccentColor = (colorName) => {
        const root = document.documentElement;
        const colorData = accentColors[colorName];
        if (!colorData) return;
        
        root.style.setProperty('--accent-primary', colorData.primary);
        root.style.setProperty('--accent-secondary', colorData.secondary);
        root.style.setProperty('--accent-gradient', colorData.gradient);
        root.style.setProperty('--accent-glow', colorData.glow);
        
        // Update active status in selector
        document.querySelectorAll('.accent-dot').forEach(dot => {
            if (dot.getAttribute('data-color') === colorName) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
        
        localStorage.setItem('mastoland-accent', colorName);
    };

    const initAccent = () => {
        const savedAccent = localStorage.getItem('mastoland-accent') || 'indigo';
        setAccentColor(savedAccent);
    };

    // Accent Selector Event Listeners
    document.querySelectorAll('.accent-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            const color = e.target.getAttribute('data-color');
            setAccentColor(color);
        });
    });

    // ── Translation System ──────────────────────────────────────────────────
    const translations = {
        es: {
            title: "MastoLand - Cliente de Mastodon nativo para Android, iPhone, iPad y Mac",
            metaDesc: "MastoLand es un cliente nativo, rápido y privado para Mastodon en Android, iPhone, iPad y Mac. Sin servidores intermedios, sin publicidad y sin rastreo.",
            home: "Inicio",
            features: "Características",
            security: "Seguridad",
            download: "Descarga",
            privacy: "Privacidad",
            navDownload: "Descargar",
            heroBadge: "Cliente Premium de Mastodon",
            heroTitle: "El Fediverso en la palma de tu mano, <span class=\"gradient-text\">rápido y nativo</span>.",
            heroDesc: "MastoLand redefine tu experiencia en Mastodon. Una app nativa en cada plataforma —Jetpack Compose en Android y SwiftUI con Liquid Glass en iPhone, iPad y Mac— que ofrece velocidad, personalización y un control absoluto sobre tu privacidad.",
            heroPlaystore: "Descargar MastoLand",
            heroFeatures: "Explorar Características",
            statSpeed: "Interfaz Fluida",
            statPrivacy: "Privado",
            statSdk: "Plataformas",
            featSubtitle: "Características principales",
            featTitle: "Diseñado para la velocidad, <span class=\"gradient-text\">respetando tu privacidad</span>.",
            featDesc: "MastoLand elimina los intermediarios de tu experiencia social. Una conexión directa con el Fediverso bajo una UI que deleita.",
            feat1Title: "100% Descentralizado y Privado",
            feat1Desc: "MastoLand no tiene servidores ni bases de datos centrales. Tus tokens de acceso se guardan de forma segura localmente en tu dispositivo. Sin telemetría oculta ni publicidad.",
            feat2Title: "Arquitectura Limpia y Modular",
            feat2Desc: "Construido de forma nativa en cada sistema: Jetpack Compose en Android y SwiftUI en iPhone, iPad y Mac, con capas de datos y presentación rigurosamente separadas para un rendimiento óptimo.",
            feat3Title: "Rendimiento Multimedia Inteligente",
            feat3Desc: "Carga y visualización hiperrápida de fotos, avatares, GIFs y videos con una caché local avanzada. Disfruta de la red sin consumir datos innecesarios.",
            feat4Title: "Gestión Multi-cuenta",
            feat4Desc: "Administra múltiples perfiles en diferentes instancias de Mastodon simultáneamente con transiciones rápidas e independientes sin perder el hilo de tus notificaciones.",
            secSubtitle: "Seguridad Proactiva",
            secTitle: "Respaldos en la nube, <span class=\"gradient-text\">seguros e inmunes a la latencia</span>.",
            secDesc: "Tus preferencias y cuentas viajan contigo de forma segura: copia en Google Drive en Android y sincronización con tu iCloud privado en iPhone, iPad y Mac.",
            gdriveTitle: "Google Drive Sync",
            gdriveSubtitle: "Encriptación de Extremo a Extremo",
            gdriveDate: "Fecha: Hoy, 07:45 AM",
            gdriveStatus: "Activo",
            gdriveFooter: "🔒 Claves de encriptación generadas localmente mediante Android Keystore.",
            secItem1: "<strong>Sincronización Reactiva Sostenible:</strong> Cero consumo en segundo plano. Los respaldos solo se disparan por acciones directas (como cambio de preferencias o adición de cuenta).",
            secItem2: "<strong>Arquitectura Contra Respuestas Fantasma:</strong> Cada archivo de respaldo utiliza un timestamp dinámico para sortear la consistencia eventual de la API de Drive.",
            secItem3: "<strong>Filtro Safe-Guard de Payload:</strong> Verificación rigurosa previa a la encriptación. Si falta alguna clave de diseño o preferencia esencial, el respaldo se cancela protegiendo la integridad.",
            secItem4: "<strong>iCloud en iPhone, iPad y Mac:</strong> la lista de cuentas se sincroniza en tu iCloud privado; los tokens de acceso nunca salen del Llavero del dispositivo.",
            downTitle: "Únete al Fediverso con MastoLand",
            downDesc: "Descarga la aplicación e inicia sesión de forma segura y directa con tus credenciales de Mastodon.",
            playstoreTitle: "MastoLand para Android",
            playstoreDesc: "Instalación directa y segura desde la tienda oficial de Google. Compatible con Android 13.0 (API 33) o superior. Recibe actualizaciones automáticas de seguridad y rendimiento de forma inmediata.",
            playstoreBtn: "Disponible en Google Play",
            appstoreTitle: "MastoLand para iPhone, iPad y Mac",
            appstoreDesc: "App nativa con diseño Liquid Glass para iPhone y iPad, también disponible en Mac con Apple Silicon. Requiere iOS 27 o posterior.",
            appstoreBtn: "Descárgalo en el App Store",
            footerBrandDesc: "Un cliente nativo de Mastodon para Android, iPhone, iPad y Mac, rápido y fluido. Desarrollado pensando en el usuario y su privacidad.",
            footerNavTitle: "Navegación",
            footerLegalTitle: "Legal",
            footerDeletionLink: "Eliminación de Datos",
            footerContactTitle: "Contacto",
            footerSupportLink: "Soporte Técnico",
            footerCopyright: "&copy; 2026 MastoLand. Desarrollado por José Rodolfo De La Torre. Todos los derechos reservados."
        },
        en: {
            title: "MastoLand - Native Mastodon Client for Android, iPhone, iPad and Mac",
            metaDesc: "MastoLand is a fast, private, native Mastodon client for Android, iPhone, iPad and Mac. No middleman servers, no ads and no tracking.",
            home: "Home",
            features: "Features",
            security: "Security",
            download: "Download",
            privacy: "Privacy",
            navDownload: "Download",
            heroBadge: "Premium Mastodon Client",
            heroTitle: "The Fediverse in the palm of your hand, <span class=\"gradient-text\">fast and native</span>.",
            heroDesc: "MastoLand redefines your Mastodon experience. A native app on every platform — Jetpack Compose on Android and SwiftUI with Liquid Glass on iPhone, iPad and Mac — offering speed, customization and full control over your privacy.",
            heroPlaystore: "Download MastoLand",
            heroFeatures: "Explore Features",
            statSpeed: "Fluid Interface",
            statPrivacy: "Private",
            statSdk: "Platforms",
            featSubtitle: "Main Features",
            featTitle: "Designed for speed, <span class=\"gradient-text\">while respecting your privacy</span>.",
            featDesc: "MastoLand removes intermediaries from your social experience. A direct connection to the Fediverse with a UI that delights.",
            feat1Title: "100% Decentralized & Private",
            feat1Desc: "MastoLand has no central servers or databases. Your access tokens are saved securely locally on your device. No hidden telemetry or advertising.",
            feat2Title: "Clean & Modular Architecture",
            feat2Desc: "Built natively for each system: Jetpack Compose on Android and SwiftUI on iPhone, iPad and Mac, with strictly separated data and presentation layers for optimal performance.",
            feat3Title: "Smart Multimedia Performance",
            feat3Desc: "Lightning-fast loading of photos, avatars, GIFs and videos with an advanced local cache. Enjoy the network without wasting data.",
            feat4Title: "Multi-Account Management",
            feat4Desc: "Manage multiple profiles on different Mastodon instances simultaneously with quick and independent transitions without losing track of your notifications.",
            secSubtitle: "Proactive Security",
            secTitle: "Cloud backups, <span class=\"gradient-text\">secure and immune to latency</span>.",
            secDesc: "Your preferences and accounts travel with you securely: Google Drive backup on Android and sync with your private iCloud on iPhone, iPad and Mac.",
            gdriveTitle: "Google Drive Sync",
            gdriveSubtitle: "End-to-End Encryption",
            gdriveDate: "Date: Today, 07:45 AM",
            gdriveStatus: "Active",
            gdriveFooter: "🔒 Encryption keys generated locally using Android Keystore.",
            secItem1: "<strong>Sustainable Reactive Sync:</strong> Zero background consumption. Backups are only triggered by direct actions (such as changing preferences or adding an account).",
            secItem2: "<strong>Anti-Phantom Response Architecture:</strong> Each backup file uses a dynamic timestamp to bypass the eventual consistency of the Drive API.",
            secItem3: "<strong>Payload Safe-Guard Filter:</strong> Rigorous pre-encryption verification. If any design key or essential preference is missing, the backup is canceled to protect integrity.",
            secItem4: "<strong>iCloud on iPhone, iPad and Mac:</strong> your account list syncs to your private iCloud; access tokens never leave the device Keychain.",
            downTitle: "Join the Fediverse with MastoLand",
            downDesc: "Download the app and sign in securely and directly with your Mastodon credentials.",
            playstoreTitle: "MastoLand for Android",
            playstoreDesc: "Direct and secure installation from the official Google store. Compatible with Android 13.0 (API 33) or higher. Receive automatic security and performance updates immediately.",
            playstoreBtn: "Available on Google Play",
            appstoreTitle: "MastoLand for iPhone, iPad and Mac",
            appstoreDesc: "Native app with Liquid Glass design for iPhone and iPad, also available on Apple silicon Macs. Requires iOS 27 or later.",
            appstoreBtn: "Download on the App Store",
            footerBrandDesc: "A fast, fluid native Mastodon client for Android, iPhone, iPad and Mac. Built with users and their privacy in mind.",
            footerNavTitle: "Navigation",
            footerLegalTitle: "Legal",
            footerDeletionLink: "Data Deletion",
            footerContactTitle: "Contact",
            footerSupportLink: "Technical Support",
            footerCopyright: "&copy; 2026 MastoLand. Developed by José Rodolfo De La Torre. All rights reserved."
        },
        de: {
            title: "MastoLand - Nativer Mastodon-Client für Android, iPhone, iPad und Mac",
            metaDesc: "MastoLand ist ein schneller, privater, nativer Mastodon-Client für Android, iPhone, iPad und Mac. Keine Zwischenserver, keine Werbung, kein Tracking.",
            home: "Startseite",
            features: "Funktionen",
            security: "Sicherheit",
            download: "Download",
            privacy: "Datenschutz",
            navDownload: "Herunterladen",
            heroBadge: "Premium Mastodon-Client",
            heroTitle: "Das Fediverse in Ihrer Handfläche, <span class=\"gradient-text\">schnell und nativ</span>.",
            heroDesc: "MastoLand definiert dein Mastodon-Erlebnis neu. Eine native App auf jeder Plattform – Jetpack Compose auf Android und SwiftUI mit Liquid Glass auf iPhone, iPad und Mac – mit Geschwindigkeit, Personalisierung und voller Kontrolle über deine Privatsphäre.",
            heroPlaystore: "MastoLand laden",
            heroFeatures: "Funktionen erkunden",
            statSpeed: "Flüssige UI",
            statPrivacy: "Privat",
            statSdk: "Plattformen",
            featSubtitle: "Hauptfunktionen",
            featTitle: "Auf Geschwindigkeit ausgelegt, <span class=\"gradient-text\">unter Wahrung Ihrer Privatsphäre</span>.",
            featDesc: "MastoLand entfernt Zwischenhändler aus Ihrem sozialen Erlebnis. Eine direkte Verbindung zum Fediverse unter einer Benutzeroberfläche, die begeistert.",
            feat1Title: "100 % dezentralisiert und privat",
            feat1Desc: "MastoLand hat keine zentralen Server oder Datenbanken. Ihre Zugriffstoken werden sicher lokal auf Ihrem Gerät gespeichert. Keine versteckte Telemetrie oder Werbung.",
            feat2Title: "Saubere und modulare Architektur",
            feat2Desc: "Nativ für jedes System entwickelt: Jetpack Compose auf Android und SwiftUI auf iPhone, iPad und Mac, mit streng getrennten Daten- und Präsentationsschichten für optimale Leistung.",
            feat3Title: "Intelligente Multimedia-Leistung",
            feat3Desc: "Blitzschnelles Laden von Fotos, Avataren, GIFs und Videos mit einem fortschrittlichen lokalen Cache. Genieße das Netzwerk ohne unnötigen Datenverbrauch.",
            feat4Title: "Multi-Account-Verwaltung",
            feat4Desc: "Verwalten Sie mehrere Profile auf verschiedenen Mastodon-Instanzen gleichzeitig mit schnellen und unabhängigen Übergängen, ohne den Überblick über Ihre Benachrichtigungen zu verlieren.",
            secSubtitle: "Proaktive Sicherheit",
            secTitle: "Cloud-Backups, <span class=\"gradient-text\">sicher und resistent gegen Latenz</span>.",
            secDesc: "Deine Einstellungen und Konten begleiten dich sicher: Google-Drive-Sicherung auf Android und Synchronisierung mit deiner privaten iCloud auf iPhone, iPad und Mac.",
            gdriveTitle: "Google Drive-Synchronisierung",
            gdriveSubtitle: "Ende-zu-Ende-Verschlüsselung",
            gdriveDate: "Datum: Heute, 07:45 Uhr",
            gdriveStatus: "Aktiv",
            gdriveFooter: "🔒 Verschlüsselungsschlüssel lokal mit Android Keystore generiert.",
            secItem1: "<strong>Nachhaltige reaktive Synchronisierung:</strong> Kein Hintergrundverbrauch. Backups werden nur durch direkte Aktionen (wie das Ändern von Einstellungen oder das Hinzufügen eines Kontos) ausgelöst.",
            secItem2: "<strong>Anti-Phantom-Response-Architektur:</strong> Jede Backup-Datei verwendet einen dynamischen Zeitstempel, um die eventuelle Konsistenz der Drive-API zu umgehen.",
            secItem3: "<strong>Payload Safe-Guard-Filter:</strong> Strikte Überprüfung vor der Verschlüsselung. Wenn ein Designschlüssel oder eine wesentliche Einstellung fehlt, wird das Backup abgebrochen, um die Integrität zu schützen.",
            secItem4: "<strong>iCloud auf iPhone, iPad und Mac:</strong> Deine Kontoliste wird in deiner privaten iCloud synchronisiert; Zugriffstokens verlassen nie den Schlüsselbund des Geräts.",
            downTitle: "Treten Sie dem Fediverse mit MastoLand bei",
            downDesc: "Lade die App herunter und melde dich sicher und direkt mit deinen Mastodon-Zugangsdaten an.",
            playstoreTitle: "MastoLand für Android",
            playstoreDesc: "Direkte und sichere Installation aus dem offiziellen Google Store. Kompatibel mit Android 13.0 (API 33) oder höher. Erhalten Sie sofort automatische Sicherheits- und Leistungsupdates.",
            playstoreBtn: "Auf Google Play verfügbar",
            appstoreTitle: "MastoLand für iPhone, iPad und Mac",
            appstoreDesc: "Native App im Liquid-Glass-Design für iPhone und iPad, auch auf Macs mit Apple Silicon verfügbar. Erfordert iOS 27 oder neuer.",
            appstoreBtn: "Laden im App Store",
            footerBrandDesc: "Ein schneller, flüssiger nativer Mastodon-Client für Android, iPhone, iPad und Mac. Entwickelt mit Blick auf Nutzer und ihre Privatsphäre.",
            footerNavTitle: "Navigation",
            footerLegalTitle: "Rechtliches",
            footerDeletionLink: "Datenlöschung",
            footerContactTitle: "Kontakt",
            footerSupportLink: "Technischer Support",
            footerCopyright: "&copy; 2026 MastoLand. Entwickelt von Geschäftspartner José Rodolfo De La Torre. Alle Rechte vorbehalten."
        },
        fr: {
            title: "MastoLand - Client Mastodon natif pour Android, iPhone, iPad et Mac",
            metaDesc: "MastoLand est un client Mastodon natif, rapide et privé pour Android, iPhone, iPad et Mac. Sans serveur intermédiaire, sans publicité et sans suivi.",
            home: "Accueil",
            features: "Fonctionnalités",
            security: "Sécurité",
            download: "Télécharger",
            privacy: "Confidentialité",
            navDownload: "Télécharger",
            heroBadge: "Client Mastodon Premium",
            heroTitle: "Le Fediverse dans la paume de votre main, <span class=\"gradient-text\">rapide et natif</span>.",
            heroDesc: "MastoLand réinvente votre expérience Mastodon. Une application native sur chaque plateforme — Jetpack Compose sur Android et SwiftUI avec Liquid Glass sur iPhone, iPad et Mac — qui offre vitesse, personnalisation et un contrôle total sur votre vie privée.",
            heroPlaystore: "Télécharger MastoLand",
            heroFeatures: "Explorer les fonctionnalités",
            statSpeed: "Interface Fluide",
            statPrivacy: "Privé",
            statSdk: "Plateformes",
            featSubtitle: "Caractéristiques principales",
            featTitle: "Conçu pour la vitesse, <span class=\"gradient-text\">tout en respectant votre vie privée</span>.",
            featDesc: "MastoLand élimine les intermédiaires de votre expérience sociale. Une connexion directe avec le Fediverse sous une interface utilisateur qui ravit.",
            feat1Title: "100% décentralisé et privé",
            feat1Desc: "MastoLand n\'a ni serveur ni base de données centrale. Vos jetons d\'accès sont enregistrés localement en toute sécurité sur votre appareil. Pas de télémétrie cachée ni de publicité.",
            feat2Title: "Architecture propre et modulaire",
            feat2Desc: "Conçu nativement pour chaque système : Jetpack Compose sur Android et SwiftUI sur iPhone, iPad et Mac, avec des couches de données et de présentation strictement séparées pour des performances optimales.",
            feat3Title: "Performances multimédias intelligentes",
            feat3Desc: "Chargement ultra-rapide des photos, avatars, GIF et vidéos grâce à un cache local avancé. Profitez du réseau sans consommer de données inutiles.",
            feat4Title: "Gestion multi-comptes",
            feat4Desc: "Gérez simultanément plusieurs profils sur différentes instances de Mastodon avec des transitions rapides et indépendantes sans perdre le fil de vos notifications.",
            secSubtitle: "Sécurité proactive",
            secTitle: "Sauvegardes dans le cloud, <span class=\"gradient-text\">sécurisées et insensibles à la latence</span>.",
            secDesc: "Vos préférences et vos comptes vous suivent en toute sécurité : sauvegarde Google Drive sur Android et synchronisation avec votre iCloud privé sur iPhone, iPad et Mac.",
            gdriveTitle: "Synchro Google Drive",
            gdriveSubtitle: "Chiffrement de bout en bout",
            gdriveDate: "Date : Aujourd\'hui, 07:45 AM",
            gdriveStatus: "Actif",
            gdriveFooter: "🔒 Clés de chiffrement générées localmente à l\'aide d\'Android Keystore.",
            secItem1: "<strong>Synchronisation réactive durable :</strong> Zéro consommation en arrière-plan. Les sauvegardes ne sont déclenchées que par des actions directes (comme changer de préférences ou ajouter un compte).",
            secItem2: "<strong>Architecture contre les réponses fantômes :</strong> Chaque fichier de sauvegarde utilise un horodatage dynamique pour contourner la cohérence éventuelle de l\'API Drive.",
            secItem3: "<strong>Filtro Safe-Guard de Payload :</strong> Vérification rigoureuse pré-chiffrement. Si une clé de conception ou une préférence essentielle est manquante, la sauvegarde est annulée pour protéger l\'intégrité.",
            secItem4: "<strong>iCloud sur iPhone, iPad et Mac :</strong> votre liste de comptes est synchronisée dans votre iCloud privé ; les jetons d'accès ne quittent jamais le trousseau de l'appareil.",
            downTitle: "Rejoignez le Fediverse avec MastoLand",
            downDesc: "Téléchargez l'application et connectez-vous de manière sûre et directe avec vos identifiants Mastodon.",
            playstoreTitle: "MastoLand pour Android",
            playstoreDesc: "Installation directe et sécurisée depuis la boutique officielle de Google. Compatible avec Android 13.0 (API 33) ou version ultérieure. Recevez immédiatement les mises à jour automatiques de sécurité et de performances.",
            playstoreBtn: "Disponible sur Google Play",
            appstoreTitle: "MastoLand pour iPhone, iPad et Mac",
            appstoreDesc: "Application native au design Liquid Glass pour iPhone et iPad, également disponible sur les Mac avec puce Apple. Nécessite iOS 27 ou ultérieur.",
            appstoreBtn: "Télécharger dans l'App Store",
            footerBrandDesc: "Un client Mastodon natif, rapide et fluide pour Android, iPhone, iPad et Mac. Conçu en pensant aux utilisateurs et à leur vie privée.",
            footerNavTitle: "Navigation",
            footerLegalTitle: "Mentions légales",
            footerDeletionLink: "Suppression de données",
            footerContactTitle: "Contact",
            footerSupportLink: "Support Technique",
            footerCopyright: "&copy; 2026 MastoLand. Développé par José Rodolfo De La Torre. Tous droits réservés."
        },
        ja: {
            title: "MastoLand - Android・iPhone・iPad・Mac 向けネイティブ Mastodon クライアント",
            metaDesc: "MastoLandは、Android、iPhone、iPad、Mac向けの高速でプライベートなネイティブMastodonクライアントです。中間サーバー、広告、トラッキングは一切ありません。",
            home: "ホーム",
            features: "特徴",
            security: "セキュリティ",
            download: "ダウンロード",
            privacy: "プライバシー",
            navDownload: "ダウンロード",
            heroBadge: "プレミアムMastodonクライアント",
            heroTitle: "手のひらの上のフェディバース、<span class=\"gradient-text\">高速かつネイティブ</span>。",
            heroDesc: "MastoLandはMastodon体験を一新します。各プラットフォームにネイティブ対応 — AndroidではJetpack Compose、iPhone・iPad・MacではLiquid Glass対応のSwiftUI — で、スピード、カスタマイズ性、プライバシーの完全なコントロールを提供します。",
            heroPlaystore: "MastoLandをダウンロード",
            heroFeatures: "機能を見る",
            statSpeed: "滑らかなUI",
            statPrivacy: "プライベート",
            statSdk: "プラットフォーム",
            featSubtitle: "主な機能",
            featTitle: "速度重視設計、<span class=\"gradient-text\">プライバシーを尊重</span>。",
            featDesc: "MastoLandはあなたのソーシャル体験から仲介者を取り除きます。美しいUIによるフェディバースへの直接接続。",
            feat1Title: "100%分散型＆プライベート",
            feat1Desc: "MastoLandには中央サーバーやデータベースはありません。アクセストークンはデバイス内にローカルかつ安全に保存されます。隠されたテレメトリや広告はありません。",
            feat2Title: "クリーン＆モジュラーアーキテクチャ",
            feat2Desc: "各OS向けにネイティブで開発：AndroidはJetpack Compose、iPhone・iPad・MacはSwiftUI。データ層と表示層を厳密に分離し、最適なパフォーマンスを実現します。",
            feat3Title: "スマートマルチメディアパフォーマンス",
            feat3Desc: "高度なローカルキャッシュにより、写真、アバター、GIF、動画を高速に読み込みます。無駄なデータ通信なしでネットワークを楽しめます。",
            feat4Title: "マルチアカウント管理",
            feat4Desc: "異なるMastodonインスタンスの複数のプロフィールを同時に管理でき、通知を見失うことなく、迅速かつ独立した切り替えが可能です。",
            secSubtitle: "プロアクティブセキュリティ",
            secTitle: "クラウドバックアップ、<span class=\"gradient-text\">安全で遅延の影響を受けない</span>。",
            secDesc: "設定とアカウントは安全に引き継がれます。AndroidではGoogle ドライブへのバックアップ、iPhone・iPad・MacではプライベートなiCloudと同期します。",
            gdriveTitle: "Google ドライブ同期",
            gdriveSubtitle: "エンドツーエンド暗号化",
            gdriveDate: "日付: 今日, 07:45 AM",
            gdriveStatus: "有効",
            gdriveFooter: "🔒 暗号化キーはAndroid Keystoreを使用してローカルで生成されます。",
            secItem1: "<strong>持続可能なリアクティブ同期:</strong> バックグラウンドでの消費電力ゼロ。バックアップは、設定変更やアカウント追加などの直接的な操作によってのみ実行されます。",
            secItem2: "<strong>アンチファントムレスポンスアーキテクチャ:</strong> 各バックアップファイルは動的なタイムスタンプを使用して、Drive APIの結果整合性を回避します。",
            secItem3: "<strong>ペイロードセーフガードフィルター:</strong> 暗号化前の厳格な検証。デザインキーや重要な設定が欠落している場合、整合性を保護するためにバックアップはキャンセルされます。",
            secItem4: "<strong>iPhone・iPad・MacのiCloud:</strong> アカウント一覧はプライベートなiCloudに同期され、アクセストークンがデバイスのキーチェーンから出ることはありません。",
            downTitle: "MastoLandでフェディバースに参加しよう",
            downDesc: "アプリをダウンロードし、Mastodonの資格情報で安全かつ直接ログインしましょう。",
            playstoreTitle: "Android向けMastoLand",
            playstoreDesc: "公式Googleストアから直接かつ安全にインストール。Android 13.0（API 33）以上に対応。自動セキュリティアップデートとパフォーマンス向上を即座に受信します。",
            playstoreBtn: "Google Play で入手可能",
            appstoreTitle: "iPhone・iPad・Mac版 MastoLand",
            appstoreDesc: "Liquid Glassデザインを採用したiPhone・iPad向けネイティブアプリ。Appleシリコン搭載のMacでも利用できます。iOS 27以降が必要です。",
            appstoreBtn: "App Storeからダウンロード",
            footerBrandDesc: "Android、iPhone、iPad、Mac向けの高速でなめらかなネイティブMastodonクライアント。ユーザーとそのプライバシーを第一に開発されています。",
            footerNavTitle: "ナビゲーション",
            footerLegalTitle: "規約・ポリシー",
            footerDeletionLink: "データの削除",
            footerContactTitle: "お問い合わせ",
            footerSupportLink: "テクニカルサポート",
            footerCopyright: "&copy; 2026 MastoLand. Developed by José Rodolfo De La Torre. All rights reserved."
        },
        pt: {
            title: "MastoLand - Cliente nativo do Mastodon para Android, iPhone, iPad e Mac",
            metaDesc: "MastoLand é um cliente nativo, rápido e privado do Mastodon para Android, iPhone, iPad e Mac. Sem servidores intermediários, sem anúncios e sem rastreamento.",
            home: "Início",
            features: "Características",
            security: "Segurança",
            download: "Download",
            privacy: "Privacidade",
            navDownload: "Baixar",
            heroBadge: "Cliente Premium de Mastodon",
            heroTitle: "O Fediverso na palma da sua mão, <span class=\"gradient-text\">rápido e nativo</span>.",
            heroDesc: "O MastoLand redefine sua experiência no Mastodon. Um app nativo em cada plataforma — Jetpack Compose no Android e SwiftUI com Liquid Glass no iPhone, iPad e Mac — que oferece velocidade, personalização e controle total sobre sua privacidade.",
            heroPlaystore: "Baixar o MastoLand",
            heroFeatures: "Explorar Recursos",
            statSpeed: "Interface Fluida",
            statPrivacy: "Privado",
            statSdk: "Plataformas",
            featSubtitle: "Recursos Principais",
            featTitle: "Projetado para velocidade, <span class=\"gradient-text\">respeitando a sua privacidade</span>.",
            featDesc: "O MastoLand elimina intermediários da sua experiência social. Uma conexão direta com o Fediverso sob uma interface que encanta.",
            feat1Title: "100% Descentralizado e Privado",
            feat1Desc: "O MastoLand não possui servidores ou bancos de dados centrais. Seus tokens de acesso são salvos localmente no seu dispositivo de forma segura. Sem telemetria oculta ou anúncios.",
            feat2Title: "Arquitetura Limpa e Modular",
            feat2Desc: "Construído de forma nativa para cada sistema: Jetpack Compose no Android e SwiftUI no iPhone, iPad e Mac, com camadas de dados e apresentação rigorosamente separadas para um desempenho ideal.",
            feat3Title: "Desempenho de Mídia Inteligente",
            feat3Desc: "Carregamento ultrarrápido de fotos, avatares, GIFs e vídeos com um cache local avançado. Aproveite a rede sem gastar dados desnecessários.",
            feat4Title: "Gerenciamento Multi-contas",
            feat4Desc: "Gerencie vários perfis em diferentes instâncias do Mastodon simultaneamente com transições rápidas e independentes, sem perder o controle de suas notificações.",
            secSubtitle: "Segurança Proativa",
            secTitle: "Backups na nuvem, <span class=\"gradient-text\">seguros e imunes à latência</span>.",
            secDesc: "Suas preferências e contas acompanham você com segurança: backup no Google Drive no Android e sincronização com seu iCloud privado no iPhone, iPad e Mac.",
            gdriveTitle: "Sincronização Google Drive",
            gdriveSubtitle: "Criptografia de ponta a ponta",
            gdriveDate: "Data: Hoje, 07:45 AM",
            gdriveStatus: "Ativo",
            gdriveFooter: "🔒 Chaves de criptografia geradas localmente usando o Android Keystore.",
            secItem1: "<strong>Sincronização Reativa Sustentável:</strong> Zero consumo em segundo plano. Os backups só são acionados por ações diretas (como alteração de preferências ou adição de conta).",
            secItem2: "<strong>Arquitetura Contra Respostas Fantasma:</strong> Cada arquivo de backup usa um timestamp dinâmico para contornar a consistência eventual da API do Drive.",
            secItem3: "<strong>Filtro Safe-Guard de Payload:</strong> Verificação rigorosa pré-criptografia. Se alguma chave de design ou preferência essencial estiver faltando, o backup será cancelado para proteger a integridade.",
            secItem4: "<strong>iCloud no iPhone, iPad e Mac:</strong> sua lista de contas é sincronizada no seu iCloud privado; os tokens de acesso nunca saem das Chaves do dispositivo.",
            downTitle: "Junte-se ao Fediverso com o MastoLand",
            downDesc: "Baixe o app e entre de forma segura e direta com suas credenciais do Mastodon.",
            playstoreTitle: "MastoLand para Android",
            playstoreDesc: "Instalação direta e segura a partir da loja oficial do Google. Compatível com Android 13.0 (API 33) ou superior. Receba atualizações automáticas de segurança e desempenho imediatamente.",
            playstoreBtn: "Disponível no Google Play",
            appstoreTitle: "MastoLand para iPhone, iPad e Mac",
            appstoreDesc: "App nativo com design Liquid Glass para iPhone e iPad, também disponível em Macs com Apple Silicon. Requer iOS 27 ou posterior.",
            appstoreBtn: "Baixar na App Store",
            footerBrandDesc: "Um cliente nativo do Mastodon para Android, iPhone, iPad e Mac, rápido e fluido. Desenvolvido pensando no usuário e na sua privacidade.",
            footerNavTitle: "Navegação",
            footerLegalTitle: "Legal",
            footerDeletionLink: "Exclusão de Dados",
            footerContactTitle: "Contato",
            footerSupportLink: "Suporte Técnico",
            footerCopyright: "&copy; 2026 MastoLand. Desenvolvido por José Rodolfo De La Torre. Todos os direitos reservados."
        }
    };

    const translatePage = (lang) => {
        const dict = translations[lang] || translations.en;
        
        // Document Head metadata
        document.title = dict.title;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);
        document.documentElement.lang = lang;
        
        // Elements Mapping
        const elementsMapping = {
            'link-home': dict.home,
            'footer-link-home': dict.home,
            'link-features': dict.features,
            'footer-link-features': dict.features,
            'link-security': dict.security,
            'footer-link-security': dict.security,
            'link-download': dict.download,
            'footer-link-download': dict.download,
            'link-privacy': dict.privacy,
            'footer-privacy-link': dict.privacy,
            'nav-download-btn': dict.navDownload,
            'hero-badge': dict.heroBadge,
            'hero-title': dict.heroTitle,
            'hero-description': dict.heroDesc,
            'hero-primary-cta-text': dict.heroPlaystore,
            'hero-secondary-cta': dict.heroFeatures,
            'lbl-stat-speed': dict.statSpeed,
            'lbl-stat-privacy': dict.statPrivacy,
            'lbl-stat-sdk': dict.statSdk,
            'features-subtitle': dict.featSubtitle,
            'features-title': dict.featTitle,
            'features-desc': dict.featDesc,
            'feat-1-title': dict.feat1Title,
            'feat-1-desc': dict.feat1Desc,
            'feat-2-title': dict.feat2Title,
            'feat-2-desc': dict.feat2Desc,
            'feat-3-title': dict.feat3Title,
            'feat-3-desc': dict.feat3Desc,
            'feat-4-title': dict.feat4Title,
            'feat-4-desc': dict.feat4Desc,
            'security-subtitle': dict.secSubtitle,
            'security-title': dict.secTitle,
            'security-desc': dict.secDesc,
            'gdrive-lbl-title': dict.gdriveTitle,
            'gdrive-lbl-subtitle': dict.gdriveSubtitle,
            'gdrive-lbl-date': dict.gdriveDate,
            'gdrive-lbl-status': dict.gdriveStatus,
            'gdrive-lbl-footer': dict.gdriveFooter,
            'sec-item-1': dict.secItem1,
            'sec-item-2': dict.secItem2,
            'sec-item-3': dict.secItem3,
            'sec-item-4': dict.secItem4,
            'download-title': dict.downTitle,
            'download-desc': dict.downDesc,
            'playstore-box-title': dict.playstoreTitle,
            'playstore-box-desc': dict.playstoreDesc,
            'btn-download-playstore-text': dict.playstoreBtn,
            'appstore-box-title': dict.appstoreTitle,
            'appstore-box-desc': dict.appstoreDesc,
            'footer-brand-desc': dict.footerBrandDesc,
            'footer-nav-title': dict.footerNavTitle,
            'footer-legal-title': dict.footerLegalTitle,
            'footer-deletion-link': dict.footerDeletionLink,
            'footer-contact-title': dict.footerContactTitle,
            'footer-support-link': dict.footerSupportLink,
            'footer-copyright': dict.footerCopyright
        };
        
        // Official App Store badge in the page language (Apple artwork, stored in img/badges).
        const appStoreBadge = document.getElementById('appstore-badge-img');
        if (appStoreBadge) {
            appStoreBadge.src = `img/badges/appstore-${translations[lang] ? lang : 'en'}.svg`;
            appStoreBadge.alt = dict.appstoreBtn;
        }

        Object.entries(elementsMapping).forEach(([id, text]) => {
            const el = document.getElementById(id);
            if (el) {
                if (text.includes('<') || text.includes('&')) {
                    el.innerHTML = text;
                } else {
                    el.textContent = text;
                }
            }
        });

        // Update active class in dropdown options
        document.querySelectorAll('.lang-option').forEach(opt => {
            if (opt.getAttribute('data-lang') === lang) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });

        // Update the current language button text
        const currentLangCode = document.getElementById('current-lang-code');
        if (currentLangCode) {
            currentLangCode.textContent = lang.toUpperCase();
        }
    };

    const setLanguage = (lang) => {
        translatePage(lang);
        localStorage.setItem('mastoland-lang', lang);
    };

    const initLanguage = () => {
        let savedLang = localStorage.getItem('mastoland-lang');
        if (!savedLang) {
            const browserLang = navigator.language || navigator.userLanguage || 'en';
            const shortLang = browserLang.split('-')[0].toLowerCase();
            const supportedLangs = ['es', 'en', 'de', 'fr', 'ja', 'pt'];
            savedLang = supportedLangs.includes(shortLang) ? shortLang : 'en';
        }
        setLanguage(savedLang);
    };

    // Toggle language dropdown
    if (langBtn) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('show');
        });
    }

    // Language option click events
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            setLanguage(lang);
            langDropdown.classList.remove('show');
        });
    });

    // Close language dropdown when clicking outside
    document.addEventListener('click', () => {
        if (langDropdown && langDropdown.classList.contains('show')) {
            langDropdown.classList.remove('show');
        }
    });

    // Mobile Navigation Toggle
    menuToggleBtn.addEventListener('click', () => {
        menuToggleBtn.classList.toggle('active');
        navigationMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggleBtn.classList.remove('active');
            navigationMenu.classList.remove('active');
        });
    });

    // Reset active state to Home (Inicio) if at the top of the page
    const checkScrollTop = () => {
        if (window.scrollY <= 10) {
            navLinks.forEach(link => {
                if (link.getAttribute('href') === '#hero') {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    };

    // Scroll Effects (Header Shrink)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        checkScrollTop();
    });

    // Navigation Link Active Highlighting via Intersection Observer
    const sections = document.querySelectorAll('section, header');
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger near screen center
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        // If at the top of the page, force "Inicio" active and skip observer highlighting
        if (window.scrollY <= 10) {
            checkScrollTop();
            return;
        }

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    // Get link anchor target
                    const href = link.getAttribute('href');
                    if (href === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        if (section.id) {
            sectionObserver.observe(section);
        }
    });

    // Initialize Settings
    checkScrollTop();
    initTheme();
    initAccent();
    initLanguage();
});
