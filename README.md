# Bermudez Music Entertainment — website
Static, responsive first draft for bermudezmusic.com. Includes the label homepage and the SIXENSE artist section, using the existing BME brand kit and established SIXENSE images. No framework, build command, database, tracking, cookies, or external font services.

## Preview locally
From the extracted BME-Website directory:

    python3 -m http.server 8080 --directory public

Open http://localhost:8080/ and http://localhost:8080/sixense/.

## Before publishing
1. Confirm the copy and planned debut date (January 1, 2027), title track and group/member details. The website explicitly describes SIXENSE as a virtual group.
2. Open `public/assets/js/socials.js` to update social profile URLs. The BME and SIXENSE URLs supplied by Cole are already configured. The SIXENSE Suno URL remains blank; unconfigured accounts stay hidden.
3. Confirm that contact@, business@, press@, sixense@, and weave@bermudezmusic.com are provisioned and receiving mail.
4. Only add listen/pre-save links and finalized track list when they exist. Update the plain HTML under `public/index.html` and `public/sixense/index.html` as plans change.

## Apache deployment
Only deploy the contents of `public/`. For example, on your Ubuntu Apache host:

    sudo mkdir -p /var/www/bermudezmusic.com
    sudo rsync -av public/ /var/www/bermudezmusic.com/

Review existing vhosts first; this sample assumes Apache serves the local HTTP origin for an existing Cloudflare Tunnel. Create a separate vhost if there isn't one:

    <VirtualHost *:80>
        ServerName bermudezmusic.com
        DocumentRoot /var/www/bermudezmusic.com
        <Directory /var/www/bermudezmusic.com>
            Options -Indexes
            AllowOverride None
            Require all granted
            DirectoryIndex index.html
        </Directory>
        ErrorLog ${APACHE_LOG_DIR}/bermudezmusic-error.log
        CustomLog ${APACHE_LOG_DIR}/bermudezmusic-access.log combined
    </VirtualHost>

Save as `/etc/apache2/sites-available/bermudezmusic.conf`, then:

    sudo a2ensite bermudezmusic.conf
    sudo apache2ctl configtest
    sudo systemctl reload apache2

Set the Cloudflare Tunnel public hostname `bermudezmusic.com` to the appropriate HTTP origin address/port for your network, preserving the Host header so Apache selects this vhost. If Apache is local to cloudflared, this may be http://localhost:80; if not, use the reachable Apache origin. Preserve existing Zoho MX/TXT email records; do not replace them when adding the web route. A www redirect may be added separately. No live DNS or server changes have been performed.

## Files
- `public/index.html` — label site and release announcement
- `public/sixense/index.html` — group bio, members, release info, WEAVE
- `public/assets/css/site.css` — shared responsive theme
- `public/assets/js/socials.js` — verified social links, configurable
- `public/assets/img/` — existing supplied brand and group assets, optimized for web
- `public/assets/fonts/` — locally hosted Inter and Montserrat fonts, with their SIL OFL licenses
- `public/robots.txt`, `public/sitemap.xml` — search engine discovery

All content can be edited directly, and no code compilation is required. Remember to revise the planned date/status copy after the debut or if release plans change.
