# JavaScript/TypeScript API Template

> Copy this file to document each JS/TS API.

## Name
`yourExportName`

## Import
```ts
import { yourExportName } from 'YOUR_PACKAGE_NAME';
// or
import yourExportName from 'YOUR_PACKAGE_NAME/yourExportName';
```

## Description
Briefly describe what this API does and when to use it.

## Signature
```ts
function yourExportName(paramA: TypeA, options?: Options): ReturnType
```

### Parameters
- `paramA`: description
- `options`: description

### Returns
- `ReturnType`: description

### Errors
- Throw conditions and error types

## Examples
```ts
const result = yourExportName('value', { flag: true });
console.log(result);
```

## Notes
- Performance characteristics
- Side effects

## Version History
- Added in vX.Y.Z
- Changed in vX.Y.Z
- Deprecated in vX.Y.Z