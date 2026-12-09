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

## GET — Consultar un country determinat

**Descripció:** Comprovar que l'API retorna el pais determinat.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/countries/04E44A18-721D-414A-98A1-3C9530520E9D
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta conté les dades del country amb aquest identificador.

{
	"success": true,
	"code": 200,
	"data": {
		"id": "04E44A18-721D-414A-98A1-3C9530520E9D",
		"name": "Espanya"
	}
}

## GET — Consultar un country inexistent

**Descripció:** Comprovar que l'API no retorna un country inexistent.

**Comanda utilitzada:**

```bash
curl -i --request GET \
  --url http://localhost:3000/countries/04E44A18-721D-414A-98A1-3C9530520E9E
```

**Resultat esperat:**

- Codi HTTP: `404 Not fOUND`.

{
	"message": "Country not found"
}

**Prova satisfactòria:** Sí.

## POST — Afegir un country amb dades correctes

**Descripció:** Comprovar que l'API crea bé un country amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/countries
```
{
	 "name": "Portugal"
}  

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- El pais s'afegeix correctament a la base de dades.

**Prova satisfactòria:** Sí.

## POST — Afegir un pais amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API dona error quan creo un country en el que hi falten dades.

**Comanda utilitzada:**

```bash
curl -i --request POST \
  --url http://localhost:3000/countries
```
{
	"name": ""
}

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El pais no s'afegeix a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.

## PUT — Editar un country amb dades correctes

**Descripció:** Comprovar que l'API edita bé un country amb dades correctes.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url 
```
 {
	 "name": "Irlanda"
 }

**Resultat esperat:**

- Codi HTTP: `200 Ok`.
- El pais s'edita a la base de dades.

**Prova satisfactòria:** Sí.

## PUT — Editar un country amb dades incorrectes (espai en blanc)

**Descripció:** Comprovar que l'API no permet editar un country amb dades en blanc.

**Comanda utilitzada:**

```bash
curl -i --request PUT \
  --url http://localhost:3000/countries/784405B2-D19A-4C67-88F6-432A602A4671
```

 {
	 "name": ""
 }

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El pais no s'edita a la base de dades.

{
	"message": "Invalid data"
}

**Prova satisfactòria:** Sí.