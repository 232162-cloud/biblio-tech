# BIBLIO-TECH

Sistema web (login → préstamos → devoluciones) construido a partir del wireframe de
la Facultad de Ingeniería - EAP Informática y Sistemas. Incluye el repositorio Git
ya armado con la estrategia de ramas y el conflicto que pide la consigna.

## 1. Qué hay en el proyecto

| Archivo | Pantalla / módulo | Rama responsable |
|---|---|---|
| `index.html` + `js/auth.js` | Login (inicializa sesión admin/colaborador) | **Main** |
| `prestamos.html` + `js/lector.js` | Identificación del lector por DNI | **Test** |
| `devoluciones.html` + `js/app.js`, `js/data.js` | Integración, préstamos, devoluciones, mora | **Master** |
| `js/config.js` | Configuración compartida — **archivo usado a propósito para generar el conflicto** entre Main y Test | Master valida |

Para verlo, solo abre `index.html` en el navegador (usuario ya viene precargado:
`jlloclli@unamba.edu.pe` / `1234`).

## 2. Cómo quedó armado el Git (ya ejecutado en este repo)

```
* Master  resuelve conflicto Main vs Test en js/config.js
|\
| * Test   implementa identificación del lector (lector.js)
* | Main   implementa login (auth.js)
|/
* Master  estructura inicial del proyecto
```

Comandos que se corrieron (para que los repliques con tus 2 compañeros reales):

```bash
git init
git checkout -b master
git add -A && git commit -m "Estructura inicial del proyecto"

# Colaborador Main
git checkout -b main
# ...edita js/auth.js y TAMBIÉN una línea de js/config.js...
git commit -am "Main: implementa login"

# Colaborador Test (parte del mismo punto que master, no desde main)
git checkout master
git checkout -b test
# ...edita js/lector.js y la MISMA línea de js/config.js con otro valor...
git commit -am "Test: implementa identificación del lector"

# Master integra
git checkout master
git merge main            # entra limpio
git merge test            # aquí truena el conflicto en js/config.js
```

El conflicto se ve así en `js/config.js`:

```
<<<<<<< HEAD
  version: "0.2.0-main",
=======
  version: "0.2.0-test",
>>>>>>> test
```

## 3. Resolver el conflicto con p4merge (punto 2 y 2.1 de la consigna)

1. Instala Helix P4Merge (gratis): https://www.perforce.com/downloads/visual-merge-tool
2. Configura Git para que lo use como mergetool:
   ```bash
   git config --global merge.tool p4merge
   git config --global mergetool.p4merge.path "C:/Program Files/Perforce/p4merge.exe"
   # en Mac/Linux la ruta cambia, ej: /usr/bin/p4merge
   ```
3. Cuando el merge falle, en vez de editar el archivo a mano corre:
   ```bash
   git mergetool
   ```
   Se abre p4merge con 4 paneles: versión base, versión de Main (izquierda),
   versión de Test (derecha) y el resultado final (abajo). Ahí el **Master**
   elige/combina las líneas y guarda.
4. Cierra p4merge, y confirma la fusión:
   ```bash
   git add js/config.js
   git commit -m "Master: resuelve conflicto entre Main y Test (valida la integración)"
   ```

Este repo ya trae ese commit hecho (`git log --oneline --all --graph` lo muestra),
así que puedes usarlo como referencia de cómo debe quedar tu `config.js` al final.

## 4. Subir a GitHub con tus 3 colaboradores reales

La consigna pide **mínimo 3 colaboradores** y **al menos 5 commits por rama en
cada iteración**, así que esta parte la deben hacer ustedes con sus propias
cuentas de GitHub (yo no tengo acceso a internet ni a tus credenciales desde
aquí, por eso no puedo hacer el `git push` por ti).

```bash
# 1. Crea el repo vacío en github.com (sin README, sin .gitignore)
# 2. Dentro de la carpeta del proyecto:
git remote add origin https://github.com/TU_USUARIO/biblio-tech.git
git branch -M master
git push -u origin master
git push origin main
git push origin test
```

Luego, en GitHub → tu repo → **Settings → Collaborators → Add people**, agrega
a tus 2 compañeros por su usuario de GitHub. Cada uno debe:

```bash
git clone https://github.com/TU_USUARIO/biblio-tech.git
git checkout main   # o test, según su rol
# hacer sus propios commits (mínimo 5 en su rama)
git push origin main
```

## 5. Checklist contra la consigna

- [x] Rama `master` como principal, acepta correcciones (merge de main/test)
- [x] Rama `test` modifica identificación del lector (`js/lector.js`)
- [x] Rama `main` hace el login e inicializa admin/colaborador (`js/auth.js`)
- [x] Conflicto generado a propósito entre `main` y `test` en `js/config.js`
- [ ] Mínimo 3 colaboradores reales en GitHub (pendiente: usa cuentas de tu equipo)
- [ ] Al menos 5 commits por rama por iteración (pendiente: sigue trabajando y commiteando)
- [x] Conflicto resuelto con `git merge`/p4merge, validado por Master
- [ ] Subir todo a GitHub (comandos en la sección 4)
