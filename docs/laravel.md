# Laravel development

## Configuration changes appear to be ignored

From the app root, run `php artisan about --only=environment` and check the environment and cache status. In local development, run `php artisan config:clear` if configuration is cached. Restart long-running local workers so they reload configuration.

Keep environment reads in configuration files. In `config/services.php`, add an entry to the returned array.

```php
'catalog' => ['timeout' => (int) env('CATALOG_TIMEOUT', 5)],
```

Application code can now use `config('services.catalog.timeout')`. Check just that setting in a local Tinker session instead of dumping the full config. After caching, Laravel skips loading the dotenv file on requests and Artisan commands.

## A queued job never runs

- Compare `config('queue.default')` in Tinker with the worker connection. A sync job executes immediately.
- Match the job's queue name to the worker's `--queue` list. Check `php artisan queue:failed` locally before retrying anything.
- With isolated development data, `php artisan queue:work --queue=emails --once` processes at most one job. This can send real messages if external services are configured. Use a fake mail transport first.

[Laravel configuration](https://laravel.com/docs/12.x/configuration) · [Queues](https://laravel.com/docs/12.x/queues)
