# Directorio de usuarios: CRUD con API REST (JSONPlaceholder)

Aplicación web en HTML, CSS y JavaScript que consume `https://jsonplaceholder.typicode.com/users`
e implementa las cuatro operaciones del CRUD manipulando el DOM.

| Operación | Método HTTP | URL | Acción en la interfaz |
|-----------|-------------|-----|-----------------------|
| Consultar | GET | `/users` y `/users/{id}` | Cargar usuarios / Buscar por ID |
| Crear | POST | `/users` | Formulario "Crear usuario" |
| Actualizar | PUT | `/users/{id}` | Botón "Editar" y "Guardar cambios" |
| Eliminar | DELETE | `/users/{id}` | Botón "Eliminar" |

## Nota sobre la API simulada
JSONPlaceholder responde correctamente a POST, PUT y DELETE, pero **no guarda los cambios**.
Por eso la pantalla refleja los cambios directamente en las tarjetas.
Los usuarios creados se marcan como "Registro local": como no existen en la API (que siempre
devuelve `id = 11` en un POST), sus ediciones y eliminaciones se hacen solo en pantalla.
Al presionar "Cargar usuarios" se vuelven a pedir los datos originales a la API.

## Enlaces
- Repositorio en GitHub: https://github.com/JavierOlmosP/Programacion-Web
- Imagen en Docker Hub: https://hub.docker.com/r/javierolmos/programacion-web
  (etiqueta `api-dom-crud-1.0`)

## Estructura
```
Programacion-Web/
├── index.html
├── css/
│   └── estilos.css
├── js/
│   └── app.js
├── Dockerfile
└── README.md
```

## Requisitos
- [Git](https://git-scm.com/) para clonar el repositorio.
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) para usar la imagen (debe estar abierto y en ejecución).
- Un navegador moderno (Chrome, Edge o Firefox) y conexión a internet, porque la aplicación consulta la API.

## 1. Descargar el proyecto desde GitHub

**Opción A: clonar el repositorio (recomendada)**
```bash
git clone https://github.com/JavierOlmosP/Programacion-Web.git
cd Programacion-Web
```

**Opción B: descargar un ZIP**
1. Entre a https://github.com/JavierOlmosP/Programacion-Web
2. Presione el botón verde **Code** y elija **Download ZIP**.
3. Descomprima el archivo y abra la carpeta resultante.

Para traer cambios nuevos de un repositorio ya clonado:
```bash
git pull
```

## 2. Ejecutar sin Docker
Abra el archivo `index.html` en el navegador (doble clic), o en VS Code use la extensión Live Server.

## 3. Construir la imagen y ejecutarla con Docker
Desde la carpeta del proyecto (donde está el `Dockerfile`):
```bash
docker build -t api-dom-crud .
docker run -d -p 8080:80 --name api-dom-crud api-dom-crud
```
Abra http://localhost:8080 en el navegador.

Para comprobar que el contenedor está activo:
```bash
docker ps
```

Para detenerlo y eliminarlo:
```bash
docker stop api-dom-crud
docker rm api-dom-crud
```

## 4. Usar la imagen publicada en Docker Hub
No hace falta descargar el código: basta con Docker.

**Descargar la imagen**
```bash
docker pull javierolmos/programacion-web:api-dom-crud-1.0
```

**Crear y ejecutar un contenedor a partir de la imagen**
```bash
docker run -d -p 8080:80 --name api-dom-crud javierolmos/programacion-web:api-dom-crud-1.0
```
Abra http://localhost:8080 en el navegador.

**Detener y eliminar el contenedor**
```bash
docker stop api-dom-crud
docker rm api-dom-crud
```

Si el puerto 8080 está ocupado, use otro, por ejemplo `-p 8081:80`, y abra http://localhost:8081.
Si el nombre `api-dom-crud` ya está en uso, ejecute antes `docker rm -f api-dom-crud`.

## 5. Publicar la imagen en Docker Hub (para el autor)
```bash
docker login
docker build -t api-dom-crud .
docker tag api-dom-crud javierolmos/programacion-web:api-dom-crud-1.0
docker push javierolmos/programacion-web:api-dom-crud-1.0
```
