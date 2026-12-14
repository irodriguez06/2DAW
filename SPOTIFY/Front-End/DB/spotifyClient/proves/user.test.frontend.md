# Proves frontend — Usuari

## 1. Mostrar el reproductor i reproduir un track

**Descripció:** Entrar a la secció d'usuari, obrir el reproductor i prémer el botó `Play` d'un track.

**Comandament i navegació realitzats:**

1. Obrir l'aplicació.
2. Entrar a `User`.
3. Entrar a `Reproductor`.
4. Seleccionar el botó `Play` d'una cançó disponible.

**Resultat esperat:**

- Es mostra la pàgina del reproductor amb el llistat de tracks.
- En prémer `Play`, el títol del track seleccionat apareix al requadre de reproducció.
- Les dades mostrades corresponen a la cançó seleccionada.

**Resultat obtingut:**

- S'ha comprovat que el reproductor es mostra.
- S'ha seleccionat un track i el botó `Play` funciona.
- Apareix el requadre amb la cançó que s'està reproduint.

**Prova satisfactòria:** Sí.

## 2. Like i Dislike

**Descripció:** Seleccionar un track i alternar entre like i dislike diverses vegades.

**Comandament i navegació realitzats:**

1. Entrar al reproductor.
2. Seleccionar un track.
3. Fer clic a la imatge de like.
4. Tornar a fer clic per desactivar el like.
5. Repetir el procés diverses vegades.

**Resultat esperat:**

- Sense like, el comptador és `0` i mostra la imatge sense like.
- Amb like, el comptador és `1` i mostra la imatge amb like.
- Cada canvi modifica exclusivament entre `0` i `1`.

**Resultat obtingut:**

- El botó alterna correctament entre like i dislike.
- El comptador queda sempre en `0` o `1`.
- Les imatges corresponents al like i al dislike es mostren correctament.

**Prova satisfactòria:** Sí.
