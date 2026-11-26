import type { UserConfig } from '@commitlint/types';

const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      1,
      'always',
      ['app', 'pages', 'features', 'entities', 'widgets', 'shared', 'seo', 'ci', 'deps', 'content'],
    ],
    'body-max-line-length': [1, 'always', 120],
  },
};

export default config;
