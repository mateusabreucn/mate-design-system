# Deploy

Every push to `main` runs the checks, builds a Docker image, tests it with the same limits
it has on the server, and starts it on the VPS. If the new version is not healthy, the
previous one comes back.

To roll back, open Actions → **Deploy** → Run workflow, and paste an older commit SHA from
`main`.

## What keeps projects apart

The VPS also runs other projects. Mate is set up so that a problem here stays here:

| If this is compromised | It can | It cannot |
| --- | --- | --- |
| The deploy key | Start a version of Mate that is already published | Open a shell, forward ports, use Docker, deploy another project |
| The container | Serve wrong pages on Mate's own address | Reach the internet, the host or other containers, write to disk, use more than 128 MB and half a CPU |
| This repository | Publish a bad version of Mate | Change mounts, networks or limits: those files belong to root on the server |

All projects still share the server's kernel, Docker and Caddy, so keep them updated.
Isolation does not replace that.

## Prepare the server (once)

Run on the VPS with your admin user. Nothing here restarts another project.

1. Get the files, read them, and run the setup. It needs Docker 28 or newer. Use the public
   key whose private half is in the `DEPLOY_SSH_KEY` secret.

   ```sh
   git clone --depth 1 https://github.com/mateusabreucn/mate-design-system.git ~/mate-setup
   cd ~/mate-setup
   sudo bash deploy/vps/setup.sh "ssh-ed25519 AAAA... github-actions-mate"
   ```

   It must end with `ready`.

2. Let the server pull the image. If root is already logged in to `ghcr.io` with a
   `read:packages` token of the same GitHub account, there is nothing to do.

3. Connect the shared Caddy to Mate's network, without a restart:

   ```sh
   sudo docker network connect mate_edge <caddy-container>
   ```

   Add the network to Caddy's own compose file too, or the connection is lost the next time
   that container is recreated:

   ```yaml
   services:
     caddy:
       networks: [proxy, mate_edge] # keep the ones already there
   networks:
     mate_edge:
       external: true
   ```

4. Point `mateds.mateusdev.io` to the server in the DNS, and wait until it resolves.

5. Copy [`mate.caddy`](mate.caddy) to the folder the main Caddyfile imports. Validate first,
   and reload only if it says `Valid configuration`:

   ```sh
   sudo docker exec <caddy-container> caddy validate --config /etc/caddy/Caddyfile
   sudo docker exec <caddy-container> caddy reload --config /etc/caddy/Caddyfile
   ```

6. Turn the deploy on, from a machine with `gh`, and run it again:

   ```sh
   gh variable set DEPLOY_ENABLED --body true
   gh workflow run deploy.yml -f sha="$(git rev-parse origin/main)"
   ```

7. Check the result. The script only reads, and also looks at settings every project
   depends on, such as SSH passwords and open ports:

   ```sh
   sudo bash ~/mate-setup/deploy/vps/check.sh
   ```

## GitHub settings

The `production` environment accepts only the `main` branch and holds three secrets:
`VPS_HOST`, `VPS_KNOWN_HOSTS` (`ssh-keyscan -t ed25519 <host>`, compared with the server's
own key) and `DEPLOY_SSH_KEY`.

To change the key, create one with `ssh-keygen -t ed25519`, run `setup.sh` with the new
public key (it replaces the old one) and update the secret.

CI cannot update the files on the server. After changing `compose.yml` or `vps/`, pull the
clone and run `setup.sh` again. After changing `mate.caddy`, repeat step 5.

## Adding another project to the same server

- Its own Linux user, SSH key, folder in `/opt` and sudoers rule for one script.
- Its own network shared only with Caddy, never the `proxy` network or `mate_edge`.
- No published ports. Only Caddy listens on 80 and 443.
- A database gets a second, internal network that Caddy is not on.
- Memory, CPU and process limits, and no `privileged`, host network or `docker.sock`.
- Secrets in a root-only `.env` on the server, one per project.
