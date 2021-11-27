First you need to create a DB in PostgreSQL.

POSTGRES_DB
POSTGRES_USER
POSTGRES_PASSWORD
POSTGRES_HOST

are set in \src\database\models\index.ts

Also because of limits of free infura accounts you need to change the address of infura for Ethereum mainnet (ETH_MAIN) and testnet (ETH_TEST) in the .env file.

To start the server, you need to execute the start command.
yarn start:prod or npm run start:prod

The application will be automatically built and launched.

If you need to run it separately, here are the commands:
for start - yarn start or npm run start;
for build - yarn build or npm run build;

Сначала нужно создать базу данных в PostgreSQL.

Параметры Sequelize:
POSTGRES_DB
POSTGRES_USER
POSTGRES_PASSWORD
POSTGRES_HOST

прописаны в файле \src\database\models\index.ts

Также из-за ограничений бесплатного аккаунта инфуры в 100 000 запросов в сутки нужно изменить адрес инфуры для сетей мэйн (ETH_MAIN) и тест (ETH_TEST) эфира в файле .env.

Для запуска сервера необходимо выполнить команду старт.
yarn start:prod or npm run start:prod

Произойдет автоматическое построение приложения и его запуск.

Если необходимо отдельно запустить, вот команды:
for start - yarn start or npm run start;
for build - yarn build or npm run build;
