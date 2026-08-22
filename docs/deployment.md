# Portainer deployment

## Git stack

1. In Portainer, open **Stacks** and choose **Add stack**.
2. Select **Git repository** and enter this repository's clone URL.
3. Set the Compose path to `compose.yml`.
4. Configure these stack variables as needed:
   - `THREADMARK_PORT`: host port mapped to the container; defaults to `3000`.
   - `THREADMARK_IMAGE`: local image name; defaults to `threadmark:local`.
   - `NEXT_PUBLIC_SITE_URL`: externally visible origin used for social metadata.
5. Deploy the stack and wait for the container health check to become healthy.

`NEXT_PUBLIC_SITE_URL` is a build-time value. Rebuild the image after changing
it. Product copy and the working name are maintained in `config/product.json`.

## Reverse proxy

For access outside a trusted LAN, place a reverse proxy such as nginx, Caddy, or
Traefik in front of the container and terminate TLS there. Forward traffic to
container port 3000. Next.js recommends a reverse proxy for malformed-request,
rate-limit, and slow-client protection when self-hosting.

## Local smoke test

```sh
docker compose up --build -d
docker compose ps
```

Open the configured host port, then stop the stack with:

```sh
docker compose down
```
