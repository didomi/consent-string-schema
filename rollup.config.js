import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';
import terser from '@rollup/plugin-terser';

const createConfig = (format, dir) => ({
  input: 'src/index.ts',
  output: {
    dir,
    format,
    preserveModules: true,
    preserveModulesRoot: 'src',
    exports: format === 'cjs' ? 'named' : undefined,
  },
  plugins: [
    resolve({
      preferBuiltins: true,
    }),
    commonjs({
      include: 'node_modules/**',
    }),
    json(),
    typescript({
      tsconfig: './tsconfig.json',
      declaration: true,
      declarationDir: dir,
      rootDir: './src',
      outDir: dir,
    }),
    terser(),
  ],
});

export default [
  createConfig('cjs', 'dist/cjs'),
  createConfig('esm', 'dist/esm'),
];
