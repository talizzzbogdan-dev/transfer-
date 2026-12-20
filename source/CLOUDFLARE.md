# VANTIER — временный бесплатный хостинг Cloudflare Workers

GitHub — хранение кода и статическое демо. Клиентский сайт и API заявок размещаются вместе на Cloudflare Workers, в одном origin. Домен можно подключить позднее. GitHub Pages не используем для рабочих коммерческих заявок.

## Бесплатное размещение
1. В Cloudflare Workers & Pages создать Worker из этого репозитория. Root directory: `source`. Deploy command: `npx wrangler deploy`. Конфигурация: `source/wrangler.toml`, статические ресурсы: `source/cloudflare/public/`. Использовать Workers Free, не включать платный план.
2. Создать бесплатный Turnstile Managed widget для фактического hostname Worker (например, `vantier-orders.example.workers.dev`, без https и пути). Сохранить публичный site key и secret key.
3. В Settings → Variables and Secrets Worker добавить:
   - `TELEGRAM_BOT_TOKEN` (Secret);
   - `TELEGRAM_CHAT_IDS` (Secret, один или несколько утверждённых личных ID через запятую);
   - `TURNSTILE_SECRET_KEY` (Secret);
   - `TURNSTILE_SITE_KEY` (Text);
   - `TURNSTILE_EXPECTED_HOSTNAME` (Text, точное имя хоста без https).
   Не добавлять реальные секреты в GitHub, код сайта или сообщения.
4. После deployment открыть Worker URL, проверить форму, подтверждение одной фиктивной заявки в Telegram и согласовать с владельцем проекта правила публичной обработки данных. До проверки не передавать публичную форму реальным клиентам.

## Проверки
Из `source/`: `node --test scripts/cloudflare.test.mjs` (моки, не отправляет сообщение). Старую версию Sites можно собрать и тестировать отдельно: `npm run build && npm test`.

Публичный Worker принимает только POST своего origin, проверяет hostname и action Turnstile через Siteverify до обращения к Telegram, ограничивает частоту заявок. Если конфигурация неполна, форма предлагает позвонить или скопировать данные. Региональное ограничение частоты и Turnstile снижают риск спама, но не гарантируют абсолютной защиты. Бесплатный URL workers.dev — временный; для постоянного бизнеса рекомендуется собственный домен. Текущий доступ к ChatGPT Site не меняется.

## Подключение из терминала

После создания виджета Turnstile и двух публичных переменных Worker отправьте боту `/start`, затем из `source/` выполните `python3 scripts/connect-cloudflare.py`. Скрипт проверяет username бота, предлагает выбрать ровно один личный чат и отправляет три секрета в Worker через stdin Wrangler, не записывая их на диск. `keep_vars = true` сохраняет переменные, настроенные через Dashboard, при следующих развёртываниях.
