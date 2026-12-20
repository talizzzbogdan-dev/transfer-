#!/usr/bin/env python3
"""Configure the deployed VANTIER Worker; never log or persist secret values."""
import getpass
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

def telegram(token, method):
    url = 'https://api.telegram.org/bot' + token + '/' + method
    try:
        # Use the official Telegram API; do not print URLs or responses with secrets.
        with urllib.request.urlopen(url, timeout=20) as res:
            data = json.load(res)
        return data.get('result') if data.get('ok') else None
    except Exception:
        return None

def main():
    print('VANTIER — безопасное подключение Telegram к Cloudflare')
    print('Отправь /start боту @vantier_orders_bot прямо сейчас.')
    token = getpass.getpass('Telegram Bot Token (ввод скрыт): ').strip()
    if not re.fullmatch(r'\d{5,}:[\w-]{20,}', token):
        sys.exit('Токен имеет неверный формат.')
    info = telegram(token, 'getMe')
    if not isinstance(info, dict) or info.get('username', '').lower() != 'vantier_orders_bot':
        sys.exit('Не удалось подтвердить, что токен принадлежит @vantier_orders_bot.')
    updates = telegram(token, 'getUpdates')
    if not isinstance(updates, list):
        sys.exit('Не удалось получить обновления. Проверь токен и настройки бота.')
    chats = {}
    for update in updates:
        msg = update.get('message', {})
        chat = msg.get('chat', {})
        cid = chat.get('id')
        if chat.get('type') == 'private' and isinstance(cid, int) and cid > 0:
            chats[cid] = ('@' + chat['username'] if chat.get('username') else str(chat.get('first_name', 'личный чат')))
    if not chats:
        sys.exit('Нет личных чатов. Отправь боту /start и повтори запуск.')
    options = list(chats.items())
    print('Кому будут приходить заявки? Выбери только свой личный чат:')
    for i, (cid, name) in enumerate(options, 1):
        print(f'{i}. {name} (ID заканчивается на {str(cid)[-4:]})')
    choice = input('Номер твоего чата: ').strip()
    if not choice.isdigit() or not 1 <= int(choice) <= len(options):
        sys.exit('Неверный номер. Настройки не изменены.')
    chat_id = str(options[int(choice)-1][0])
    turnstile = getpass.getpass('Turnstile Secret Key (ввод скрыт): ').strip()
    if not re.fullmatch(r'[A-Za-z0-9_-]{20,100}', turnstile):
        sys.exit('Неверный формат ключа Turnstile. Настройки не изменены.')
    if input('Сохранить три секрета в Worker vantier-orders? [y/N]: ').strip().lower() not in ('y','yes','д','да'):
        sys.exit('Отменено. Настройки не изменены.')
    root = Path(__file__).resolve().parents[1]
    result = subprocess.run(
        ['npx', 'wrangler', 'secret', 'bulk', '--name', 'vantier-orders'],
        cwd=root,
        input=json.dumps({'TELEGRAM_BOT_TOKEN': token, 'TELEGRAM_CHAT_IDS': chat_id, 'TURNSTILE_SECRET_KEY': turnstile}),
        text=True,
        check=False,
    )
    if result.returncode:
        sys.exit('Cloudflare не подтвердил загрузку секретов. Проверь вывод выше.')
    print('Готово. Теперь проверь тестовую заявку на сайте.')

if __name__ == '__main__':
    main()
