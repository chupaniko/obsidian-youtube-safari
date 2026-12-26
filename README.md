# YouTube in Safari

Open YouTube links in Safari on iOS, preserving playback timestamps.

## BRAT

In Obsidian, enable [BRAT](https://github.com/TfTHacker/obsidian42-brat), choose **Add beta plugin**, enter `https://github.com/chupaniko/obsidian-youtube-safari` and select the latest release. Enable **YouTube in Safari** in Community plugins.

For manual installation, copy the assets from the [latest release](https://github.com/chupaniko/obsidian-youtube-safari/releases/latest) into `.obsidian/plugins/youtube-safari/`. Keep any existing data.json.

На iPhone обычное нажатие на ссылку YouTube открывает Safari. Плагин сохраняет таймкод и параметры плейлиста. Используется недокументированная схема x-safari-https, её поддержка зависит от версии iOS. На компьютере плагин бездействует.

## Development and releases

Use Node.js 22. Run `npm ci`, `npm run build` and `npm test`. For local deployment set `OBSIDIAN_VAULT` to the vault path, run `npm run deploy:local` and reload the plugin.

Update manifest.json, versions.json, package.json, package-lock.json and CHANGELOG.md together. Push a tag matching the version (for example `1.0.1`) without a v prefix. GitHub Actions builds and publishes the release assets.

[MIT License](LICENSE)
