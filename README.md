# Sistema de Gestión de Cine

API REST de la Práctica TAW-251 para administrar salas, géneros, películas, funciones, clientes y boletos. Está construida con NestJS, TypeORM y MySQL, siguiendo una arquitectura por capas.

## Tecnologías

- Node.js y NestJS
- TypeORM
- MySQL con `mysql2`
- `class-validator` y `class-transformer`
- Swagger y Scalar para la documentación de la API

## Requisitos previos

- Node.js 22 o superior
- XAMPP instalado, con MySQL activo
- phpMyAdmin disponible desde XAMPP
- Git

## Instalación

1. Clona el repositorio y entra al directorio del proyecto:

   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd cine-api
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia MySQL desde el panel de XAMPP y abre phpMyAdmin en `http://localhost/phpmyadmin`.

4. En phpMyAdmin, selecciona la pestaña **Importar**, elige `database/cine.sql` y ejecuta la importación. El script crea `cine_db`, sus tablas y datos de prueba.

5. Copia el archivo de ejemplo de variables de entorno:

   ```powershell
   Copy-Item .env.example .env
   ```

   Si usas otra configuración de MySQL, ajusta los valores del archivo `.env`.

## Variables de entorno

Valores incluidos en `.env.example`:

| Variable | Valor inicial | Descripción |
|---|---|---|
| `DB_HOST` | `localhost` | Host del servidor MySQL. |
| `DB_PORT` | `3306` | Puerto de MySQL. |
| `DB_USERNAME` | `root` | Usuario de la base de datos. |
| `DB_PASSWORD` | *(vacío)* | Contraseña del usuario de MySQL. |
| `DB_NAME` | `cine_db` | Nombre de la base de datos. |
| `DB_SYNC` | `false` | Habilita o deshabilita la sincronización del esquema de TypeORM. |
| `PORT` | `3001` | Puerto HTTP de la API. |

## Ejecución

Desde la carpeta del proyecto, ejecuta:

```bash
npm run start:dev
```

La API estará disponible en `http://localhost:3001`.

## Documentación con Scalar

Con la aplicación en ejecución, abre:

<http://localhost:3001/reference>

## Endpoints

| Módulo | Método | Ruta | Descripción |
|---|---|---|---|
| Salas | `GET` | `/salas` | Lista las salas. |
| Salas | `GET` | `/salas/:id` | Obtiene una sala con sus funciones. |
| Salas | `POST` | `/salas` | Crea una sala. |
| Salas | `PATCH` | `/salas/:id` | Actualiza una sala. |
| Salas | `DELETE` | `/salas/:id` | Elimina lógicamente una sala. |
| Géneros | `GET` | `/generos` | Lista los géneros. |
| Géneros | `GET` | `/generos/:id` | Obtiene un género con sus películas. |
| Géneros | `POST` | `/generos` | Crea un género. |
| Géneros | `PATCH` | `/generos/:id` | Actualiza un género. |
| Géneros | `DELETE` | `/generos/:id` | Elimina lógicamente un género. |
| Películas | `GET` | `/peliculas` | Lista las películas con sus géneros. |
| Películas | `GET` | `/peliculas/:id` | Obtiene una película con sus géneros y funciones. |
| Películas | `POST` | `/peliculas` | Crea una película y puede asignarle géneros existentes mediante `idGeneros`. |
| Películas | `PATCH` | `/peliculas/:id` | Actualiza los datos de una película. |
| Películas | `DELETE` | `/peliculas/:id` | Elimina lógicamente una película. |
| Películas | `POST` | `/peliculas/:id/generos` | Asigna géneros existentes a una película. Body: `{"idGeneros":[1,2]}`. |
| Películas | `DELETE` | `/peliculas/:id/generos/:idGenero` | Quita un género de una película. |
| Funciones | `GET` | `/funciones` | Lista las funciones con su sala y película. |
| Funciones | `GET` | `/funciones/:id` | Obtiene una función con su sala, película y boletos. |
| Funciones | `POST` | `/funciones` | Crea una función para una sala y película existentes. |
| Funciones | `PATCH` | `/funciones/:id` | Actualiza fecha, precio, sala o película. |
| Funciones | `DELETE` | `/funciones/:id` | Elimina lógicamente una función. |
| Clientes | `GET` | `/clientes` | Lista los clientes. |
| Clientes | `GET` | `/clientes/:id` | Obtiene un cliente con sus boletos y la función de cada boleto. |
| Clientes | `POST` | `/clientes` | Crea un cliente. |
| Clientes | `PATCH` | `/clientes/:id` | Actualiza los datos de un cliente. |
| Clientes | `DELETE` | `/clientes/:id` | Elimina lógicamente un cliente. |
| Boletos | `GET` | `/boletos` | Lista los boletos. |
| Boletos | `GET` | `/boletos/:id` | Obtiene un boleto con su función y cliente. |
| Boletos | `POST` | `/boletos` | Vende un boleto para una función y cliente existentes. |
| Boletos | `PATCH` | `/boletos/:id` | Actualiza el número de asiento o el precio pagado. |
| Boletos | `DELETE` | `/boletos/:id` | Anula un boleto. |

## Reglas de negocio de los boletos

- Un asiento no se puede vender más de una vez para la misma función.
- El número de asiento debe estar entre `1` y la capacidad de la sala donde se realiza la función.
- Si no se envía `precioPagado` al vender, se utiliza el precio de la función.
- Al actualizar un boleto con `PATCH` se aplican las validaciones correspondientes al cambio realizado.

## Borrado lógico

Los endpoints `DELETE` usan `softDelete`: el registro no se elimina físicamente de la base de datos; se marca con una fecha en `eliminadoEn`.

## Sincronización de la base de datos

Al importar `database/cine.sql`, deja `DB_SYNC=false` para que TypeORM no modifique el esquema ya creado.

Si trabajas con una base de datos vacía, crea primero la base `cine_db` y cambia `DB_SYNC=true`. TypeORM creará las tablas a partir de las entidades, incluida `pelicula_genero`, generada por la relación muchos a muchos entre películas y géneros.

## Estructura del proyecto

```text
.
├── database/
│   └── cine.sql
├── docs/
│   └── enunciado de la práctica (PDF)
├── src/
│   ├── common/
│   ├── salas/
│   ├── generos/
│   ├── peliculas/
│   ├── funciones/
│   ├── clientes/
│   ├── boletos/
│   ├── app.module.ts
│   └── main.ts
├── test/
├── .env.example
├── .gitignore
└── package.json
```

Cada módulo de entidad contiene su controller, service, entity y DTOs. `src/common/` contiene utilidades compartidas, como el transformer para valores decimales.

## Autor

Autor: [completar con mi nombre]
