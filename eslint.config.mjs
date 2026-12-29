import js from '@eslint/js';
import ts from 'typescript-eslint';
import hooks from 'eslint-plugin-react-hooks';

export default [
  { ignores: ['**/dist/**', '**/node_modules/**', 'target/**', '**/gen/**', 'playwright-report/**', 'test-results/**', '.local/**'] },
  { files: ['**/*.{ts,tsx}'], rules: js.configs.recommended.rules },
  ...ts.configs.recommended,
  { files: ['**/*.tsx'], plugins: { 'react-hooks': hooks }, rules: {
    'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'error',
  } },
];
