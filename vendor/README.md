# Mondrian UI

`mondrian-ui-0.1.0.tgz` is the MIT-licensed npm distribution built from
[b1f4552](https://github.com/JohnMcWhirter10/mondrian-ui/commit/b1f4552ff0c29e4f80351c53fa1b440399b305f0).
The package isn't published to npm. Keeping the tarball here makes builds
independent of a sibling checkout.

To refresh it, run `npm ci` and `npm run build` in a clean checkout of
Mondrian UI, then `npm pack --pack-destination /path/to/personal-website/vendor`.
Update the revision here and install the new archive with `pnpm add ./vendor/<filename>`.
