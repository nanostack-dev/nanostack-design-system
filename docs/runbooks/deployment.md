# Publish the package and upgrade consumers

Alexis approves each npm publish. Preparing a PR does not authorize publishing. The website and npm are separate outputs.

1. Prepare the version, a `CHANGELOG.md` section and an `Upgrade:` line for API changes. Run [every gate](../development/testing.md), including `pnpm test:package`.
2. After the change is merged and publishing is approved, tag the reviewed `origin/main` commit as `v<version>`, push the tag, and run `gh workflow run release.yml --ref v<version>`.
3. The [release workflow](../../.github/workflows/release.yml) checks the tag against the version, reruns verification, packs the tested output, records its checksum, publishes through npm trusted publishing and creates a GitHub release. Every version publishes to the `latest` dist-tag; there are no prerelease versions.
4. Confirm with `npm view @nanostackorg/design-system@<version> version dist.integrity` and match it to the verified artifact before reporting the publish.
5. Upgrade a consumer with an exact version, review its lockfile, follow the [migration guide](../migration/1.0.md), and run its checks and browser tests. Deploy through that application's runbook.

Every push to `main` builds the website; the `pages` job of the [CI workflow](../../.github/workflows/ci.yml) deploys it to <https://nanostack-dev.github.io/nanostack-design-system/> after every check passes. The site is built with the base path `/nanostack-design-system` (`website/astro.config.mjs`); site links go through `url()` in `website/src/lib/url.ts`, and Markdown links in content pages through `BaseLink`, so a root-absolute `href` written by hand breaks only on Pages. Verify that job and a changed page before saying the site updated. A merged PR proves neither a publish nor a consumer deploy.
