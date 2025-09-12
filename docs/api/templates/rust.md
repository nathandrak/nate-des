# Rust API Template

> Copy this file to document each Rust API (functions, structs, enums, traits).

## Name
`your_fn_name`

## Use
```rust
use your_crate_name::your_fn_name;
```

## Description
Briefly describe what this API does and when to use it.

## Signature
```rust
pub fn your_fn_name(param_a: TypeA, options: Options) -> ReturnType
```

### Parameters
- `param_a`: description
- `options`: description

### Returns
- `ReturnType`: description

### Errors
- Error type and when it's returned

## Examples
```rust
fn main() {
	let result = your_fn_name("value", Options { flag: true });
	println!("{:?}", result);
}
```

## Notes
- Performance characteristics
- Side effects

## Version History
- Added in vX.Y.Z
- Changed in vX.Y.Z
- Deprecated in vX.Y.Z