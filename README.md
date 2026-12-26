# CoinSearch

A responsive cryptocurrency market explorer powered by the CoinGecko API.

## Development

Use the Node.js version in `.node-version` to match the Pages build.

```bash
npm install
npm start
```

The app is served at `http://localhost:5173/Coin-search/` because production is deployed to GitHub Pages under that path.

## Production

```bash
npm run build
npm run deploy
```

The GitHub Actions workflow also builds and publishes `main` to GitHub Pages.

## Deployment path

The default path is `/Coin-search/`. Builds with `CF_PAGES=1` use `/` for a site hosted at the domain root.
To override either default, set the `BASE_URL` environment variable to a path such as `/` or `/Coin-search/` before running `npm run build`.
Vite uses the same path for assets and React Router. Publish the contents of `dist/` at that path.

On Cloudflare Pages, run `npm run build` and publish `dist/`. With `CF_PAGES=1`, Vite also
emits the site to `build/` for existing deployments that still use the Create React App preset.
