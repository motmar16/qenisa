module.exports = {
  apps: [
    {
      name: 'qenisa',
      script: 'server/index.js',
      cwd: '/var/www/qenisa',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        HOST: '127.0.0.1',
      },
      instances: 1,
      autorestart: true,
      max_memory_restart: '300M',
      error_file: '/var/log/qenisa/error.log',
      out_file: '/var/log/qenisa/out.log',
      merge_logs: true,
    },
  ],
};
