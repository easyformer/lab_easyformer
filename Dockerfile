# EAS-319 : remplace le Dockerfile.static de l'hote gtw-docker-dmzpub.
# Le depot se construit tel quel (`npm run build`, tsc corrige, @octokit/rest remplace
# par `octokit` epeingle), sans aucune variable VITE_* : plus aucun jeton compile.
# Conteneur identique a l'actuel : nginx non root, port 8080, images epeignees.
FROM node:20-bookworm-slim@sha256:2cf067cfed83d5ea958367df9f966191a942351a2df77d6f0193e162b5febfc0 AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Garde-fou PARTIEL : n'attrape que les variables d'environnement du build, pas
# les --build-arg. La protection réelle est que plus aucun code ne lit VITE_*
# (aucune trace de la valeur dans dist/, cf. PR EAS-319) ; la CSP script-src 'self'
# est la seconde barrière.
RUN if env | grep -q '^VITE_'; then echo 'ERREUR : variable VITE_* au build refusee' >&2; exit 1; fi
RUN npm run build

FROM nginxinc/nginx-unprivileged@sha256:f5116ed4606f3eb015dd4a8e28cb9b351476dc0ad4bc6e9f93b19cec130cdf03
COPY nginx-lab.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/dist /usr/share/nginx/html
EXPOSE 8080
