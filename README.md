# Stage-1-Frontend-API

Project Description:

An ecommerce store where users can order a variety of items from my store. When the user enters the page, they can search for products using the search box which will take them to products that match the description of the items they are looking for and add items to the shopping cart as well as remove items from the shopping cart. The page also features a drop-down menu that shows you different categories of the products available. I created an API key through Shipstation which will generate shipping costs by carrier which is determined by the weight and dimensions of the product and where the order is going. The API interaction occurs after you enter in the shipping information which provides multiple shipping options from different carriers.

Project Pitch video: https://drive.google.com/file/d/1mcCxw2_sF0CMBE9yC8TWMWcxm-721b5N/view?usp=sharing

## Technologies

- React.js for the user interface
- Vite for the development server and production build
- JavaScript and CSS
- API integrations includes ShipStation shipping rates

## Download and install

To run locally, install dependencies with `npm install`, then start the development server with `npm run dev`.

Requirements: Node.js and npm.

### Configure shipping rates locally

1. Copy `.env.example` to `.env.local`.
2. Set `SHIPSTATION_V2_API_KEY` in `.env.local` to your ShipStation **API v2** key.
3. Start (or restart) Vite with `npm run dev`. Environment changes require a restart.

The Vite development and preview proxies attach the `API-Key` header on the server when forwarding `/shipstation` requests to `https://api.shipstation.com`. Keep the key out of frontend source files and never commit `.env.local`. Do not prefix new secret variables with `VITE_`, which makes them available to browser code. The previous `VITE_SHIPSTATION_V2_API_KEY` variable is still accepted for compatibility; migrate it to `SHIPSTATION_V2_API_KEY`.

If no key is configured, shipping requests return a configuration error instead of sending an empty key to ShipStation. If ShipStation still returns **401**, verify that the key is active and was generated for API v2, not the v1 API key/secret pair. See [ShipStation authentication](https://docs.shipstation.com/authentication).

### Configure the API locally

The sign-in and password-reset forms send requests to the API service at `http://localhost:3001` by default. To use a different API service, set `VITE_API_URL` in `.env.local` to its base URL (for example, `https://api.example.com`) and restart Vite. Password reset requests are sent to `POST /forget-password`; the API service must implement sending the reset email.

Select **Forget Password** in the sign-in modal to enter your email in a reset-password modal without leaving the current page. A successful request shows a check-your-email confirmation; a failed request displays an error and allows retrying. Close the modal with its close button, Escape, or the backdrop, or select **Back to Sign In**. Direct links to `/forgot-password` and `/forgot-password/sent` remain available.

Vite starts the development server on port 3000 and opens the app in your browser. To create and inspect a local production build, run `npm run build`, then `npm run preview`.

## Deploy

### Set up GitHub Pages

This project publishes its Vite production build to the `gh-pages` branch.

1. Push the project to the `stage-1-frontend-api` repository on GitHub.
2. From the project directory, install dependencies if needed with `npm install`.
3. Run `npm run deploy`. The `predeploy` script builds the app, then `gh-pages` publishes the `dist` folder to the `gh-pages` branch.
4. In the GitHub repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `gh-pages` and `/(root)`, then save.
5. After GitHub Pages finishes deploying, open the site at the URL below.

To publish later changes, push them to GitHub and run `npm run deploy` again. The production Vite base path is already configured for this repository's Pages URL; update it in `vite.config.js` if you deploy under a different repository path.

GitHub Pages hosts static files only. The Vite proxy and `.env.local` settings are for local development/preview and are not deployed. For production authentication, password resets, or shipping rates, deploy a backend API separately and configure the frontend to use it. Set `VITE_API_URL` to the deployed API base URL in the environment used to build the site. Keep credentials such as the ShipStation API key on the server; do not put them in frontend code or publish them as `VITE_` variables.

Deployment link: https://nwneel.github.io/stage-1-frontend-api/
