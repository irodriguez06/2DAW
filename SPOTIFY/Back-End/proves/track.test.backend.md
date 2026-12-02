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

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- Han aparegut tots els tracks disponibles.

**Prova satisfactòria:** Sí.


