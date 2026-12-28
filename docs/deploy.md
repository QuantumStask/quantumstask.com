# Deploying quantumstask.com

The site runs on the VPS `dev-vps` as one small container that serves the static files. It publishes
no port. The Caddy of the DevNewsly stack holds ports 80 and 443 for every project on that server and
reaches the site as `quantumstask-web:8080` on the Docker network `edge`.

```text
Cloudflare (proxied DNS, TLS) ──► VPS :443 ── Caddy of DevNewsly ──► quantumstask-web:8080
```

Images are made on the developer's machine and pushed to GHCR. The VPS only downloads them, because it
has too little free memory to build.

## One-time setup

1. **Caddy.** `infra/Caddyfile` in the DevNewsly repository has the blocks for `quantumstask.com` and
   `www.quantumstask.com`. Caddy gets both certificates from Let's Encrypt through the HTTP challenge.
2. **Cloudflare**, zone `quantumstask.com`:
   - `quantumstask.com`: A record to the VPS, proxied.
   - `www`: CNAME to `quantumstask.com`, proxied.
   - SSL/TLS mode: **Full (strict)**, once Caddy has the certificates.
3. **VPS.** Create `/home/deploy/quantumstask-web`. QServer connects as `deploy`, which may not create folders
   in `/srv`. That user must be signed in to `ghcr.io` with a token that can read the package, unless the
   package is public.
4. **QServer.** Create a project on `dev-vps` with the folder `/home/deploy/quantumstask-web`, then its profile:

   | Field | Value |
   |---|---|
   | Profile type | **Script** |
   | Start command | `infra/deploy.sh v$(grep -m1 version package.json \| tr -dc 0-9.)` |
   | Timeout (min) | `10` |
   | Health check, Rollback | **None**: `deploy.sh` waits for the container and goes back by itself |
   | Triggers | **Manual** only |

   Type the command without quotes: macOS can turn them into curly ones, which breaks the shell.

## Release a version

1. Raise `version` in `package.json`, merge it into `main`, and tag that commit `vX.Y.Z`.
2. Make and push the image. Docker must be signed in to `ghcr.io` with a token that can write packages:

   ```bash
   infra/release-image.sh vX.Y.Z
   ```

3. Put `infra/` and `package.json` of that tag into the folder of the project. In QServer, open the folder in
   **Files**, press **Terminal here** and run:

   ```bash
   curl -fsSL https://codeload.github.com/QuantumStask/quantumstask.com/tar.gz/refs/tags/vX.Y.Z | tar xz --strip-components=1 --wildcards '*/infra' '*/package.json'
   ```

4. In QServer, open **Deployments**, choose the project and press **Deploy**.

`deploy.sh` downloads the image, starts it and waits until it is healthy. If it does not become healthy,
the script prints its log, starts the previous version again and fails. `/home/deploy/quantumstask-web/RELEASES`
lists the versions that were deployed.

## Go back to an earlier version

Repeat steps 3 and 4 with the older tag, or run on the VPS:

```bash
/home/deploy/quantumstask-web/infra/deploy.sh vX.Y.Z
```
