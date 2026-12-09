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

## GET — Consultar un user determinat

**Descripció:** Comprovar que l'API retorna l'usuari determinat.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/users/B24920DA-3D49-44E1-8596-7B129E6AB61C
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté les dades de l'usuari amb aquest identificador.

{
	"success": true,
	"code": 200,
	"data": {
		"id": "B24920DA-3D49-44E1-8596-7B129E6AB61C",
		"email": "isaac@gmail.com",
		"country": "Espanya"
	}
}

**Prova satisfactòria:** Sí.

## GET — Consultar un usuari inexistent

**Descripció:** Comprovar que l'API no retorna un user inexistent.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/users/B24920DA-3D49-44E1-8596-7B129E6AB61D
```

**Resultat esperat:**

- Codi HTTP: `404 Not fOUND`.

{
	"message": "User not found"
}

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

## POST — Afegir un user amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API dona error quan creo un usuari en el que hi falten dades.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/users
```

{
		"email": "",
		"country": "Espanya"
}

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- L'usuari no s'afegeix a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.


## POST — Afegir un user amb dades incorrectes (country no vàlid)

**Descripció:** Comprovar que l'API dona error quan creo un user amb un country no vàlid.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/users
```

{
		"email": "bernat@gmail.com",
		"country": "Sant Joan les Fonts"
}

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- L'usuari no s'afegeix a la base de dades.

{
	"message": "Country Sant Joan les Fonts not found"
}

**Prova satisfactòria:** Sí.

## PUT — Editar un user amb dades correctes

**Descripció:** Comprovar que l'API edita bé un usuari amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/users/B24920DA-3D49-44E1-8596-7B129E6AB61C
```
 {
    "email": "bernat@gmail.com",
	"country": "Espanya"
 }

**Resultat esperat:**

- Codi HTTP: `200 Ok`.
- L'usuari s'edita a la base de dades.

**Prova satisfactòria:** Sí.

## PUT — Editar un user amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API no permet editar un user amb dades en blanc.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/users/B24920DA-3D49-44E1-8596-7B129E6AB61C
```
 {
    "email": "bernat@gmail.com",
	  "country": ""
 }

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- L'usuari no s'edita a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## PUT — Editar un user amb dades incorrectes (country no vàlid)

**Descripció:** Comprovar que l'API no permet editar un user amb dades no vàlides.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/users/CBD632D5-9163-47A7-A19B-C95B3275B418
```
 {
    "email": "bernat@gmail.com",
	"country": "La Canya"
 }

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- L'usuari no s'edita a la base de dades.

{
	"message": "Country La Canya not found"
}

**Prova satisfactòria:** Sí.

## DELETE — Intentar eliminar un usuari

**Descripció:** Comprovar que es pot eliminar un user de la base de dades.

**Comanda utilitzada:**

```bash
curl -i --request DELETE \
  --url http://localhost:3000/users/B24920DA-3D49-44E1-8596-7B129E6AB61C
```

**Resultat esperat:**

- Codi HTTP: `204 No body returned for response`.
- L'usuari s'elimina correctament.

**Prova satisfactòria:** Sí.

## DELETE — Intentar eliminar un user que no existeix

**Descripció:** Comprovar que no es pot eliminar un usuari de la base de dades si no existeix.

**Comanda utilitzada:**

```bash
curl -i --request DELETE \
  --url http://localhost:3000/users/B24920DA-3D49-44E1-8596-7B129E6AB61R
```

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.

{
	"message": "User not found"
}

**Prova satisfactòria:** Sí.
