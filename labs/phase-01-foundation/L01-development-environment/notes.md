Node.js — v24.12.0
pnpm — 12.31.0
Git — 2.53.0.windows.2
VS Code — 1.151.1 за скриншотом Help → About
Git root — C:/_DEV_/PLAN/full_learn_nextjs
git status показав nothing to commit, working tree clean  
  
«Команди та результати»  
node --version → v24.12.0
pnpm --version → 12.31.0
git --version → git version 2.53.0.windows.2
git rev-parse --show-toplevel → C:/_DEV_/PLAN/full_learn_nextjs
git status → On branch main; nothing to commit, working tree clean  
code --version вивід не збігався з версією у Help → About, де показано VS Code 1.151.1
команда code у цьому середовищі запускає Cursor, а VS Code перевірено окремо.
  
за що відповідає Node.js - дозволяє використовувати js за межами браузера і дає середовище для виконання
що робить pnpm із пакетами та залежностями проєкту - дозволяє встановлювати пакети та кервувати їхніми версіями
для чого потрібен Git - система контролю версій для роботи з проектом
чим відрізняються commit і push - commit зберігає знімок у локальному Git-репозиторії, а push надсилає коміти на remote
чому корисно записувати версії інструментів перед початком навчання - щоб уникнути несподіваних змін  
чистий статус означає, що немає незбережених змін у робочій папці, але сам по собі не підтверджує існування чи push потрібного коміту