# Contributing to Docs

Thanks for helping keep our documentation comprehensive and accurate.

## Principles
- Document public APIs at the time of implementation
- Provide at least one runnable example per new public API
- Keep examples minimal and focused

## How to Add/Update an API Page
1. Choose the appropriate template in `docs/api/templates/`
2. Create a new file under `docs/api/` (or a subfolder) and fill it out
3. Add examples in `docs/examples/<language>/` and link them from the API page
4. Cross-link from `docs/api/README.md` if needed

## Style Guide
- Prefer active voice and concise sentences
- Use code fences with language tags
- Include parameter tables/bullets and return value descriptions
- Call out breaking changes explicitly

## Reviewing
- Ensure imports and examples are correct and runnable
- Verify that parameters, return types, and error conditions are accurate