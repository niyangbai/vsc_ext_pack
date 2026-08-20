# My Extension Pack

A curated Visual Studio Code extension pack.

## Included extensions

The extension list will be added to `extensionPack` in `package.json`.

## Development

1. Install dependencies with `npm install`.
2. Update the package metadata and extension IDs in `package.json`.
3. Run `npm run check` to validate the manifest.
4. Run `npm run package` to create a `.vsix` file.

An extension ID uses the `publisher.extension-name` format shown on its Marketplace page.

## Installation from a VSIX

In VS Code, open **Extensions**, choose **Views and More Actions…**, select
**Install from VSIX…**, and choose the generated file.

## License

[MIT](LICENSE)
