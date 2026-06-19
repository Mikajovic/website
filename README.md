# ishetaltijdvoormalaga.nl

Een simpele aftel-pagina naar Málaga toe. Statische site (één `index.html`),
geen build-stap nodig.

## Vertrekdatum aanpassen

Open `index.html` en pas bovenin het `<script>` de regel aan:

```js
const VERTREK = new Date(2026, 6, 1, 9, 0, 0); // 1 juli 2026, 09:00
```

Let op: de maand is **0-gebaseerd** (0 = januari, 6 = juli, 11 = december).

## Deployen naar de server

Op de server (DocumentRoot is `/var/www/html`):

```bash
# Eenmalig: repo clonen
sudo git clone https://github.com/mikajovic/website.git /tmp/website
sudo cp /tmp/website/index.html /var/www/html/index.html

# Of bij updates later:
cd /tmp/website && sudo git pull
sudo cp /tmp/website/index.html /var/www/html/index.html
```

Zorg dat de rechten kloppen:

```bash
sudo chown www-data:www-data /var/www/html/index.html
```
