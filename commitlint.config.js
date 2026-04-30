export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'chore', 'docs', 'style', 'refactor', 'test', 'perf']
    ],
    'scope-enum': [
      2,
      'always',
      [
        'backend:config',
        'backend:models',
        'backend:controllers',
        'backend:views',
        'backend:db',
        'backend:docker',
        'backend:github',
        'backend:kamal',
        'backend:bin',
        'backend:support',
        'frontend:config',
        'frontend:entry',
        'frontend:components',
        'frontend:sections',
        'frontend:assets',
        'frontend:content',
        'frontend:types',
        'docs',
        'chore',
        'infra'
      ]
    ],
    'subject-max-length': [2, 'always', 100],
    'subject-case': [2, 'never', ['pascal-case', 'start-case']]
  }
}
