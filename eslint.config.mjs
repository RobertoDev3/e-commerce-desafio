import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      'react/jsx-props-no-spreading': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/ban-ts-comment': 'warn',
      'react/prop-types': 'off',
      'import/no-duplicates': 'off',
      'react-hooks/exhaustive-deps': 'warn',
      'react/jsx-filename-extension': [1, { extensions: ['.tsx'] }],
      'import/prefer-default-export': 'off',
      'import/no-anonymous-default-export': [
        'warn',
        { allowObject: true, allowArrowFunction: true },
      ],
      semi: ['error'],
      quotes: ['warn', 'single', { avoidEscape: true }],
      'prefer-arrow-callback': ['error'],
      'prefer-template': ['error'],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);

export default eslintConfig;
