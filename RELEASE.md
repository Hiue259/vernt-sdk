# Public SDK release checklist

This procedure covers only the independently maintained public SDK. It is not a procedure for the private VERNT product or production deployment.

- [ ] Confirm package name, version and published API contracts against the official developer interface.
- [ ] Run offline unit and integration tests on supported Node.js versions and check TypeScript declarations.
- [ ] Verify package metadata, license, repository URLs, examples and changelog.
- [ ] Review the complete public Git history, source files and package contents for secrets, private data, proprietary code, internal routes and unlicensed assets.
- [ ] Inspect the npm tarball with `npm pack --dry-run` and check its actual file allowlist.
- [ ] Confirm release tag matches the tested commit.
- [ ] Acquire authorized npm scope access; preserve 2FA and prefer trusted publishing.
- [ ] Publish to npm only after owner authorization and passing all checks. Until then keep `private: true` and do not claim package availability.
- [ ] Verify the installed published package in a clean environment and document supported calls.
- [ ] Describe limitations and known issues in GitHub release notes.

Never include production credentials, private repository history, backend implementation, real private user records or deployment infrastructure. Use synthetic fixtures; review public contract and data redistribution rights separately.

Track progress in [issue #3](https://github.com/Vernt-app/vernt-sdk/issues/3).
