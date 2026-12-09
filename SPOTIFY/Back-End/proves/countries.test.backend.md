# Proves de l'endpoint Countries

## GET — Consultar tots els countries

**Descripció:** Comprovar que l'API retorna els paisos disponibles.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/countries
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté la llista de countries.

**Prova satisfactòria:** Sí.