# Portainer deployment

## Git stack

1. In Portainer, open **Stacks** and choose **Add stack**.
2. Select **Git repository** and enter this repository's clone URL.
3. Set the Compose path to `compose.yml`.
4. Configure these stack variables as needed:
   - `THREADMARK_PORT`: host port mapped to the container; defaults to `3000`.
   - `NEXT_PUBLIC_SITE_URL`: externally visible origin used for social metadata.
   - `UPDATE_INTERVAL_SECONDS`: Git polling interval; defaults to `3600`.
5. Deploy the stack.
6. Open the `threadmark-updater` container logs. The first deployment completes
   after dependencies, validation, and the static export finish.
7. Wait for `threadmark-site` to become healthy, then open the configured port.

The stack itself should be created quickly because it only pulls the published
`node:24-bookworm` and `nginx:alpine` images. Application build progress appears
in the updater container logs rather than in Portainer's stack-deployment view.

`NEXT_PUBLIC_SITE_URL` is a build-time value. To apply a changed value before a
new Git commit exists, remove `.deployed-commit` from the `generated-site` volume
or redeploy after pushing a commit. Product copy and the working name are
maintained in `config/product.json`.

## Updates and failure behavior

The updater fetches `main` once per interval. For an unseen commit it runs
`npm ci` and the complete validation suite, then replaces the generated site.
If validation fails, nginx keeps serving the previous successful version and
the updater retries on its next cycle.

Follow build activity with:

```sh
docker logs -f threadmark-updater
```

## Reverse proxy

For access outside a trusted LAN, place a reverse proxy such as nginx, Caddy, or
Traefik in front of the container and terminate TLS there. Forward traffic to
the configured host port; nginx listens on container port 80.

## Local smoke test

```sh
docker compose up -d
docker compose ps
docker logs -f threadmark-updater
```

Open the configured host port, then stop the stack with:

```sh
docker compose down
```
