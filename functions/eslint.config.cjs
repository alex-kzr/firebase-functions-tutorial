const js = require('@eslint/js');
const promise = require('eslint-plugin-promise');

module.exports = [
    js.configs.recommended,
    {
        files: ['**/*.js'],
        languageOptions: { ecmaVersion: 2022, sourceType: 'commonjs' },
        plugins: { promise },
        rules: {
            'no-unused-vars': 'off',
            'no-undef': 'off',
            'no-template-curly-in-string': 'warn',
            'consistent-return': 'warn',
            'array-callback-return': 'warn',
            eqeqeq: 'error',
            'no-alert': 'error',
            'no-caller': 'error',
            'no-eq-null': 'error',
            'no-eval': 'error',
            'no-extend-native': 'warn',
            'no-extra-bind': 'warn',
            'no-implicit-coercion': 'warn',
            'no-loop-func': 'warn',
            'no-new-func': 'error',
            'no-new-wrappers': 'warn',
            'no-throw-literal': 'error',
            'prefer-promise-reject-errors': 'error',
            'for-direction': 'error',
            'getter-return': 'error',
            'no-await-in-loop': 'error',
            'no-compare-neg-zero': 'error',
            'no-shadow-restricted-names': 'error',
            'no-path-concat': 'warn',
            'prefer-arrow-callback': 'warn',
            'promise/always-return': 'error',
            'promise/catch-or-return': 'error',
            'promise/no-nesting': 'warn'
        }
    }
];
