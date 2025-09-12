# Getting Started

This guide shows how to install, import, and use the library at a basic level. Adapt the commands to your actual package name and languages supported.

## JavaScript/TypeScript
```bash
npm install YOUR_PACKAGE_NAME
# or
pnpm add YOUR_PACKAGE_NAME
# or
yarn add YOUR_PACKAGE_NAME
```

```ts
import { somethingPublic } from 'YOUR_PACKAGE_NAME';

async function main() {
	const result = await somethingPublic(/* params */);
	console.log(result);
}

main();
```

## Python
```bash
pip install YOUR_PACKAGE_NAME
```

```python
from your_package_name import something_public

result = something_public(# params)
print(result)
```

## Rust
```toml
# Cargo.toml
[dependencies]
your_crate_name = "^0"
```

```rust
use your_crate_name::something_public;

fn main() {
	let result = something_public(/* params */);
	println!("{:?}", result);
}
```

Next steps:
- Explore the [API Reference](../api/README.md)
- Try the [Examples](../examples/README.md)