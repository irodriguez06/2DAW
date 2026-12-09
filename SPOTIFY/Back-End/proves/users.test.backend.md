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

## POST — Afegir un user amb dades correctes

**Descripció:** Comprovar que l'API crea bé un user amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/users
```

{
		"email": "isaac@gmail.com",
		"country": "Espanya"
}

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- L'usuari s'afegeix correctament a la base de dades.

**Prova satisfactòria:** Sí.