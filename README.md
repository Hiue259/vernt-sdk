<p align="center"><a href="https://vernt.app/"><img src="https://github.com/user-attachments/assets/c7a5f28f-8450-4229-99a0-88124ebddf4e" alt="VERNT — Trust Through Proof" width="100%"></a></p>

# VERNT SDK

**Trust through proof.** An open, independently maintained JavaScript/TypeScript starter for developers integrating with the public VERNT ecosystem.

[Website](https://vernt.app/) · [Documentation](https://github.com/Vernt-app/vernt-docs) · [Examples](https://github.com/Vernt-app/vernt-examples)

## Status

Early developer preview (0.1.0). The package is available from this repository, **not yet published on npm**. This client is not a copy of the VERNT backend and does not contain proprietary algorithms, credentials, production schemas, or private data. It does not claim that any illustrative API route is deployed.

## Quick start

Requires Node.js 20+ (or a modern JavaScript environment with Fetch and AbortSignal.timeout).

```bash
git clone https://github.com/Vernt-app/vernt-sdk.git
cd vernt-sdk
npm test
```

```js
import { giftCollectionUrl, createClient } from './src/index.js';

console.log(giftCollectionUrl('creamybowl'));

// Offline demonstration: the endpoint and response are fictional.
const client = createClient({
  baseUrl: 'https://demo.invalid',
  fetchImpl: async () => Response.json({ items: [] })
});
console.log(await client.get('/demo/collections'));
```

For real API integration, use only routes, permissions and authentication documented by the official VERNT developer interface. This preview intentionally provides no credential-management functionality and does not perform payments or writes.

## Features

- Helpers for public gift collection links.
- Read-only JSON client with explicit HTTPS origin, same-origin paths, bounded request time, no cookies, no redirects and status errors.
- Type declarations, zero runtime dependencies, and offline tests.

## Contributing

Open an issue or pull request with a minimal reproduction, synthetic fixtures and relevant tests. No production secrets, private logs, personal data or proprietary code. See [SECURITY.md](SECURITY.md).

## Build with VERNT

- [Developer quick start](https://github.com/Vernt-app/vernt-docs/blob/main/guides/developer-quickstart.md) — run the offline preview.
- [Official developer interface](https://vernt.app/developers) — authoritative source for available public API contracts, permissions and quotas.
- [Changelog](CHANGELOG.md) · [Release checklist](RELEASE.md) · [Public roadmap](https://github.com/Vernt-app/vernt-docs/blob/main/ROADMAP.md).

## Join the community

Have an integration idea? [Start a discussion](https://github.com/Vernt-app/vernt-sdk/discussions). [Good first issues](https://github.com/Vernt-app/vernt-sdk/labels/good%20first%20issue) are a great way to contribute. Star this repository if it is useful to you, or help improve the documentation and examples.


## License

MIT. This license applies only to files in this repository; it grants no access to the private VERNT product or its datasets.
