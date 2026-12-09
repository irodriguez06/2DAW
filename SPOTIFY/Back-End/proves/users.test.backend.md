# Proves de l'endpoint Users

## GET — Consultar tots els usuaris

**Descripció:** Comprovar que l'API retorna els usuaris disponibles.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/users
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté la llista de artistes.

**Prova satisfactòria:** Sí.