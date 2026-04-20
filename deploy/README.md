# JourneyPro Production Deployment

This deployment path runs JourneyPro as one Docker Compose stack:

- `frontend`: Nginx serving the Vue build and proxying API/upload/OSRM requests
- `api`: Node.js Express API
- `mysql`: MySQL 8 data store

## 1. Server Prerequisites

Use a Linux server with Docker and Docker Compose installed.

For direct HTTP testing, open inbound TCP port `80` in the firewall or cloud
security group.

If you will put a TLS reverse proxy in front of JourneyPro, set
`HTTP_PORT=127.0.0.1:8080` in `.env` and proxy HTTPS traffic to
`http://127.0.0.1:8080`.

## 2. Configure Environment

From the repository root:

```bash
cp .env.production.example .env
nano .env
```

Change at least:

- `MYSQL_ROOT_PASSWORD`
- `MYSQL_PASSWORD`
- `JWT_SECRET`
- `OPS_METRICS_TOKEN`
- `VITE_MAPBOX_TOKEN`

`VITE_MAPBOX_TOKEN` is baked into the frontend build. Rebuild `frontend` after
changing it.

## 3. Start The Stack

```bash
docker compose up -d --build
docker compose ps
```

Health check:

```bash
curl "http://SERVER_IP/api/ops/health?token=YOUR_OPS_METRICS_TOKEN"
```

Open:

```text
http://SERVER_IP/
```

## 4. Import Existing Data

The repository intentionally does not include your local MySQL data. If you
need the deployed site to show your existing posts, POIs, users, and admin data,
export the local database first:

```bash
mysqldump --default-character-set=utf8mb4 -u root -p journeypro > journeypro.sql
```

Copy `journeypro.sql` to the server repository folder, then import it:

```bash
docker compose cp journeypro.sql mysql:/journeypro.sql
docker compose exec mysql sh -c 'mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" < /journeypro.sql'
```

Without an imported schema/data set, only the tables that the API auto-creates
at runtime will exist. Core features that read posts, users, POIs, or community
data need the matching MySQL schema.

## 5. Domain And HTTPS

For a real public domain:

1. Point an `A` record to the server IP.
2. Set `HTTP_PORT=127.0.0.1:8080` in `.env`.
3. Put Caddy, Nginx Proxy Manager, or another TLS reverse proxy in front of
   this Compose stack.
4. Forward the public domain to `http://127.0.0.1:8080`.

After DNS and HTTPS are configured, rebuild only if you change build-time
frontend variables:

```bash
docker compose up -d --build frontend
```

## 6. OSRM

The default setup uses `https://router.project-osrm.org` for routing so the app
can run without self-hosting OSRM. For heavier traffic or private routing data,
deploy your own OSRM service and set both:

```env
OSRM_URLS=http://your-osrm-host:5000
NGINX_OSRM_UPSTREAM=http://your-osrm-host:5000
```

Then restart:

```bash
docker compose up -d --build
```
