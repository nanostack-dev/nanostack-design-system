# Roll back a package upgrade

1. Identify the failing consumer release, its previous package version and any caller changes that came with the upgrade.
2. Restore the previous exact dependency and lockfile in the consumer, revert the matching caller changes, run its typecheck, build and browser checks, then follow its deployment rollback.
3. Verify the affected screens at the same data, themes and viewports. A version pin alone does not restore deployed assets.
4. Fix or revert the library through a new PR; publish a new version only after approval. Keep published versions and tags so consumers stay reproducible.

For a bad website deploy, revert the source on `main` and let the `pages` job republish. Dist-tag changes, deprecation and unpublishing are publishing actions that need approval; they never replace fixing consumers.
