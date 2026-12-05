// Shared AEGIS lint config. Rules are warnings on purpose: the goal is to make
// problems visible without turning CI red on code that predates the linter.
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['node_modules/**', '.next/**', 'dist/**', 'coverage/**', 'api/**'] },
  ...tseslint.configs.recommended.map((c) => ({
    ...c,
    rules: Object.fromEntries(Object.keys(c.rules ?? {}).map((k) => [k, 'warn'])),
  })),
  { rules: { 'no-console': 'off', '@typescript-eslint/no-explicit-any': 'warn' } },
);
