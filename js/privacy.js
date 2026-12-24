/**
 * MastoLand Privacy Page Script
 * Localizes privacy.html to ES, EN, DE, FR, JA, PT.
 * Every element with data-i18n="key" receives translations[lang][key] as HTML.
 */

const PRIVACY_TRANSLATIONS = {
    es: {
        title: "Política de Privacidad y Eliminación de Datos - MastoLand",
        backBtn: "Regresar al inicio",
        langLabel: "Seleccionar idioma",
        heading: "Política de Privacidad y Eliminación de Datos",
        metaApp: "<strong>Aplicación:</strong> MastoLand",
        metaPlatforms: "<strong>Plataformas:</strong> Android, iPhone, iPad y Mac",
        metaDate: "<strong>Última actualización:</strong> 24 de diciembre de 2026",
        metaAuthor: "<strong>Desarrollador:</strong> José Rodolfo De La Torre",
        metaContact: "<strong>Contacto:</strong> <a href=\"mailto:rury76@gmail.com\">rury76@gmail.com</a>",
        intro: "En <strong>MastoLand</strong> nos tomamos muy en serio la privacidad de nuestros usuarios. Esta Política de Privacidad explica qué datos maneja la aplicación, para qué los usa, con quién se comparten, cuánto tiempo se conservan y cómo puedes eliminarlos. Aplica a todas las versiones de MastoLand: Android, iPhone, iPad y Mac.",
        s1t: "1. Naturaleza del servicio (aplicación de terceros)",
        s1b: `<p>MastoLand es un cliente nativo para la red social descentralizada y federada <strong>Mastodon</strong>. MastoLand <strong>no cuenta con servidores propios, bases de datos centralizadas ni sistemas de almacenamiento en la nube administrados por el desarrollador</strong>. No es necesario crear ninguna cuenta con el desarrollador para usar la app.</p>
<p>Toda la infraestructura de la red social (registro de usuarios, publicaciones, imágenes, videos y moderación) depende exclusivamente de la instancia o servidor del Fediverso en el que te registraste por tu cuenta (por ejemplo, <em>mastodon.social</em>). Esa instancia es la responsable de tus datos en la red y tiene su propia política de privacidad, que puedes consultar en su sitio web.</p>`,
        s2t: "2. Resumen",
        s2b: `<ul>
<li>El desarrollador <strong>no recopila, no recibe y no almacena</strong> tus datos personales.</li>
<li><strong>Sin publicidad, sin analíticas y sin rastreo.</strong> La app no incluye SDK de publicidad ni de análisis y no vende ni comparte datos con corredores de datos.</li>
<li>Tus datos viajan directamente entre tu dispositivo y tu instancia de Mastodon. Solo se usan otros servicios cuando tú activas una función concreta (traducir, buscar un GIF, ver una vista previa de enlace o la sincronización en la nube), como se explica en la sección 5.</li>
</ul>`,
        s3t: "3. Datos que maneja la aplicación",
        s3b: `<h3>A. Datos de autenticación</h3>
<p>Para iniciar sesión, la app usa el protocolo seguro <strong>OAuth</strong>: introduces tus credenciales directamente en la página web de tu instancia. MastoLand solo recibe un token de acceso, que se guarda cifrado en el dispositivo (en el <strong>Llavero (Keychain)</strong> de Apple en iPhone, iPad y Mac, y en el almacenamiento cifrado de Android). El token no se sincroniza con ninguna nube. <strong>El desarrollador nunca ve, procesa ni almacena tu contraseña.</strong></p>
<h3>B. Contenido que publicas</h3>
<p>Los textos, fotos, videos, audio, encuestas y mensajes que publicas se envían únicamente a tu instancia de Mastodon por HTTPS, con el único fin de publicarlos. Mientras una publicación se está subiendo, se guarda un borrador temporal en el dispositivo para poder reintentarla si falla; se elimina al publicarse o al descartarla.</p>
<h3>C. Datos guardados en el dispositivo</h3>
<p>Para que la app sea rápida y funcione sin conexión, se guarda localmente: una caché de publicaciones e imágenes, la lista de cuentas configuradas (nombre de usuario, instancia, avatar y biografía), tus preferencias (tema, tipografía, pestañas, notificaciones) y la posición de lectura de cada timeline. Estos datos no salen de tu dispositivo, salvo la sincronización opcional descrita en la sección 5.</p>`,
        s4t: "4. Permisos del dispositivo",
        s4b: `<p>La app solo pide permisos cuando usas la función correspondiente y puedes retirarlos en cualquier momento desde los Ajustes del sistema:</p>
<ul>
<li><strong>Cámara y fotos:</strong> para adjuntar imágenes y videos a tus publicaciones. En iPhone, iPad y Mac solo se accede a los elementos que eliges.</li>
<li><strong>Micrófono:</strong> para grabar audio que quieras publicar.</li>
<li><strong>Notificaciones:</strong> para avisarte de menciones, favoritos e impulsos. Las genera el propio dispositivo consultando periódicamente tu instancia; no pasan por ningún servidor del desarrollador.</li>
</ul>
<p>Ninguno de estos permisos se usa para publicidad, analíticas ni para crear perfiles.</p>`,
        s5t: "5. Servicios de terceros",
        s5b: `<p>Además de tu instancia de Mastodon, la app se comunica con los siguientes servicios solo cuando usas la función indicada. En ningún caso se envía tu token, tu contraseña ni un identificador de tu cuenta:</p>
<ul>
<li><strong>Traducción:</strong> en iPhone, iPad y Mac, a partir de la versión 1.0.4, el texto se traduce en el dispositivo mediante Apple Translation. Si no es posible, MastoLand solicita la traducción a tu propia instancia de Mastodon, si esta admite la función, enviando el identificador de la publicación y el idioma de destino. MastoLand no envía directamente el texto a Google en estas versiones; la traducción realizada por tu instancia se rige por su política de privacidad. En Android y en las versiones de Apple anteriores a 1.0.4, al pulsar «Traducir», el texto de la publicación se envía al servicio de traducción de Google.</li>
<li><strong>GIFs (KLIPY en iPhone, iPad y Mac; GIPHY en Android):</strong> al buscar un GIF, los términos de búsqueda se envían a ese proveedor para mostrar resultados.</li>
<li><strong>Vistas previas de enlaces:</strong> cuando una publicación contiene un enlace sin tarjeta, la app descarga la página enlazada para mostrar su título e imagen. Como al abrirla en un navegador, ese sitio web puede ver tu dirección IP.</li>
<li><strong>Apple iCloud (iPhone, iPad y Mac):</strong> la lista de cuentas configuradas (nombre de usuario, instancia, avatar, biografía y contadores) se sincroniza en tu base de datos privada de iCloud para que aparezca en tus otros dispositivos Apple. El desarrollador no tiene acceso a ella y los tokens de acceso nunca se sincronizan. Puedes desactivarlo en Ajustes › [tu nombre] › iCloud.</li>
<li><strong>Google Drive (Android, opcional):</strong> si usas la copia de seguridad, tus preferencias se guardan en tu propia cuenta de Google Drive. El desarrollador no tiene acceso a ella.</li>
</ul>
<p>Cada uno de estos servicios trata los datos según su propia política de privacidad. Solo se les envía lo estrictamente necesario para la función que solicitaste.</p>`,
        s6t: "6. Rastreo y publicidad",
        s6b: `<p>MastoLand <strong>no rastrea</strong> a sus usuarios. No combina tus datos con datos de otras apps o sitios web con fines publicitarios, no comparte datos con corredores de datos y no usa el identificador publicitario del dispositivo. Por eso la app no muestra la solicitud de «Permitir que la app rastree tu actividad» de Apple.</p>`,
        s7t: "7. Seguridad de los datos",
        s7b: `<p>Todos los datos que MastoLand transmite viajan cifrados mediante <strong>HTTPS (TLS)</strong>. Los tokens de acceso se guardan con el almacenamiento seguro del sistema operativo (Llavero de Apple o almacenamiento cifrado de Android) y nunca se escriben en registros ni en archivos de diagnóstico.</p>`,
        s8t: "8. Conservación y eliminación de datos",
        s8b: `<p>Los datos locales se conservan solo mientras la cuenta esté configurada en la app o hasta que los borres. Tienes control total sobre su eliminación:</p>
<h3>A. Datos en el dispositivo</h3>
<ul>
<li><strong>iPhone, iPad y Mac:</strong> en la pantalla <strong>Cuentas configuradas</strong>, pulsa el icono de papelera de una cuenta y confirma. Se eliminan su token del Llavero y la cuenta de la lista (también de iCloud). «Salir» en Ajustes solo desactiva la sesión y conserva la cuenta para volver a entrar con un toque.</li>
<li><strong>Android:</strong> en Ajustes, pulsa «Cerrar sesión», o borra los datos de la app desde los Ajustes del sistema.</li>
<li><strong>Caché:</strong> en Ajustes › Caché puedes vaciar las publicaciones e imágenes guardadas.</li>
<li><strong>Desinstalar la app</strong> elimina sus datos locales del dispositivo. En iPhone, iPad y Mac el sistema puede conservar los tokens del Llavero, así que elimina antes tus cuentas en la app.</li>
</ul>
<h3>B. Datos en iCloud o Google Drive</h3>
<p>Al eliminar una cuenta en la app, también se elimina de iCloud. Puedes borrar todos los datos de MastoLand en iCloud desde Ajustes › [tu nombre] › iCloud › Gestionar almacenamiento, y la copia de Android desde tu cuenta de Google Drive.</p>
<h3>C. Revocar el acceso de la app</h3>
<p>Puedes retirar en cualquier momento el permiso de MastoLand desde la web de tu instancia (Preferencias › Cuenta › Aplicaciones autorizadas). El token deja de funcionar de inmediato.</p>
<h3>D. Datos en tu instancia de Mastodon</h3>
<ul>
<li>Puedes borrar tus publicaciones desde la propia app; la orden de eliminación se envía de inmediato a tu instancia.</li>
<li>MastoLand no crea cuentas: tu cuenta de Mastodon pertenece a tu instancia. Para eliminarla de forma definitiva junto con todo su contenido, entra en la web de tu instancia y solicita la baja desde la configuración de tu perfil.</li>
</ul>`,
        s9t: "9. Menores de edad",
        s9b: `<p>MastoLand no está dirigida a menores de 13 años y el desarrollador no recopila datos de nadie, incluidos menores. Cada instancia de Mastodon fija su propia edad mínima de registro en sus normas.</p>`,
        s10t: "10. Tus derechos",
        s10b: `<p>Dependiendo de dónde vivas (por ejemplo, el RGPD en la Unión Europea o la legislación de protección de datos de tu país), puedes tener derecho a acceder, corregir, exportar o eliminar tus datos. Como el desarrollador no conserva datos personales, la mayoría de estas solicitudes deben dirigirse a tu instancia de Mastodon, que puede exportar o borrar tu cuenta. Para cualquier duda sobre la app, escríbenos a <a href="mailto:rury76@gmail.com">rury76@gmail.com</a>.</p>`,
        s11t: "11. Cambios a esta política",
        s11b: `<p>Podemos actualizar esta política para reflejar cambios en la app o en la normativa. Indicaremos la fecha de la última actualización al principio de esta página y, si el cambio es importante, lo avisaremos dentro de la app.</p>`
    },
    en: {
        title: "Privacy Policy & Data Deletion - MastoLand",
        backBtn: "Back to Home",
        langLabel: "Select language",
        heading: "Privacy Policy & Data Deletion",
        metaApp: "<strong>Application:</strong> MastoLand",
        metaPlatforms: "<strong>Platforms:</strong> Android, iPhone, iPad and Mac",
        metaDate: "<strong>Last updated:</strong> December 24, 2026",
        metaAuthor: "<strong>Developer:</strong> José Rodolfo De La Torre",
        metaContact: "<strong>Contact:</strong> <a href=\"mailto:rury76@gmail.com\">rury76@gmail.com</a>",
        intro: "At <strong>MastoLand</strong>, we take our users' privacy very seriously. This Privacy Policy explains what data the app handles, what it is used for, who it is shared with, how long it is kept and how you can delete it. It applies to every version of MastoLand: Android, iPhone, iPad and Mac.",
        s1t: "1. Nature of the Service (Third-Party Application)",
        s1b: `<p>MastoLand is a native client for the decentralized, federated social network <strong>Mastodon</strong>. MastoLand <strong>does not have its own servers, centralized databases or cloud storage systems managed by the developer</strong>. You do not need to create any account with the developer to use the app.</p>
<p>All of the social network's infrastructure (user registration, posts, images, videos and moderation) depends exclusively on the Fediverse instance or server you signed up with independently (for example, <em>mastodon.social</em>). That instance is responsible for your data on the network and has its own privacy policy, available on its website.</p>`,
        s2t: "2. Summary",
        s2b: `<ul>
<li>The developer <strong>does not collect, receive or store</strong> your personal data.</li>
<li><strong>No ads, no analytics and no tracking.</strong> The app contains no advertising or analytics SDKs and does not sell or share data with data brokers.</li>
<li>Your data travels directly between your device and your Mastodon instance. Other services are only used when you turn on a specific feature (translating, searching for a GIF, link previews or cloud sync), as explained in section 5.</li>
</ul>`,
        s3t: "3. Data the App Handles",
        s3b: `<h3>A. Authentication data</h3>
<p>To sign in, the app uses the secure <strong>OAuth</strong> protocol: you enter your credentials directly on your instance's website. MastoLand only receives an access token, which is stored encrypted on the device (in the Apple <strong>Keychain</strong> on iPhone, iPad and Mac, and in Android's encrypted storage). The token is never synced to any cloud. <strong>The developer never sees, processes or stores your password.</strong></p>
<h3>B. Content you publish</h3>
<p>The text, photos, videos, audio, polls and messages you publish are sent only to your Mastodon instance over HTTPS, for the sole purpose of publishing them. While a post is uploading, a temporary draft is saved on the device so it can be retried if it fails; it is deleted once published or discarded.</p>
<h3>C. Data stored on the device</h3>
<p>To keep the app fast and usable offline, the following is stored locally: a cache of posts and images, the list of configured accounts (username, instance, avatar and bio), your preferences (theme, fonts, tabs, notifications) and the reading position of each timeline. This data does not leave your device, except for the optional sync described in section 5.</p>`,
        s4t: "4. Device Permissions",
        s4b: `<p>The app only requests permissions when you use the related feature, and you can revoke them at any time in the system Settings:</p>
<ul>
<li><strong>Camera and photos:</strong> to attach images and videos to your posts. On iPhone, iPad and Mac, only the items you pick are accessed.</li>
<li><strong>Microphone:</strong> to record audio you want to publish.</li>
<li><strong>Notifications:</strong> to alert you about mentions, favorites and boosts. They are generated by the device itself by periodically checking your instance; they never pass through a developer server.</li>
</ul>
<p>None of these permissions are used for advertising, analytics or profiling.</p>`,
        s5t: "5. Third-Party Services",
        s5b: `<p>Besides your Mastodon instance, the app talks to the following services only when you use the feature described. Your token, password or an identifier of your account are never sent:</p>
<ul>
<li><strong>Translation:</strong> on iPhone, iPad and Mac, starting with version 1.0.4, posts are translated on the device using Apple Translation. If that is not possible, MastoLand requests translation from your own Mastodon instance if it supports the feature, sending the post ID and target language. MastoLand does not send the text directly to Google in these versions; translation performed by your instance is governed by its privacy policy. On Android and Apple-platform versions earlier than 1.0.4, tapping "Translate" sends the post text to Google's translation service.</li>
<li><strong>GIFs (KLIPY on iPhone, iPad and Mac; GIPHY on Android):</strong> when you search for a GIF, your search terms are sent to that provider to show results.</li>
<li><strong>Link previews:</strong> when a post contains a link without a card, the app downloads the linked page to show its title and image. Just like opening it in a browser, that website can see your IP address.</li>
<li><strong>Apple iCloud (iPhone, iPad and Mac):</strong> the list of configured accounts (username, instance, avatar, bio and counters) is synced to your private iCloud database so it appears on your other Apple devices. The developer has no access to it and access tokens are never synced. You can turn it off in Settings › [your name] › iCloud.</li>
<li><strong>Google Drive (Android, optional):</strong> if you use backup, your preferences are saved to your own Google Drive account. The developer has no access to it.</li>
</ul>
<p>Each of these services handles data under its own privacy policy. Only what is strictly necessary for the feature you requested is sent to them.</p>`,
        s6t: "6. Tracking and Advertising",
        s6b: `<p>MastoLand <strong>does not track</strong> its users. It does not combine your data with data from other apps or websites for advertising, does not share data with data brokers and does not use the device's advertising identifier. That is why the app never shows Apple's "Allow app to track your activity" prompt.</p>`,
        s7t: "7. Data Security",
        s7b: `<p>All data MastoLand transmits is encrypted with <strong>HTTPS (TLS)</strong>. Access tokens are kept in the operating system's secure storage (Apple Keychain or Android encrypted storage) and are never written to logs or diagnostic files.</p>`,
        s8t: "8. Data Retention and Deletion",
        s8b: `<p>Local data is kept only while the account is configured in the app or until you delete it. You are fully in control of deleting it:</p>
<h3>A. Data on the device</h3>
<ul>
<li><strong>iPhone, iPad and Mac:</strong> on the <strong>Configured accounts</strong> screen, tap the trash icon next to an account and confirm. Its token is removed from the Keychain and the account is removed from the list (including iCloud). "Exit" in Settings only deactivates the session and keeps the account so you can sign back in with one tap.</li>
<li><strong>Android:</strong> tap "Log out" in Settings, or clear the app's data in the system Settings.</li>
<li><strong>Cache:</strong> in Settings › Cache you can clear saved posts and images.</li>
<li><strong>Uninstalling the app</strong> removes its local data from the device. On iPhone, iPad and Mac the system may keep Keychain tokens, so delete your accounts in the app first.</li>
</ul>
<h3>B. Data in iCloud or Google Drive</h3>
<p>Deleting an account in the app also removes it from iCloud. You can delete all MastoLand data in iCloud from Settings › [your name] › iCloud › Manage Storage, and the Android backup from your Google Drive account.</p>
<h3>C. Revoking the app's access</h3>
<p>You can withdraw MastoLand's permission at any time on your instance's website (Preferences › Account › Authorized apps). The token stops working immediately.</p>
<h3>D. Data on your Mastodon instance</h3>
<ul>
<li>You can delete your posts from within the app; the deletion request is sent to your instance immediately.</li>
<li>MastoLand does not create accounts: your Mastodon account belongs to your instance. To delete it permanently along with all of its content, go to your instance's website and request deletion from your profile settings.</li>
</ul>`,
        s9t: "9. Children",
        s9b: `<p>MastoLand is not directed at children under 13, and the developer does not collect data from anyone, including children. Each Mastodon instance sets its own minimum sign-up age in its rules.</p>`,
        s10t: "10. Your Rights",
        s10b: `<p>Depending on where you live (for example, the GDPR in the European Union or your country's data protection laws), you may have the right to access, correct, export or delete your data. Because the developer keeps no personal data, most of these requests should be sent to your Mastodon instance, which can export or delete your account. For any question about the app, email <a href="mailto:rury76@gmail.com">rury76@gmail.com</a>.</p>`,
        s11t: "11. Changes to this Policy",
        s11b: `<p>We may update this policy to reflect changes in the app or in regulations. The date of the last update is shown at the top of this page, and important changes will be announced inside the app.</p>`
    },
    de: {
        title: "Datenschutzerklärung & Datenlöschung - MastoLand",
        backBtn: "Zur Startseite",
        langLabel: "Sprache auswählen",
        heading: "Datenschutzerklärung und Datenlöschung",
        metaApp: "<strong>Anwendung:</strong> MastoLand",
        metaPlatforms: "<strong>Plattformen:</strong> Android, iPhone, iPad und Mac",
        metaDate: "<strong>Letzte Aktualisierung:</strong> 24. Dezember 2026",
        metaAuthor: "<strong>Entwickler:</strong> José Rodolfo De La Torre",
        metaContact: "<strong>Kontakt:</strong> <a href=\"mailto:rury76@gmail.com\">rury76@gmail.com</a>",
        intro: "Bei <strong>MastoLand</strong> nehmen wir den Schutz der Privatsphäre unserer Nutzer sehr ernst. Diese Datenschutzerklärung erläutert, welche Daten die App verarbeitet, wofür sie verwendet werden, mit wem sie geteilt werden, wie lange sie gespeichert bleiben und wie du sie löschen kannst. Sie gilt für alle Versionen von MastoLand: Android, iPhone, iPad und Mac.",
        s1t: "1. Art des Dienstes (Drittanbieter-App)",
        s1b: `<p>MastoLand ist ein nativer Client für das dezentrale, föderierte soziale Netzwerk <strong>Mastodon</strong>. MastoLand <strong>verfügt über keine eigenen Server, zentralen Datenbanken oder vom Entwickler verwalteten Cloud-Speicher</strong>. Für die Nutzung der App musst du kein Konto beim Entwickler anlegen.</p>
<p>Die gesamte Infrastruktur des Netzwerks (Registrierung, Beiträge, Bilder, Videos und Moderation) hängt ausschließlich von der Fediverse-Instanz ab, bei der du dich selbst registriert hast (z. B. <em>mastodon.social</em>). Diese Instanz ist für deine Daten im Netzwerk verantwortlich und hat eine eigene Datenschutzerklärung auf ihrer Website.</p>`,
        s2t: "2. Zusammenfassung",
        s2b: `<ul>
<li>Der Entwickler <strong>erhebt, empfängt und speichert keine</strong> personenbezogenen Daten.</li>
<li><strong>Keine Werbung, keine Analysen, kein Tracking.</strong> Die App enthält keine Werbe- oder Analyse-SDKs und verkauft oder teilt keine Daten mit Datenhändlern.</li>
<li>Deine Daten werden direkt zwischen deinem Gerät und deiner Mastodon-Instanz übertragen. Andere Dienste werden nur genutzt, wenn du eine bestimmte Funktion verwendest (Übersetzen, GIF-Suche, Linkvorschauen oder Cloud-Synchronisierung), wie in Abschnitt 5 beschrieben.</li>
</ul>`,
        s3t: "3. Von der App verarbeitete Daten",
        s3b: `<h3>A. Anmeldedaten</h3>
<p>Für die Anmeldung nutzt die App das sichere <strong>OAuth</strong>-Protokoll: Du gibst deine Zugangsdaten direkt auf der Website deiner Instanz ein. MastoLand erhält nur ein Zugriffstoken, das verschlüsselt auf dem Gerät gespeichert wird (im Apple-<strong>Schlüsselbund</strong> auf iPhone, iPad und Mac und im verschlüsselten Speicher von Android). Das Token wird mit keiner Cloud synchronisiert. <strong>Der Entwickler sieht, verarbeitet oder speichert niemals dein Passwort.</strong></p>
<h3>B. Von dir veröffentlichte Inhalte</h3>
<p>Texte, Fotos, Videos, Audio, Umfragen und Nachrichten, die du veröffentlichst, werden ausschließlich über HTTPS an deine Mastodon-Instanz gesendet, um sie zu veröffentlichen. Während ein Beitrag hochgeladen wird, wird ein temporärer Entwurf auf dem Gerät gespeichert, damit er bei einem Fehler erneut gesendet werden kann; er wird nach dem Veröffentlichen oder Verwerfen gelöscht.</p>
<h3>C. Auf dem Gerät gespeicherte Daten</h3>
<p>Damit die App schnell ist und offline funktioniert, werden lokal gespeichert: ein Cache von Beiträgen und Bildern, die Liste der eingerichteten Konten (Benutzername, Instanz, Avatar und Bio), deine Einstellungen (Design, Schrift, Tabs, Benachrichtigungen) und die Leseposition jeder Timeline. Diese Daten verlassen dein Gerät nicht, außer bei der optionalen Synchronisierung aus Abschnitt 5.</p>`,
        s4t: "4. Geräteberechtigungen",
        s4b: `<p>Die App fragt Berechtigungen nur an, wenn du die jeweilige Funktion nutzt. Du kannst sie jederzeit in den Systemeinstellungen widerrufen:</p>
<ul>
<li><strong>Kamera und Fotos:</strong> zum Anhängen von Bildern und Videos an Beiträge. Auf iPhone, iPad und Mac wird nur auf die von dir ausgewählten Objekte zugegriffen.</li>
<li><strong>Mikrofon:</strong> zum Aufnehmen von Audio, das du veröffentlichen möchtest.</li>
<li><strong>Mitteilungen:</strong> um dich über Erwähnungen, Favoriten und Boosts zu informieren. Sie werden vom Gerät selbst erzeugt, indem es regelmäßig deine Instanz abfragt, und laufen nie über einen Server des Entwicklers.</li>
</ul>
<p>Keine dieser Berechtigungen wird für Werbung, Analysen oder Profilbildung verwendet.</p>`,
        s5t: "5. Dienste Dritter",
        s5b: `<p>Neben deiner Mastodon-Instanz kommuniziert die App nur dann mit folgenden Diensten, wenn du die jeweilige Funktion nutzt. Dabei werden niemals dein Token, dein Passwort oder eine Kennung deines Kontos übertragen:</p>
<ul>
<li><strong>Übersetzung:</strong> Auf iPhone, iPad und Mac werden Beiträge ab Version 1.0.4 mit Apple Translation auf dem Gerät übersetzt. Ist das nicht möglich, fordert MastoLand die Übersetzung bei deiner eigenen Mastodon-Instanz an, sofern diese die Funktion unterstützt, und übermittelt die Beitrags-ID und die Zielsprache. MastoLand sendet den Text in diesen Versionen nicht direkt an Google; für die Übersetzung durch deine Instanz gilt deren Datenschutzerklärung. Unter Android und in Versionen für Apple-Plattformen vor 1.0.4 wird der Beitragstext beim Tippen auf „Übersetzen“ an den Übersetzungsdienst von Google gesendet.</li>
<li><strong>GIFs (KLIPY auf iPhone, iPad und Mac; GIPHY auf Android):</strong> Bei einer GIF-Suche werden deine Suchbegriffe an diesen Anbieter gesendet, um Ergebnisse anzuzeigen.</li>
<li><strong>Linkvorschauen:</strong> Enthält ein Beitrag einen Link ohne Vorschaukarte, lädt die App die verlinkte Seite, um Titel und Bild anzuzeigen. Wie beim Öffnen im Browser kann diese Website deine IP-Adresse sehen.</li>
<li><strong>Apple iCloud (iPhone, iPad und Mac):</strong> Die Liste der eingerichteten Konten (Benutzername, Instanz, Avatar, Bio und Zähler) wird in deiner privaten iCloud-Datenbank synchronisiert, damit sie auf deinen anderen Apple-Geräten erscheint. Der Entwickler hat keinen Zugriff darauf, und Zugriffstokens werden nie synchronisiert. Du kannst dies unter Einstellungen › [dein Name] › iCloud deaktivieren.</li>
<li><strong>Google Drive (Android, optional):</strong> Wenn du die Sicherung nutzt, werden deine Einstellungen in deinem eigenen Google-Drive-Konto gespeichert. Der Entwickler hat keinen Zugriff darauf.</li>
</ul>
<p>Jeder dieser Dienste verarbeitet Daten gemäß seiner eigenen Datenschutzerklärung. Es wird nur das übermittelt, was für die angeforderte Funktion unbedingt erforderlich ist.</p>`,
        s6t: "6. Tracking und Werbung",
        s6b: `<p>MastoLand <strong>trackt</strong> seine Nutzer <strong>nicht</strong>. Die App verknüpft deine Daten nicht mit Daten anderer Apps oder Websites zu Werbezwecken, teilt keine Daten mit Datenhändlern und verwendet nicht die Werbe-ID des Geräts. Deshalb zeigt die App nie Apples Abfrage „App erlauben, deine Aktivitäten zu tracken“.</p>`,
        s7t: "7. Datensicherheit",
        s7b: `<p>Alle von MastoLand übertragenen Daten werden mit <strong>HTTPS (TLS)</strong> verschlüsselt. Zugriffstokens liegen im sicheren Speicher des Betriebssystems (Apple-Schlüsselbund oder verschlüsselter Android-Speicher) und werden nie in Protokolle oder Diagnosedateien geschrieben.</p>`,
        s8t: "8. Speicherdauer und Datenlöschung",
        s8b: `<p>Lokale Daten werden nur gespeichert, solange das Konto in der App eingerichtet ist oder bis du sie löschst. Du hast die volle Kontrolle über die Löschung:</p>
<h3>A. Daten auf dem Gerät</h3>
<ul>
<li><strong>iPhone, iPad und Mac:</strong> Tippe auf dem Bildschirm <strong>Eingerichtete Konten</strong> auf das Papierkorbsymbol eines Kontos und bestätige. Sein Token wird aus dem Schlüsselbund und das Konto aus der Liste entfernt (auch aus iCloud). „Exit“ in den Einstellungen deaktiviert nur die Sitzung und behält das Konto, damit du dich mit einem Tippen wieder anmelden kannst.</li>
<li><strong>Android:</strong> Tippe in den Einstellungen auf „Abmelden“ oder lösche die App-Daten in den Systemeinstellungen.</li>
<li><strong>Cache:</strong> Unter Einstellungen › Cache kannst du gespeicherte Beiträge und Bilder löschen.</li>
<li><strong>Das Deinstallieren der App</strong> entfernt ihre lokalen Daten vom Gerät. Auf iPhone, iPad und Mac kann das System Schlüsselbund-Tokens behalten; lösche daher zuerst deine Konten in der App.</li>
</ul>
<h3>B. Daten in iCloud oder Google Drive</h3>
<p>Wenn du ein Konto in der App löschst, wird es auch aus iCloud entfernt. Alle MastoLand-Daten in iCloud kannst du unter Einstellungen › [dein Name] › iCloud › Speicher verwalten löschen, die Android-Sicherung in deinem Google-Drive-Konto.</p>
<h3>C. Zugriff der App widerrufen</h3>
<p>Du kannst MastoLand die Berechtigung jederzeit auf der Website deiner Instanz entziehen (Einstellungen › Konto › Autorisierte Anwendungen). Das Token funktioniert dann sofort nicht mehr.</p>
<h3>D. Daten auf deiner Mastodon-Instanz</h3>
<ul>
<li>Du kannst deine Beiträge direkt in der App löschen; die Löschanfrage wird sofort an deine Instanz gesendet.</li>
<li>MastoLand erstellt keine Konten: Dein Mastodon-Konto gehört zu deiner Instanz. Um es mit allen Inhalten endgültig zu löschen, rufe die Website deiner Instanz auf und beantrage die Löschung in deinen Profileinstellungen.</li>
</ul>`,
        s9t: "9. Kinder",
        s9b: `<p>MastoLand richtet sich nicht an Kinder unter 13 Jahren, und der Entwickler erhebt von niemandem Daten, auch nicht von Kindern. Jede Mastodon-Instanz legt in ihren Regeln ein eigenes Mindestalter fest.</p>`,
        s10t: "10. Deine Rechte",
        s10b: `<p>Je nach Wohnort (z. B. nach der DSGVO in der Europäischen Union oder den Datenschutzgesetzen deines Landes) hast du möglicherweise das Recht, deine Daten einzusehen, zu berichtigen, zu exportieren oder zu löschen. Da der Entwickler keine personenbezogenen Daten speichert, richten sich die meisten Anfragen an deine Mastodon-Instanz, die dein Konto exportieren oder löschen kann. Bei Fragen zur App schreibe an <a href="mailto:rury76@gmail.com">rury76@gmail.com</a>.</p>`,
        s11t: "11. Änderungen dieser Erklärung",
        s11b: `<p>Wir können diese Erklärung aktualisieren, um Änderungen der App oder der Vorschriften zu berücksichtigen. Das Datum der letzten Aktualisierung steht oben auf dieser Seite; wichtige Änderungen werden in der App angekündigt.</p>`
    },
    fr: {
        title: "Politique de confidentialité & suppression des données - MastoLand",
        backBtn: "Retour à l'accueil",
        langLabel: "Choisir la langue",
        heading: "Politique de confidentialité et suppression des données",
        metaApp: "<strong>Application :</strong> MastoLand",
        metaPlatforms: "<strong>Plateformes :</strong> Android, iPhone, iPad et Mac",
        metaDate: "<strong>Dernière mise à jour :</strong> 24 décembre 2026",
        metaAuthor: "<strong>Développeur :</strong> José Rodolfo De La Torre",
        metaContact: "<strong>Contact :</strong> <a href=\"mailto:rury76@gmail.com\">rury76@gmail.com</a>",
        intro: "Chez <strong>MastoLand</strong>, nous prenons très au sérieux la confidentialité de nos utilisateurs. Cette politique explique quelles données l'application traite, à quoi elles servent, avec qui elles sont partagées, combien de temps elles sont conservées et comment les supprimer. Elle s'applique à toutes les versions de MastoLand : Android, iPhone, iPad et Mac.",
        s1t: "1. Nature du service (application tierce)",
        s1b: `<p>MastoLand est un client natif pour le réseau social décentralisé et fédéré <strong>Mastodon</strong>. MastoLand <strong>ne dispose d'aucun serveur, base de données centralisée ou stockage cloud géré par le développeur</strong>. Aucun compte auprès du développeur n'est nécessaire pour utiliser l'application.</p>
<p>Toute l'infrastructure du réseau (inscription, publications, images, vidéos et modération) dépend exclusivement de l'instance du Fediverse sur laquelle vous vous êtes inscrit de manière indépendante (par exemple <em>mastodon.social</em>). Cette instance est responsable de vos données sur le réseau et dispose de sa propre politique de confidentialité, disponible sur son site.</p>`,
        s2t: "2. En résumé",
        s2b: `<ul>
<li>Le développeur <strong>ne collecte, ne reçoit et ne stocke pas</strong> vos données personnelles.</li>
<li><strong>Ni publicité, ni statistiques, ni suivi.</strong> L'application ne contient aucun SDK publicitaire ou d'analyse et ne vend ni ne partage de données avec des courtiers en données.</li>
<li>Vos données circulent directement entre votre appareil et votre instance Mastodon. D'autres services ne sont utilisés que lorsque vous activez une fonction précise (traduction, recherche de GIF, aperçus de liens ou synchronisation cloud), comme expliqué à la section 5.</li>
</ul>`,
        s3t: "3. Données traitées par l'application",
        s3b: `<h3>A. Données d'authentification</h3>
<p>Pour se connecter, l'application utilise le protocole sécurisé <strong>OAuth</strong> : vous saisissez vos identifiants directement sur le site de votre instance. MastoLand ne reçoit qu'un jeton d'accès, stocké chiffré sur l'appareil (dans le <strong>trousseau</strong> d'Apple sur iPhone, iPad et Mac, et dans le stockage chiffré d'Android). Le jeton n'est synchronisé avec aucun cloud. <strong>Le développeur ne voit, ne traite et ne stocke jamais votre mot de passe.</strong></p>
<h3>B. Contenu que vous publiez</h3>
<p>Les textes, photos, vidéos, audios, sondages et messages que vous publiez sont envoyés uniquement à votre instance Mastodon via HTTPS, dans le seul but de les publier. Pendant l'envoi d'une publication, un brouillon temporaire est enregistré sur l'appareil afin de pouvoir réessayer en cas d'échec ; il est supprimé une fois la publication envoyée ou abandonnée.</p>
<h3>C. Données stockées sur l'appareil</h3>
<p>Pour que l'application soit rapide et fonctionne hors ligne, sont stockés localement : un cache de publications et d'images, la liste des comptes configurés (nom d'utilisateur, instance, avatar et bio), vos préférences (thème, police, onglets, notifications) et la position de lecture de chaque fil. Ces données ne quittent pas votre appareil, sauf la synchronisation facultative décrite à la section 5.</p>`,
        s4t: "4. Autorisations de l'appareil",
        s4b: `<p>L'application ne demande des autorisations que lorsque vous utilisez la fonction concernée, et vous pouvez les retirer à tout moment dans les Réglages du système :</p>
<ul>
<li><strong>Appareil photo et photos :</strong> pour joindre des images et des vidéos à vos publications. Sur iPhone, iPad et Mac, seuls les éléments que vous choisissez sont accessibles.</li>
<li><strong>Microphone :</strong> pour enregistrer l'audio que vous souhaitez publier.</li>
<li><strong>Notifications :</strong> pour vous avertir des mentions, favoris et partages. Elles sont générées par l'appareil lui-même en interrogeant régulièrement votre instance ; elles ne passent jamais par un serveur du développeur.</li>
</ul>
<p>Aucune de ces autorisations n'est utilisée pour la publicité, les statistiques ou le profilage.</p>`,
        s5t: "5. Services tiers",
        s5b: `<p>En plus de votre instance Mastodon, l'application ne communique avec les services suivants que lorsque vous utilisez la fonction indiquée. Votre jeton, votre mot de passe ou un identifiant de votre compte ne sont jamais envoyés :</p>
<ul>
<li><strong>Traduction :</strong> sur iPhone, iPad et Mac, à partir de la version 1.0.4, les publications sont traduites sur l'appareil avec Apple Translation. Si cela n'est pas possible, MastoLand demande la traduction à votre propre instance Mastodon si elle prend en charge cette fonction, en envoyant l'identifiant de la publication et la langue cible. Dans ces versions, MastoLand n'envoie pas directement le texte à Google ; la traduction effectuée par votre instance est régie par sa politique de confidentialité. Sur Android et les versions pour les plateformes Apple antérieures à 1.0.4, toucher « Traduire » envoie le texte de la publication au service de traduction de Google.</li>
<li><strong>GIF (KLIPY sur iPhone, iPad et Mac ; GIPHY sur Android) :</strong> lorsque vous recherchez un GIF, vos termes de recherche sont envoyés à ce fournisseur pour afficher les résultats.</li>
<li><strong>Aperçus de liens :</strong> lorsqu'une publication contient un lien sans carte, l'application télécharge la page liée pour afficher son titre et son image. Comme dans un navigateur, ce site peut voir votre adresse IP.</li>
<li><strong>Apple iCloud (iPhone, iPad et Mac) :</strong> la liste des comptes configurés (nom d'utilisateur, instance, avatar, bio et compteurs) est synchronisée dans votre base de données iCloud privée pour apparaître sur vos autres appareils Apple. Le développeur n'y a pas accès et les jetons d'accès ne sont jamais synchronisés. Vous pouvez la désactiver dans Réglages › [votre nom] › iCloud.</li>
<li><strong>Google Drive (Android, facultatif) :</strong> si vous utilisez la sauvegarde, vos préférences sont enregistrées dans votre propre compte Google Drive. Le développeur n'y a pas accès.</li>
</ul>
<p>Chacun de ces services traite les données selon sa propre politique de confidentialité. Seul ce qui est strictement nécessaire à la fonction demandée leur est transmis.</p>`,
        s6t: "6. Suivi et publicité",
        s6b: `<p>MastoLand <strong>ne suit pas</strong> ses utilisateurs. L'application ne combine pas vos données avec celles d'autres applications ou sites à des fins publicitaires, ne partage aucune donnée avec des courtiers et n'utilise pas l'identifiant publicitaire de l'appareil. C'est pourquoi elle n'affiche jamais la demande d'Apple « Autoriser l'app à suivre vos activités ».</p>`,
        s7t: "7. Sécurité des données",
        s7b: `<p>Toutes les données transmises par MastoLand sont chiffrées via <strong>HTTPS (TLS)</strong>. Les jetons d'accès sont conservés dans le stockage sécurisé du système (trousseau Apple ou stockage chiffré Android) et ne sont jamais écrits dans des journaux ou fichiers de diagnostic.</p>`,
        s8t: "8. Conservation et suppression des données",
        s8b: `<p>Les données locales ne sont conservées que tant que le compte est configuré dans l'application ou jusqu'à ce que vous les supprimiez. Vous gardez le contrôle total de leur suppression :</p>
<h3>A. Données sur l'appareil</h3>
<ul>
<li><strong>iPhone, iPad et Mac :</strong> sur l'écran <strong>Comptes configurés</strong>, touchez l'icône de corbeille d'un compte et confirmez. Son jeton est supprimé du trousseau et le compte est retiré de la liste (y compris d'iCloud). « Exit » dans les Réglages désactive seulement la session et conserve le compte pour vous reconnecter d'un toucher.</li>
<li><strong>Android :</strong> touchez « Se déconnecter » dans les Réglages, ou effacez les données de l'application dans les Paramètres du système.</li>
<li><strong>Cache :</strong> dans Réglages › Cache, vous pouvez vider les publications et images enregistrées.</li>
<li><strong>Désinstaller l'application</strong> supprime ses données locales de l'appareil. Sur iPhone, iPad et Mac, le système peut conserver les jetons du trousseau : supprimez d'abord vos comptes dans l'application.</li>
</ul>
<h3>B. Données dans iCloud ou Google Drive</h3>
<p>Supprimer un compte dans l'application le supprime aussi d'iCloud. Vous pouvez effacer toutes les données MastoLand dans iCloud depuis Réglages › [votre nom] › iCloud › Gérer le stockage, et la sauvegarde Android depuis votre compte Google Drive.</p>
<h3>C. Révoquer l'accès de l'application</h3>
<p>Vous pouvez retirer à tout moment l'autorisation de MastoLand sur le site de votre instance (Préférences › Compte › Applications autorisées). Le jeton cesse immédiatement de fonctionner.</p>
<h3>D. Données sur votre instance Mastodon</h3>
<ul>
<li>Vous pouvez supprimer vos publications depuis l'application ; la demande de suppression est envoyée immédiatement à votre instance.</li>
<li>MastoLand ne crée pas de comptes : votre compte Mastodon appartient à votre instance. Pour le supprimer définitivement avec tout son contenu, rendez-vous sur le site de votre instance et demandez la suppression dans les paramètres de votre profil.</li>
</ul>`,
        s9t: "9. Enfants",
        s9b: `<p>MastoLand ne s'adresse pas aux enfants de moins de 13 ans et le développeur ne collecte de données auprès de personne, y compris les enfants. Chaque instance Mastodon fixe son propre âge minimum d'inscription dans ses règles.</p>`,
        s10t: "10. Vos droits",
        s10b: `<p>Selon votre lieu de résidence (par exemple le RGPD dans l'Union européenne ou les lois de votre pays), vous pouvez disposer d'un droit d'accès, de rectification, de portabilité ou de suppression de vos données. Le développeur ne conservant aucune donnée personnelle, la plupart de ces demandes doivent être adressées à votre instance Mastodon, qui peut exporter ou supprimer votre compte. Pour toute question sur l'application, écrivez à <a href="mailto:rury76@gmail.com">rury76@gmail.com</a>.</p>`,
        s11t: "11. Modifications de cette politique",
        s11b: `<p>Nous pouvons mettre à jour cette politique pour refléter des changements de l'application ou de la réglementation. La date de dernière mise à jour figure en haut de cette page, et les changements importants seront annoncés dans l'application.</p>`
    },
    ja: {
        title: "プライバシーポリシーとデータ削除 - MastoLand",
        backBtn: "ホームに戻る",
        langLabel: "言語を選択",
        heading: "プライバシーポリシーとデータ削除について",
        metaApp: "<strong>アプリ:</strong> MastoLand",
        metaPlatforms: "<strong>対応プラットフォーム:</strong> Android、iPhone、iPad、Mac",
        metaDate: "<strong>最終更新日:</strong> 2026年12月24日",
        metaAuthor: "<strong>開発者:</strong> José Rodolfo De La Torre",
        metaContact: "<strong>連絡先:</strong> <a href=\"mailto:rury76@gmail.com\">rury76@gmail.com</a>",
        intro: "<strong>MastoLand</strong>は、ユーザーのプライバシーを大切にしています。本ポリシーでは、アプリが扱うデータ、その利用目的、共有先、保存期間、および削除方法について説明します。本ポリシーはAndroid、iPhone、iPad、Mac版のすべてのMastoLandに適用されます。",
        s1t: "1. サービスの性質（サードパーティ製アプリ）",
        s1b: `<p>MastoLandは、分散型・連合型ソーシャルネットワーク<strong>Mastodon</strong>のネイティブクライアントです。MastoLandは<strong>開発者が管理する独自のサーバー、中央データベース、クラウドストレージを一切持っていません</strong>。アプリの利用にあたって開発者のアカウントを作成する必要はありません。</p>
<p>ユーザー登録、投稿、画像、動画、モデレーションなど、ネットワークのすべてのインフラは、ユーザーが自ら登録したフェディバースのインスタンス（例: <em>mastodon.social</em>）に依存します。ネットワーク上のデータはそのインスタンスが管理し、インスタンスのウェブサイトで独自のプライバシーポリシーを公開しています。</p>`,
        s2t: "2. 概要",
        s2b: `<ul>
<li>開発者はユーザーの個人データを<strong>収集・受信・保存しません</strong>。</li>
<li><strong>広告・分析・トラッキングは一切ありません。</strong>広告や分析用のSDKを含まず、データブローカーへのデータの販売や共有も行いません。</li>
<li>データはデバイスとMastodonインスタンスの間で直接やり取りされます。その他のサービスは、ユーザーが特定の機能（翻訳、GIF検索、リンクプレビュー、クラウド同期）を使ったときのみ利用されます（第5項参照）。</li>
</ul>`,
        s3t: "3. アプリが扱うデータ",
        s3b: `<h3>A. 認証データ</h3>
<p>ログインにはセキュアな<strong>OAuth</strong>プロトコルを使用し、資格情報はインスタンスのウェブサイトに直接入力します。MastoLandが受け取るのはアクセストークンのみで、デバイス上に暗号化して保存されます（iPhone・iPad・MacではAppleの<strong>キーチェーン</strong>、Androidでは暗号化ストレージ）。トークンがクラウドに同期されることはありません。<strong>開発者がパスワードを閲覧・処理・保存することは決してありません。</strong></p>
<h3>B. 投稿するコンテンツ</h3>
<p>投稿するテキスト、写真、動画、音声、投票、メッセージは、公開する目的でのみHTTPSを介してMastodonインスタンスに送信されます。アップロード中は失敗時に再試行できるよう一時的な下書きがデバイスに保存され、投稿完了または破棄時に削除されます。</p>
<h3>C. デバイスに保存されるデータ</h3>
<p>アプリを高速かつオフラインでも使えるようにするため、投稿と画像のキャッシュ、設定済みアカウントの一覧（ユーザー名、インスタンス、アバター、自己紹介）、各種設定（テーマ、フォント、タブ、通知）、各タイムラインの閲覧位置がローカルに保存されます。これらは第5項の任意の同期を除き、デバイスの外に出ることはありません。</p>`,
        s4t: "4. デバイスの権限",
        s4b: `<p>アプリは該当する機能を使うときにのみ権限を求め、権限はシステム設定からいつでも取り消せます。</p>
<ul>
<li><strong>カメラと写真:</strong> 投稿に画像や動画を添付するため。iPhone・iPad・Macでは選択した項目にのみアクセスします。</li>
<li><strong>マイク:</strong> 投稿する音声を録音するため。</li>
<li><strong>通知:</strong> メンション、お気に入り、ブーストをお知らせするため。通知はデバイス自身がインスタンスを定期的に確認して生成し、開発者のサーバーを経由することはありません。</li>
</ul>
<p>これらの権限が広告、分析、プロファイリングに使われることはありません。</p>`,
        s5t: "5. 外部サービス",
        s5b: `<p>Mastodonインスタンス以外では、ユーザーが以下の機能を使ったときにのみ各サービスと通信します。トークン、パスワード、アカウントの識別子が送信されることはありません。</p>
<ul>
<li><strong>翻訳：</strong>iPhone、iPad、Macでは、バージョン1.0.4以降、Apple Translationを使用して端末上で投稿を翻訳します。それができない場合、対応している利用者自身のMastodonインスタンスに投稿IDと翻訳先の言語を送信して翻訳を依頼します。これらのバージョンではMastoLandが投稿本文をGoogleに直接送信することはありません。インスタンスによる翻訳には、そのインスタンスのプライバシーポリシーが適用されます。Androidおよび1.0.4より前のAppleプラットフォーム向けバージョンでは、「翻訳」をタップすると投稿本文がGoogleの翻訳サービスに送信されます。</li>
<li><strong>GIF（iPhone・iPad・MacではKLIPY、AndroidではGIPHY）:</strong> GIFを検索すると、検索語句が結果表示のためにそのプロバイダに送信されます。</li>
<li><strong>リンクプレビュー:</strong> 投稿にカードのないリンクが含まれる場合、タイトルと画像を表示するためにリンク先のページを取得します。ブラウザで開く場合と同様、そのサイトにはIPアドレスが見えます。</li>
<li><strong>Apple iCloud（iPhone・iPad・Mac）:</strong> 設定済みアカウントの一覧（ユーザー名、インスタンス、アバター、自己紹介、各種カウント）が、他のAppleデバイスでも表示されるようプライベートなiCloudデータベースに同期されます。開発者はこれにアクセスできず、アクセストークンが同期されることはありません。「設定」›［ユーザー名］›「iCloud」でオフにできます。</li>
<li><strong>Google ドライブ（Android、任意）:</strong> バックアップ機能を使う場合、設定がご自身のGoogle ドライブに保存されます。開発者はこれにアクセスできません。</li>
</ul>
<p>各サービスはそれぞれのプライバシーポリシーに従ってデータを扱います。送信されるのは、要求された機能に厳密に必要な情報のみです。</p>`,
        s6t: "6. トラッキングと広告",
        s6b: `<p>MastoLandはユーザーを<strong>トラッキングしません</strong>。広告目的で他のアプリやウェブサイトのデータと組み合わせることはなく、データブローカーとデータを共有せず、デバイスの広告識別子も使用しません。そのため、Appleの「Appにトラッキングしないように要求」の確認画面は表示されません。</p>`,
        s7t: "7. データの安全管理",
        s7b: `<p>MastoLandが送信するすべてのデータは<strong>HTTPS（TLS）</strong>で暗号化されます。アクセストークンはOSの安全なストレージ（Appleのキーチェーンまたは Android の暗号化ストレージ）に保存され、ログや診断ファイルに書き込まれることはありません。</p>`,
        s8t: "8. データの保存期間と削除",
        s8b: `<p>ローカルデータは、アカウントがアプリに設定されている間、または削除するまでの間のみ保存されます。削除は完全にユーザーが管理できます。</p>
<h3>A. デバイス上のデータ</h3>
<ul>
<li><strong>iPhone・iPad・Mac:</strong>「設定済みアカウント」画面でアカウントのゴミ箱アイコンをタップして確認すると、キーチェーンのトークンが削除され、アカウントが一覧（iCloudを含む）から削除されます。設定の「Exit」はセッションを無効にするだけで、ワンタップで再ログインできるようアカウントは残ります。</li>
<li><strong>Android:</strong> 設定で「ログアウト」をタップするか、システム設定からアプリのデータを消去します。</li>
<li><strong>キャッシュ:</strong> 設定 › キャッシュ で保存された投稿や画像を消去できます。</li>
<li><strong>アプリをアンインストール</strong>すると、デバイス上のローカルデータが削除されます。iPhone・iPad・Macではキーチェーンのトークンがシステムに残る場合があるため、先にアプリでアカウントを削除してください。</li>
</ul>
<h3>B. iCloud または Google ドライブ上のデータ</h3>
<p>アプリでアカウントを削除すると、iCloudからも削除されます。iCloud上のMastoLandのデータは「設定」›［ユーザー名］›「iCloud」›「ストレージを管理」からすべて削除でき、Androidのバックアップは Google ドライブから削除できます。</p>
<h3>C. アプリのアクセス権の取り消し</h3>
<p>インスタンスのウェブサイト（ユーザー設定 › アカウント › 認証済みアプリ）から、いつでもMastoLandの権限を取り消せます。トークンは直ちに無効になります。</p>
<h3>D. Mastodonインスタンス上のデータ</h3>
<ul>
<li>投稿はアプリから直接削除でき、削除リクエストは直ちにインスタンスに送信されます。</li>
<li>MastoLandはアカウントを作成しません。Mastodonアカウントはインスタンスに属します。アカウントとすべてのコンテンツを完全に削除するには、インスタンスのウェブサイトにアクセスし、プロフィール設定から退会手続きを行ってください。</li>
</ul>`,
        s9t: "9. 子どものプライバシー",
        s9b: `<p>MastoLandは13歳未満の子どもを対象としておらず、開発者は子どもを含め誰からもデータを収集しません。登録できる最低年齢は各Mastodonインスタンスがルールで定めています。</p>`,
        s10t: "10. ユーザーの権利",
        s10b: `<p>お住まいの地域（例: EUのGDPRや各国のデータ保護法）によっては、データへのアクセス、訂正、エクスポート、削除を求める権利があります。開発者は個人データを保持していないため、これらの請求の多くはアカウントのエクスポートや削除が可能なMastodonインスタンスに対して行ってください。アプリに関するご質問は <a href="mailto:rury76@gmail.com">rury76@gmail.com</a> までお寄せください。</p>`,
        s11t: "11. 本ポリシーの変更",
        s11b: `<p>アプリや法令の変更に合わせて本ポリシーを更新することがあります。最終更新日は本ページ上部に記載し、重要な変更がある場合はアプリ内でお知らせします。</p>`
    },
    pt: {
        title: "Política de Privacidade e Exclusão de Dados - MastoLand",
        backBtn: "Voltar ao início",
        langLabel: "Selecionar idioma",
        heading: "Política de Privacidade e Exclusão de Dados",
        metaApp: "<strong>Aplicativo:</strong> MastoLand",
        metaPlatforms: "<strong>Plataformas:</strong> Android, iPhone, iPad e Mac",
        metaDate: "<strong>Última atualização:</strong> 24 de dezembro de 2026",
        metaAuthor: "<strong>Desenvolvedor:</strong> José Rodolfo De La Torre",
        metaContact: "<strong>Contato:</strong> <a href=\"mailto:rury76@gmail.com\">rury76@gmail.com</a>",
        intro: "No <strong>MastoLand</strong>, levamos muito a sério a privacidade dos nossos usuários. Esta Política de Privacidade explica quais dados o aplicativo trata, para que são usados, com quem são compartilhados, por quanto tempo são mantidos e como você pode excluí-los. Ela se aplica a todas as versões do MastoLand: Android, iPhone, iPad e Mac.",
        s1t: "1. Natureza do serviço (aplicativo de terceiros)",
        s1b: `<p>O MastoLand é um cliente nativo para a rede social descentralizada e federada <strong>Mastodon</strong>. O MastoLand <strong>não possui servidores próprios, bancos de dados centralizados nem armazenamento em nuvem gerenciado pelo desenvolvedor</strong>. Não é preciso criar nenhuma conta com o desenvolvedor para usar o app.</p>
<p>Toda a infraestrutura da rede (cadastro, publicações, imagens, vídeos e moderação) depende exclusivamente da instância do Fediverso em que você se cadastrou por conta própria (por exemplo, <em>mastodon.social</em>). Essa instância é responsável pelos seus dados na rede e tem sua própria política de privacidade, disponível no site dela.</p>`,
        s2t: "2. Resumo",
        s2b: `<ul>
<li>O desenvolvedor <strong>não coleta, não recebe e não armazena</strong> seus dados pessoais.</li>
<li><strong>Sem anúncios, sem análises e sem rastreamento.</strong> O app não inclui SDKs de publicidade ou de análise e não vende nem compartilha dados com corretores de dados.</li>
<li>Seus dados trafegam diretamente entre o seu dispositivo e a sua instância do Mastodon. Outros serviços só são usados quando você ativa uma função específica (traduzir, buscar um GIF, prévias de links ou sincronização na nuvem), como explicado na seção 5.</li>
</ul>`,
        s3t: "3. Dados tratados pelo aplicativo",
        s3b: `<h3>A. Dados de autenticação</h3>
<p>Para entrar, o app usa o protocolo seguro <strong>OAuth</strong>: você digita suas credenciais diretamente no site da sua instância. O MastoLand recebe apenas um token de acesso, armazenado de forma criptografada no dispositivo (nas <strong>Chaves (Keychain)</strong> da Apple no iPhone, iPad e Mac, e no armazenamento criptografado do Android). O token não é sincronizado com nenhuma nuvem. <strong>O desenvolvedor nunca vê, processa ou armazena sua senha.</strong></p>
<h3>B. Conteúdo que você publica</h3>
<p>Textos, fotos, vídeos, áudios, enquetes e mensagens que você publica são enviados apenas para a sua instância do Mastodon via HTTPS, com o único objetivo de publicá-los. Enquanto uma publicação é enviada, um rascunho temporário é salvo no dispositivo para permitir uma nova tentativa em caso de falha; ele é excluído ao publicar ou descartar.</p>
<h3>C. Dados armazenados no dispositivo</h3>
<p>Para que o app seja rápido e funcione offline, ficam armazenados localmente: um cache de publicações e imagens, a lista de contas configuradas (nome de usuário, instância, avatar e bio), suas preferências (tema, fonte, abas, notificações) e a posição de leitura de cada linha do tempo. Esses dados não saem do seu dispositivo, exceto pela sincronização opcional descrita na seção 5.</p>`,
        s4t: "4. Permissões do dispositivo",
        s4b: `<p>O app só pede permissões quando você usa a função correspondente, e você pode retirá-las a qualquer momento nos Ajustes do sistema:</p>
<ul>
<li><strong>Câmera e fotos:</strong> para anexar imagens e vídeos às suas publicações. No iPhone, iPad e Mac, apenas os itens que você escolhe são acessados.</li>
<li><strong>Microfone:</strong> para gravar áudio que você queira publicar.</li>
<li><strong>Notificações:</strong> para avisar sobre menções, favoritos e impulsos. Elas são geradas pelo próprio dispositivo consultando periodicamente a sua instância; nunca passam por um servidor do desenvolvedor.</li>
</ul>
<p>Nenhuma dessas permissões é usada para publicidade, análises ou criação de perfis.</p>`,
        s5t: "5. Serviços de terceiros",
        s5b: `<p>Além da sua instância do Mastodon, o app se comunica com os seguintes serviços apenas quando você usa a função indicada. Seu token, sua senha ou um identificador da sua conta nunca são enviados:</p>
<ul>
<li><strong>Tradução:</strong> no iPhone, iPad e Mac, a partir da versão 1.0.4, as publicações são traduzidas no dispositivo com o Apple Translation. Se isso não for possível, o MastoLand solicita a tradução à sua própria instância Mastodon, caso ela ofereça essa função, enviando o ID da publicação e o idioma de destino. Nessas versões, o MastoLand não envia o texto diretamente ao Google; a tradução realizada por sua instância segue a política de privacidade dela. No Android e nas versões para plataformas Apple anteriores à 1.0.4, tocar em «Traduzir» envia o texto da publicação ao serviço de tradução do Google.</li>
<li><strong>GIFs (KLIPY no iPhone, iPad e Mac; GIPHY no Android):</strong> ao buscar um GIF, os termos de busca são enviados a esse provedor para mostrar resultados.</li>
<li><strong>Prévias de links:</strong> quando uma publicação contém um link sem cartão, o app baixa a página vinculada para mostrar o título e a imagem. Assim como ao abri-la em um navegador, esse site pode ver o seu endereço IP.</li>
<li><strong>Apple iCloud (iPhone, iPad e Mac):</strong> a lista de contas configuradas (nome de usuário, instância, avatar, bio e contadores) é sincronizada no seu banco de dados privado do iCloud para aparecer nos seus outros dispositivos Apple. O desenvolvedor não tem acesso a ela e os tokens de acesso nunca são sincronizados. Você pode desativar em Ajustes › [seu nome] › iCloud.</li>
<li><strong>Google Drive (Android, opcional):</strong> se você usar o backup, suas preferências são salvas na sua própria conta do Google Drive. O desenvolvedor não tem acesso a ela.</li>
</ul>
<p>Cada um desses serviços trata os dados de acordo com a sua própria política de privacidade. Somente o estritamente necessário para a função solicitada é enviado.</p>`,
        s6t: "6. Rastreamento e publicidade",
        s6b: `<p>O MastoLand <strong>não rastreia</strong> seus usuários. Não combina seus dados com dados de outros apps ou sites para fins publicitários, não compartilha dados com corretores de dados e não usa o identificador de publicidade do dispositivo. Por isso, o app nunca mostra o pedido da Apple «Permitir que o app rastreie sua atividade».</p>`,
        s7t: "7. Segurança dos dados",
        s7b: `<p>Todos os dados transmitidos pelo MastoLand são criptografados com <strong>HTTPS (TLS)</strong>. Os tokens de acesso ficam no armazenamento seguro do sistema operacional (Chaves da Apple ou armazenamento criptografado do Android) e nunca são gravados em registros ou arquivos de diagnóstico.</p>`,
        s8t: "8. Retenção e exclusão de dados",
        s8b: `<p>Os dados locais são mantidos apenas enquanto a conta estiver configurada no app ou até que você os exclua. Você tem controle total sobre a exclusão:</p>
<h3>A. Dados no dispositivo</h3>
<ul>
<li><strong>iPhone, iPad e Mac:</strong> na tela <strong>Contas configuradas</strong>, toque no ícone de lixeira de uma conta e confirme. O token é removido das Chaves e a conta sai da lista (inclusive do iCloud). «Exit» nos Ajustes apenas desativa a sessão e mantém a conta para entrar de novo com um toque.</li>
<li><strong>Android:</strong> toque em «Sair da conta» nos Ajustes ou apague os dados do app nas Configurações do sistema.</li>
<li><strong>Cache:</strong> em Ajustes › Cache você pode limpar as publicações e imagens salvas.</li>
<li><strong>Desinstalar o app</strong> remove os dados locais do dispositivo. No iPhone, iPad e Mac o sistema pode manter os tokens das Chaves, por isso exclua antes suas contas no app.</li>
</ul>
<h3>B. Dados no iCloud ou no Google Drive</h3>
<p>Ao excluir uma conta no app, ela também é removida do iCloud. Você pode apagar todos os dados do MastoLand no iCloud em Ajustes › [seu nome] › iCloud › Gerenciar Armazenamento, e o backup do Android na sua conta do Google Drive.</p>
<h3>C. Revogar o acesso do app</h3>
<p>Você pode retirar a permissão do MastoLand a qualquer momento no site da sua instância (Preferências › Conta › Aplicativos autorizados). O token deixa de funcionar imediatamente.</p>
<h3>D. Dados na sua instância do Mastodon</h3>
<ul>
<li>Você pode excluir suas publicações pelo próprio app; o pedido de exclusão é enviado imediatamente à sua instância.</li>
<li>O MastoLand não cria contas: sua conta do Mastodon pertence à sua instância. Para excluí-la definitivamente com todo o seu conteúdo, acesse o site da sua instância e solicite a exclusão nas configurações do seu perfil.</li>
</ul>`,
        s9t: "9. Menores de idade",
        s9b: `<p>O MastoLand não se destina a menores de 13 anos, e o desenvolvedor não coleta dados de ninguém, incluindo menores. Cada instância do Mastodon define a sua própria idade mínima de cadastro nas suas regras.</p>`,
        s10t: "10. Seus direitos",
        s10b: `<p>Dependendo de onde você mora (por exemplo, a LGPD no Brasil ou o RGPD na União Europeia), você pode ter o direito de acessar, corrigir, exportar ou excluir seus dados. Como o desenvolvedor não guarda dados pessoais, a maioria desses pedidos deve ser feita à sua instância do Mastodon, que pode exportar ou excluir sua conta. Para qualquer dúvida sobre o app, escreva para <a href="mailto:rury76@gmail.com">rury76@gmail.com</a>.</p>`,
        s11t: "11. Alterações nesta política",
        s11b: `<p>Podemos atualizar esta política para refletir mudanças no app ou na legislação. A data da última atualização aparece no topo desta página, e mudanças importantes serão avisadas dentro do app.</p>`
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    const supportedLangs = Object.keys(PRIVACY_TRANSLATIONS);

    const translatePage = (lang) => {
        const dict = PRIVACY_TRANSLATIONS[lang] || PRIVACY_TRANSLATIONS.en;

        document.title = dict.title;
        document.documentElement.lang = lang;
        if (langBtn) langBtn.setAttribute('aria-label', dict.langLabel);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const text = dict[el.dataset.i18n];
            if (text !== undefined) el.innerHTML = text;
        });

        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
        });

        const currentLangCode = document.getElementById('current-lang-code');
        if (currentLangCode) currentLangCode.textContent = lang.toUpperCase();
    };

    const setLanguage = (lang) => {
        translatePage(lang);
        try { localStorage.setItem('mastoland-lang', lang); } catch (e) { /* storage unavailable */ }
    };

    const initLanguage = () => {
        let savedLang = null;
        try { savedLang = localStorage.getItem('mastoland-lang'); } catch (e) { /* storage unavailable */ }
        if (!supportedLangs.includes(savedLang)) {
            const browserLang = navigator.language || navigator.userLanguage || 'en';
            const shortLang = browserLang.split('-')[0].toLowerCase();
            savedLang = supportedLangs.includes(shortLang) ? shortLang : 'en';
        }
        setLanguage(savedLang);
    };

    if (langBtn) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('show');
        });
    }

    document.querySelectorAll('.lang-option').forEach(opt => {
        opt.addEventListener('click', (e) => {
            setLanguage(e.target.getAttribute('data-lang'));
            langDropdown.classList.remove('show');
        });
    });

    document.addEventListener('click', () => {
        if (langDropdown && langDropdown.classList.contains('show')) {
            langDropdown.classList.remove('show');
        }
    });

    initLanguage();
});
