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