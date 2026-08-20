# Minimal Python

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE.txt)

A minimal, practical extension pack for Python development in Visual Studio Code.

## Included extensions

- [autoDocstring](https://marketplace.visualstudio.com/items?itemName=njpwerner.autodocstring) — generate Python docstrings.
- [Black Formatter](https://marketplace.visualstudio.com/items?itemName=ms-python.black-formatter) — format Python code with Black.
- [Python Debugger](https://marketplace.visualstudio.com/items?itemName=ms-python.debugpy) — debug Python applications with debugpy.
- [Python](https://marketplace.visualstudio.com/items?itemName=ms-python.python) — Python language support for VS Code.
- [Jupyter](https://marketplace.visualstudio.com/items?itemName=ms-toolsai.jupyter) — work with Jupyter notebooks in VS Code.
- [Even Better TOML](https://marketplace.visualstudio.com/items?itemName=tamasfe.even-better-toml) — TOML language support with formatting and validation.
- [Git History](https://marketplace.visualstudio.com/items?itemName=donjayamanne.githistory) — browse and compare Git history in VS Code.
- [Rainbow CSV](https://marketplace.visualstudio.com/items?itemName=mechatroner.rainbow-csv) — highlight, inspect, and query CSV and TSV files.

## Development

1. Install dependencies with `npm install`.
2. Update the package metadata and extension IDs in `package.json`.
3. Run `npm run check` to validate the manifest.
4. Run `npm run package` to create a `.vsix` file.

An extension ID uses the `publisher.extension-name` format shown on its Marketplace page.

## Installation from a VSIX

In VS Code, open **Extensions**, choose **Views and More Actions…**, select
**Install from VSIX…**, and choose the generated file.

## Contact

For bug reports, extension suggestions, and other feedback, please open a
[GitHub issue](https://github.com/niyang520/minimal-python/issues).

## License

MIT
