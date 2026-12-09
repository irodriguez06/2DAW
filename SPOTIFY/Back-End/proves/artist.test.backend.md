# Proves de l'endpoint Artist

## GET — Consultar tots els artistes

**Descripció:** Comprovar que l'API retorna els artistes disponibles.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/artists
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté la llista de artistes.

**Prova satisfactòria:** Sí.

## GET — Consultar un artist determinat

**Descripció:** Comprovar que l'API retorna l'artista determinat.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/artists/2D63C4F5-4260-4B4F-88FE-9DA2CCBAFD8A
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté les dades de l'artist amb aquest identificador.

{
	"success": true,
	"code": 200,
	"data": {
		"id": "2D63C4F5-4260-4B4F-88FE-9DA2CCBAFD8A",
		"nom": "Melendi",
		"alias": null,
		"pais": "Espanya"
	}
}

**Prova satisfactòria:** Sí.

## GET — Consultar un artist inexistent

**Descripció:** Comprovar que l'API no retorna un track inexistent.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/artists/2D63C4F5-4260-4B4F-88FE-9DA2CCBAFD8B
```

**Resultat esperat:**

- Codi HTTP: `404 Not fOUND`.

{
	"message": "Artist not found"
}

**Prova satisfactòria:** Sí.

## POST — Afegir un artist amb dades correctes

**Descripció:** Comprovar que l'API crea bé un artist amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/artists/new
```

 {
    "nom": "Extremo Duro",
	"alias": "Extremo Duro",
    "pais": "Espanya"
}

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- L'artist s'afegeix correctament a la base de dades.

**Prova satisfactòria:** Sí.

## POST — Afegir un artist amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API dona error quan creo un artist en el que hi falten dades.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/artists/new
```

 {
    "nom": "",
	"alias": "Extremo Duro",
    "pais": "Espanya"
}

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- L'artist no s'afegeix a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## POST — Afegir un artist amb dades incorrectes (country no vàlid)

**Descripció:** Comprovar que l'API dona error quan creo un artist amb un country no vàlid.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/artists/new
```

 {
    "nom": "Marea",
	"alias": "Marea",
    "pais": "Olot"
}

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- L'artist no s'afegeix a la base de dades.

{
	"message": "Country Olot not found"
}

**Prova satisfactòria:** Sí.

## PUT — Editar un artist amb dades correctes

**Descripció:** Comprovar que l'API edita bé un artist amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/artists/
```
{
		"nom": "Extremo Blando",
		"alias": "Extremo Blando",
		"pais": "Espanya"
}

**Resultat esperat:**

- Codi HTTP: `200 Ok`.
- L'artist s'edita a la base de dades.

**Prova satisfactòria:** Sí.

## PUT — Editar un artist amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API no permet editar un artist amb dades en blanc.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/artists/CBD632D5-9163-47A7-A19B-C95B3275B418
```

{
		"id": "CBD632D5-9163-47A7-A19B-C95B3275B418",
		"nom": "",
		"alias": "Extremo Blando",
		"pais": "Espanya"
}

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- L'artist no s'edita a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## PUT — Editar un artist amb dades incorrectes (country no vàlid)

**Descripció:** Comprovar que l'API no permet editar un artist amb dades no vàlides.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/artists/CBD632D5-9163-47A7-A19B-C95B3275B418
```

{
		"id": "CBD632D5-9163-47A7-A19B-C95B3275B418",
		"nom": "Extremo Blando",
		"alias": "Extremo Blando",
		"pais": "Sant Joan les Fonts"
}

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- L'artist no s'edita a la base de dades.

{
	"message": "Country Sant Joan les Fonts not found"
}

**Prova satisfactòria:** Sí.

## DELETE — Intentar eliminar un artist

**Descripció:** Comprovar que es pot eliminar un artist de la base de dades.

**Comanda utilitzada:**

```bash
curl -i --request DELETE \
  --url http://localhost:3000/artists/CBD632D5-9163-47A7-A19B-C95B3275B418
```

**Resultat esperat:**

- Codi HTTP: `204 No body returned for response`.
- L'artista s'elimina correctament.

**Prova satisfactòria:** Sí.

## DELETE — Intentar eliminar un artist que no existeix

**Descripció:** Comprovar que no es pot eliminar un artist de la base de dades si no existeix.

**Comanda utilitzada:**

```bash
curl -i --request DELETE \
  --url http://localhost:3000/artists/CBD632D5-9163-47A7-A19B-C95B3275B419
```

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.

{
	"message": "Artist not found"
}

**Prova satisfactòria:** Sí.