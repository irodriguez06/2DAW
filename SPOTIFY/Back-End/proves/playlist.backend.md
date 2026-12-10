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

