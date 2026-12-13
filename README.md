# Sailfish Studio Extension Gallery

User-contributed unsandboxed extension gallery for Sailfish Studio.

https://extensions.sailfish.studio/

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Extensions (in the `extensions` folder) will have a comment at the top of the file describing the license for the code. In the past [MIT](./licenses/MIT.txt) was the default, however now [MPL-2.0](./licenses/MPL-2.0.txt) is recommended. Some extensions may contain a mix of several.

Sample projects (in the `samples` folder) are licensed under [CC-BY 4.0](./licenses/CC-BY-4.0.txt).

Everything else, such as the extension images, development server, and website are licensed under the [GNU General Public License version 3](licenses/GPL-3.0.txt).

See [images/README.md](images/README.md) for attribution information for each image.

## Development

Requires [Bun](https://bun.sh/) (`bun install` uses the committed `bun.lock`).

```bash
bun install
bun run start      # development server on http://localhost:8000/
bun run build      # static gallery -> build/, translations -> build-l10n/
bun run validate   # extension metadata/license/import validation
bun run typecheck  # tsc --noEmit
bun run test       # vitest run
bun run lint       # oxlint
```

TypeScript sources live in `extensions/*.ts` and are stripped to JavaScript by the
build (`stripTypeScriptTypes`); community extensions are still authored as
plain browser `<script>` JavaScript files in `extensions/`. The build tooling in
`development/` is plain ESM JavaScript (migrating to TypeScript is tracked as
remaining work).
