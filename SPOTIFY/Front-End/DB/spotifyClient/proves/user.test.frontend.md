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

## 3. Stop — Aturar la reproducció

**Descripció:** Reproduir un track i aturar-ne la reproducció simulada amb el botó `Stop`.

**Comandament i navegació realitzats:**

1. Entrar al reproductor.
2. Seleccionar i reproduir un track amb el botó `Play`.
3. Comprovar que apareix el títol a la secció del reproductor.
4. Prémer el botó `Stop`.
5. Comprovar que el títol deixa de mostrar-se i apareix `no song is playing`.

**Resultat esperat:**

- La reproducció simulada s’atura.
- El requadre deixa de mostrar el track seleccionat.
- Desapareix el botó `Stop`.

**Resultat obtingut:**

- El botó `Stop` atura la reproducció simulada.
- El requadre deixa de mostrar el track i mostra `no song is playing`.
- El botó `Stop` desapareix.

**Prova satisfactòria:** Sí.

## 4. Volum — Incrementar i decrementar

**Descripció:** Comprovar que el volum es pot incrementar i decrementar sense superar els límits.

**Comandament i navegació realitzats:**

1. Entrar al reproductor.
2. Comprovar el volum inicial.
3. Prémer el botó `-` fins arribar a `0`.
4. Tornar a prémer `-` i comprovar que no baixa més.
5. Prémer el botó `+` fins arribar a `100`.
6. Tornar a prémer `+` i comprovar que no puja més.

**Resultat esperat:**

- El volum inicial és `50`.
- El volum mínim és `0`.
- El volum màxim és `100`.
- Els botons no permeten superar aquests límits.

**Resultat obtingut:**

- El volum es pot incrementar i decrementar correctament.
- Només varia entre `0` i `100`.
- Els límits mínim i màxim es respecten.

**Prova satisfactòria:** Sí.

## 5. Random — Seleccionar una cançó aleatòria

**Descripció:** Comprovar que el botó Random selecciona una cançó disponible i inicia la reproducció simulada.

**Comandament i navegació realitzats:**

1. Entrar al reproductor.
2. Prémer el botó `Random`.
3. Comprovar que apareix un track al requadre de reproducció.
4. Tornar a prémer `Random` i comprovar que es pot seleccionar un altre track disponible.

**Resultat esperat:**

- Random selecciona una cançó del llistat de tracks disponibles.
- El títol i les dades mostren el mateix track.
- La reproducció simulada comença amb el track seleccionat.

**Resultat obtingut:**

- El botó `Random` selecciona una cançó aleatòria.
- Les dades i el requadre de reproducció corresponen al track seleccionat.

**Prova satisfactòria:** Sí.

## 6. Afegir un track a una playlist

**Descripció:** Comprovar que es pot afegir un track a una playlist existent.

**Comandament i navegació realitzats:**

1. Entrar al reproductor i seleccionar un track.
2. Obrir l'opció per afegir el track a una playlist.
3. Seleccionar una playlist existent.
4. Obrir la playlist i comprovar que el track hi apareix.

**Resultat esperat:**

- El track s'afegeix a la playlist seleccionada.
- El track es mostra dins del contingut de la playlist.

**Resultat obtingut:**

- El track s'ha afegit correctament a la playlist seleccionada.
- El track es mostra dins de la playlist.

**Prova satisfactòria:** Sí.


## 7. Treure un track d'una playlist

**Descripció:** Comprovar que es pot eliminar un track de dins d'una playlist sense eliminar la playlist.

**Comandament i navegació realitzats:**

1. Entrar a la secció de playlists.
2. Obrir una playlist que contingui almenys un track.
3. Seleccionar l'opció per treure un track de la playlist.
4. Comprovar que el track deixa d'aparèixer dins de la playlist.
5. Tornar a obrir la playlist i confirmar que continua existint.

**Resultat esperat:**

- El track seleccionat desapareix del contingut de la playlist.
- La playlist continua existint i no es borra.
- Els altres tracks de la playlist continuen mostrant-se correctament.

## 8. Crear una playlist nova

**Descripció:** Comprovar que es pot crear una playlist nova amb un nom.

**Comandament i navegació realitzats:**

1. Entrar a la secció de playlists.
2. Escriure un nom nou per a la playlist.
3. Prémer el botó `Crear`.
4. Comprovar que apareix la nova playlist al llistat.
5. Obrir-la i confirmar que comença sense tracks.

**Resultat esperat:**

- Es crea la playlist amb el nom indicat.
- La nova playlist apareix al llistat.
- La playlist creada comença buida.

**Resultat obtingut:**

- La playlist nova s'ha creat correctament amb el nom indicat.
- Apareix al llistat i queda disponible sense tracks.

**Prova satisfactòria:** Sí.

## 9. Editar el nom d'una playlist

**Descripció:** Comprovar que es pot modificar el nom d'una playlist existent.

**Comandament i navegació realitzats:**

1. Entrar a la secció de playlists.
2. Seleccionar una playlist i prémer `Editar`.
3. Canviar el nom i confirmar el canvi.
4. Comprovar que el nou nom apareix al llistat.
5. Obrir la playlist i confirmar que continua existent i conserva el seu contingut.

**Resultat esperat:**

- La playlist mostra el nou nom al llistat.
- La playlist continua existent.
- El contingut de la playlist es conserva després d'editar el nom.

**Resultat obtingut:**

- El nom de la playlist s'ha editat correctament.
- La playlist continua existent amb el nou nom i conserva el seu contingut.

**Prova satisfactòria:** Sí.

## 10. Eliminar una playlist

**Descripció:** Comprovar que es pot eliminar una playlist existent.

**Comandament i navegació realitzats:**

1. Entrar a la secció de playlists.
2. Seleccionar una playlist i prémer `Eliminar`.
3. Confirmar l'eliminació.
4. Comprovar que la playlist desapareix del llistat.

**Resultat esperat:**

- La playlist seleccionada s'elimina.
- La playlist deixa de mostrar-se al llistat.

**Resultat obtingut:**

- La playlist seleccionada s'ha eliminat correctament.
- Ja no apareix al llistat.

**Prova satisfactòria:** Sí.

## 11. Mostrar historial i playlists al Perfil

**Descripció:** Comprovar que el Perfil mostra l'historial de reproduccions i les playlists de l'usuari.

**Comandament i navegació realitzats:**

1. Entrar a `Perfil`.
2. Comprovar que es mostra l'historial de reproduccions.
3. Comprovar que les playlists de l'usuari apareixen a la secció corresponent.
4. Obrir una playlist i comprovar que mostra el seu contingut.

**Resultat esperat:**

- El Perfil mostra l'historial de reproduccions.
- Les playlists associades a l'usuari apareixen al Perfil.
- En obrir una playlist, se'n mostra el contingut.

**Resultat obtingut:**

- El Perfil mostra l'historial i les playlists de l'usuari.
- Una playlist oberta mostra el seu contingut.

**Prova satisfactòria:** Sí.

## 12. Historial: l'última reproducció apareix primer

**Descripció:** Comprovar que una reproducció nova apareix al principi de l'historial del Perfil.

**Comandament i navegació realitzats:**

1. Entrar al reproductor.
2. Reproduir un track diferent de l'últim reproduït anteriorment.
3. Entrar a `Perfil`.
4. Comprovar que la reproducció nova apareix a la part superior de l'historial.

**Resultat esperat:**

- L'historial mostra primer la reproducció més recent.
- El track reproduït apareix a la part superior.

**Resultat obtingut:**

- La reproducció nova apareix a la part superior de l'historial.

**Prova satisfactòria:** Sí.

## 13. Navegació entre seccions d'usuari

**Descripció:** Comprovar que es pot navegar entre les seccions d'usuari sense perdre l'accés a les pàgines.

**Comandament i navegació realitzats:**

1. Entrar a `User`.
2. Navegar a `Reproductor`, `Playlists` i `Perfil`.
3. Tornar a navegar entre aquestes seccions diverses vegades.
4. Comprovar que cada pàgina es mostra correctament.

**Resultat esperat:**

- La navegació entre les seccions d'usuari funciona.
- Cada pàgina mostra el contingut corresponent.

**Resultat obtingut:**

- La navegació entre `Reproductor`, `Playlists` i `Perfil` funciona correctament.
- Les pàgines es mostren sense perdre'n l'accés.

**Prova satisfactòria:** Sí.



