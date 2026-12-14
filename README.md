# Sixtynine Saloon

A responsive, no-build salon website made with HTML, Tailwind CSS, custom CSS, and vanilla JavaScript. It can be hosted directly with GitHub Pages.

## Before publishing

1. Open `script.js` and set `SALON_WHATSAPP` to the salon's WhatsApp number, including the country code and digits only (for example, `94712345678`).
2. Update the sample starting prices and `LKR` currency labels in `index.html` to the salon's real rates and currency.
3. Replace the sample salon photos and update the service details as needed.
4. Add the salon's real opening hours and address in the booking contact details in `index.html`.

Until a valid WhatsApp number is configured, the booking form shows a setup message instead of opening a chat.

## Publish with GitHub Pages

1. Create a GitHub repository and push the files in this folder to its `main` branch.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. Pushes to `main` will run `.github/workflows/deploy-pages.yml` and publish the site.
4. GitHub will show the published website URL in the Pages settings when deployment finishes.

The site uses the Tailwind CSS CDN, Google Fonts, Lucide icons, and Unsplash-hosted photos, so those assets require an internet connection.