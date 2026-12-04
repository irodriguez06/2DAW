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