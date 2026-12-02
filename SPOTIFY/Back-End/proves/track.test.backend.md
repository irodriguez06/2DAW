# Proves de l'endpoint Tracks

## GET — Consultar tots els tracks

**Descripció:** Comprovar que l'API retorna els tracks disponibles.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/tracks
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté la llista de tracks.

**Prova satisfactòria:** Sí.

## GET — Consultar un track determinat

**Descripció:** Comprovar que l'API retorna el track determinat.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/tracks/6AAC90D9-6744-41D9-BB0E-4D39447A9651
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté les dades del track amb aquest identificador.

**Resultat obtingut:**

- Codi HTTP: `500 Internal Server Error`.
- Missatge: `The multi-part identifier "Track.id" could not be bound.`
- La consulta utilitza l'àlies `t` per a la taula `Track`, però després intenta filtrar amb `Track.id`.

**Prova satisfactòria:** No. Cal corregir la consulta i repetir la prova.

**Després de repetir la prova:** Ara sí que va bé, retorna:
- Codi HTTP: `200 Ok`.

{
	"success": true,
	"code": 200,
	"data": {
		"id": "6AAC90D9-6744-41D9-BB0E-4D39447A9651",
		"title": "Vino tinto",
		"artist_id": "955F06B2-023D-4B18-9E15-80F28B4F9B23",
		"duration": 120,
		"artist": "Estopa"
	}
}

## GET — Consultar un track inexistent

**Descripció:** Comprovar que l'API no retorna un track inexistent.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/tracks/E8E91800-3EB8-4A94-B51A-6E52E471AE8F
```

**Resultat esperat:**

- Codi HTTP: `404 Not fOUND`.

{
	"message": "Track not found"
}

**Prova satisfactòria:** Sí.

## POST — Afegir un track amb dades correctes

**Descripció:** Comprovar que l'API crea bé un track amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/tracks/new
```

{
    "title": "Por la raja de tu falda",
	 	"artist": "955F06B2-023D-4B18-9E15-80F28B4F9B23",
	 	"duration": 120
 }

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- El track s'afegeix correctament a la base de dades.

**Prova satisfactòria:** Sí.

## POST — Afegir un track amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API dona error quan creo un track en el que hi falten dades.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/tracks/new
```

{
    "title": "",
	 	"artist": "955F06B2-023D-4B18-9E15-80F28B4F9B23",
	 	"duration": 120
 }

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El track no s'afegeix a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## POST — Afegir un track amb dades incorrectes (artist_ID no vàlid)

**Descripció:** Comprovar que l'API dona error quan creo un track que té dades incorrectes.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/tracks/new
```

{
    "title": "Por la raja de tu falda",
	 	"artist": "TextQueNoEsUnID",
	 	"duration": 120
 }

**Resultat esperat:**

- Codi HTTP: `500 Internal Server Error`.
- El track no s'afegeix a la base de dades.

RequestError: Validation failed for parameter 'artist_id'.

**Prova satisfactòria:** Sí.

## PUT — Editar un track amb dades correctes

**Descripció:** Comprovar que l'API edita bé un track amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/tracks/6AAC90D9-6744-41D9-BB0E-4D39447A9651
```

{
		"id": "6AAC90D9-6744-41D9-BB0E-4D39447A9651",
		"title": "Vino tinto",
		"artist": "955F06B2-023D-4B18-9E15-80F28B4F9B23",
		"duration": 120
}

**Resultat esperat:**

- Codi HTTP: `200 Ok`.
- El track s'edita a la base de dades.

**Prova satisfactòria:** Sí.

## PUT — Editar un track amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API no permet editar un track amb dades en blanc.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/tracks/6AAC90D9-6744-41D9-BB0E-4D39447A9651
```

{
		"id": "6AAC90D9-6744-41D9-BB0E-4D39447A9651",
		"title": "",
		"artist": "955F06B2-023D-4B18-9E15-80F28B4F9B23",
		"duration": 120
}

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El track no s'edita a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## PUT — Editar un track amb dades incorrectes (dades no vàlides)

**Descripció:** Comprovar que l'API no permet editar un track amb dades no vàlides.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/tracks/6AAC90D9-6744-41D9-BB0E-4D39447A9651
```

{
		"id": "6AAC90D9-6744-41D9-BB0E-4D39447A9651",
		"title": "Vino tinto",
		"artist": "955F06B2-023D-4B18-9E15-80F28B4F9B23",
		"duration": 0
}

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El track no s'edita a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## DELETE — Intentar eliminar un track amb likes associats

**Descripció:** Comprovar què passa quan s'intenta eliminar un track que té likes associats.

**Comanda utilitzada:**

```bash
curl -i --request DELETE \
  --url http://localhost:3000/tracks/6AAC90D9-6744-41D9-BB0E-4D39447A9651
```

**Resultat esperat:**

- Codi HTTP: `204 No body returned for response`.
- El track s'elimina correctament.

**Resultat obtingut:**

- Codi HTTP: `500 Internal Server Error`.
- El track no s'elimina perquè hi ha registres relacionats a `dbo.Likes`.
- Missatge: `The DELETE statement conflicted with the REFERENCE constraint "FK_Likes_Track".`

**Prova satisfactòria:** No.

## DELETE — Intentar eliminar un track sense likes associats

**Descripció:** Comprovar que es pot eliminar un track de la base de dades.

**Comanda utilitzada:**

```bash
curl -i --request DELETE \
  --url http://localhost:3000/tracks/E8E91800-3EB8-4A94-B51A-6E52E471AE8F
```

**Resultat esperat:**

- Codi HTTP: `204 No body returned for response`.
- El track s'elimina correctament.

**Prova satisfactòria:** Sí.

## DELETE — Intentar eliminar un track que no existeix

**Descripció:** Comprovar que no es pot eliminar un track de la base de dades si no existeix.

**Comanda utilitzada:**

```bash
curl -i --request DELETE \
  --url http://localhost:3000/tracks/E8E91800-3EB8-4A94-B51A-6E52E471AE8F
```

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.

{
	"message": "Track not found"
}

**Prova satisfactòria:** Sí.