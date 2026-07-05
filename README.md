# Polygons App

Тестовое приложение для работы с графическими полигонами

Проект состоит из:
- Backend Main - основной API на Django REST Framework
- Backend Checker - сервис проверки пересечений полигонов
- PostgreSQL/PostGIS - бд для хранения геометрий
- Frontend - React и MapLibre
- pgAdmin - интерфейс для просмотра бд

## Технологии

Backend:

- Python
- Django
- Django REST Framework
- GeoDjango
- PostgreSQL/PostGIS
- Simple JWT
- drf-spectacular / Swagger

Frontend:

- React
- Vite
- MapLibre GL JS

Infastructure:

- Docker
- pgAdmin

## Возможности

### Backend Main

- создание полигонов
- просмотр списка полигонов
- просмотр одного полигона
- редактирование полигона
- удаление полигона
- сохранение отклонённых полигонов
- проверка дубликатов в основной и отклонённой таблице
- JWT-авторизация
- роли admin/user
- Swagger-документация

### Backend Checker

- принимает полигон от Backend Main
- проверяет пересечение с уже сохранёнными полигонами
- возвращает спсиок пересечений
- работает как отдельный сервис

### Frontend

- регистрация
- вход
- выход
- автообновление access token через refresh token
- форма добавления полигона через координаты точек
- автоматическая сборка WKT POLYGON
- таблица сохранённых полигонов
- таблица отклонённых полигонов
- удаление полигонов
- редактирование полигонов
- поиск полигона по названию
- отображение выбранного полигона на карте MapLibre
- снятие выделения полигона
- всплывающие уведомления
- разгарничение действий по ролям

## Роли

### user

Обычный пользователь может:

- смотреть полигоны
- смотреть отклонённые полигоны
- добавлять новые полигоны
- выбирать полигон на карте

Не может:

- редактировать полигоны
- удалять полигоны
- удалять отклонённые полигоны

### admin

Администратор может:

- смотреть полигоны
- добавлять полигоны
- редактировать полигоны
- удалять полигоны
- удалять отклонённые полигоны

## Запуск проекта

Из корня проекта выполнить:

```bash
docker compose up --build
```

### После запуска будут доступны:

Frontend:

http://localhost:5173

Backend Main:

http://localhost:8000

Backend Checker:

http://localhost:8001

pgAdmin:

http://localhost:5050

Swagger Backend Main:

http://localhost:8000/api/docs

Swagget Backend Checker:

http://localhost:8001/api/docs

## pgAdmin

### Данные для входа:

```
Email: admin@example.com
Password: admin
```

### Подключение к PostgreSQL внутри pgAdmin:

```
Host: db
Port: 5432
Database: polygons_db
Username: polygons_user
Password: polygons_password
```

### Основные таблицы:

```
polygons_polygon
polygons_rejectedpolygon
```

## Примеры полигонов

### Корректный полигон:

POLYGON((30 60, 31 60, 31 61, 30 60))

### Другой корректный полигон:

POLYGON((40 60, 41 60, 41 61, 40 60))

### Пересекающийся полигон:

POLYGON((30.5 60.2, 31.5 60.2, 31.5 61.2, 30.5 60.2))

### Полигон с пересечением антимеридиана:

POLYGON((174.19921875 69.34933863, 204.9609375 69.34933863, 205.48828125 62.10388252, 173.671875 62.18601385, 174.19921875 69.34933863))

## API

### Auth

```
POST /api/auth/register/
POST /api/auth/login/
POST /api/auth/refresh/
GET /api/auth/me/
```

### Polygons

```
GET /api/polygons/
POST /api/polygons/
GET /api/polygons/{id}/
PATCH /api/polygons/{id}/
DELETE /api/polygons/{id}/
```

### Rejected polygons

```
GET /api/rejected-polygons/
GET /api/rejected-polygons/{id}/
DELETE /api/rejected-polygons/{id}/
```

### Checker service

```
POST /api/check-intersections/
```

## Логика проверки полигона

1. Пользователь отправляет полигон через frontend
2. Backend Main валидирует формат полигона
3. Backend Main проверяет, нет ли уже такого полигона в основной таблице
4. Backend Main проверяет, нет ли такого полигона в отклонённой таблице
5. Backend Main отправляет полигон в Backend Checker
6. Backend Checker проверяет пересечения с существующими полигонами
7. Если пересечений нет - полигон сохраняется в основную таблицу
8. Если пересечния есть - полигон сохраняется в отклонённую таблицу вместе с координатами пересечения

## Авторизация

### Frontend хранит JWT-токены в localStorage:

```
accessToken
refreshToken
```
При истечении access token frontend автоматически использует refresh token и повторяет исходный запрос.