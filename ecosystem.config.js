module.exports = {
  apps: [
    {
      name: 'portfolio-mb-tamang',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3003',
      cwd: '/var/www/portfolio-mb-tamang',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'production',
        PORT: 3003
      }
    }
  ]
};
