# Proves de l'endpoint Playlist

## GET — Consultar totes les playlists

**Descripció:** Comprovar que l'API retorna les playlists disponibles.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/playlists
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté la llista de playlists.

**Prova satisfactòria:** Sí.

## GET — Consultar una playlist determinada

**Descripció:** Comprovar que l'API retorna la playlist determinada.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/playlists/7C5BC527-79B8-40D2-9AC9-6B69A265E61B
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté les dades de la playlist amb aquest identificador.

{
	"success": true,
	"code": 200,
	"data": {
		"id": "7C5BC527-79B8-40D2-9AC9-6B69A265E61B",
		"title": "Favorits",
		"user": "B7D2444B-D8A3-4064-9F88-65C737620547"
	}
}

**Prova satisfactòria:** Sí.

## GET — Consultar una playlist inexistent

**Descripció:** Comprovar que l'API no retorna una playlist inexistent.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/playlists/7C5BC527-79B8-40D2-9AC9-6B69A265E61C
```

**Resultat esperat:**

- Codi HTTP: `404 Not fOUND`.

{
	"message": "Playlist not found"
}

**Prova satisfactòria:** Sí.

## POST — Afegir una playlist amb dades correctes

**Descripció:** Comprovar que l'API crea bé una playlist amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url 
```
 {
    "title": "Per escoltar al cotxe",
	"user": "B7D2444B-D8A3-4064-9F88-65C737620547"
 }

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- La playlist s'afegeix correctament a la base de dades.

**Prova satisfactòria:** Sí.

## POST — Afegir un playlist amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API dona error quan creo una playlist en el que hi falten dades.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url 
```
 {
    "title": "",
	"user": "B7D2444B-D8A3-4064-9F88-65C737620547"
 }

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- La playlist no s'afegeix a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## POST — Afegir un playlist amb dades incorrectes (usuari no existeixx)

**Descripció:** Comprovar que l'API dona error quan creo una playlist en el que l'usuari no existeix.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/playlists
```
 {
    "title": "Prova playlist",
	"user": "B7D2444B-D8A3-4064-9F88-65C737620549"
 }

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- La playlist no s'afegeix a la base de dades.

{
	"message": "User B7D2444B-D8A3-4064-9F88-65C737620549 not found"
}

**Prova satisfactòria:** Sí.

## PUT — Editar una playlist amb dades correctes

**Descripció:** Comprovar que l'API edita bé una playlist amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/playlists/A59B6E6B-8738-452F-A002-48A7C6237A26
```
 {
    "title": "Cançons discoteca",
	"user": "B7D2444B-D8A3-4064-9F88-65C737620547"
 }

**Resultat esperat:**

- Codi HTTP: `200 Ok`.
- La playlist s'edita a la base de dades.

**Prova satisfactòria:** Sí.

## PUT — Editar una playlist amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API no permet editar una playlist amb dades en blanc.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/playlists/A59B6E6B-8738-452F-A002-48A7C6237A26
```

 {
    "title": "",
	  "user": "B7D2444B-D8A3-4064-9F88-65C737620547"
 }

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- La playlist no s'edita a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## PUT — Editar una playlist amb dades incorrectes (usuari no existeix)

**Descripció:** Comprovar que l'API no permet editar una playlist en la qual l'usuari no existeix.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/playlists/A59B6E6B-8738-452F-A002-48A7C6237A26
```

 {
    "title": "Cançons discoteca",
	"user": "B7D2444B-D8A3-4064-9F88-65C737620549"
 }

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- La playlist no s'edita a la base de dades.

{
	"message": "User B7D2444B-D8A3-4064-9F88-65C737620549 not found"
}

**Prova satisfactòria:** Sí.