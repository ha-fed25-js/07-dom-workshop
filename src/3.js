/* Uppgift 3 - flikar och synlighet
Detta ska du göra:

1. Initialt är grävlingen vald. (CSS-klassen "active") Gör så att bara texten om grävlingen visas.

2. När användaren klickar på de andra flikarna (sparv och lodjur) ska de markeras och deras respektive innehåll ska visas.

3. Ta bort alla li.tab och tab-x-content från HTML-filen. Importera sedan listan från animalFacts. Lägg till tab och content från objekten med hjälp av loopar. (Tips: map.)


Tips:
+ använd element.classList för lägga till, ta bort eller toggla CSS-klasser
+ det finns en CSS-klass i main.css som kan göra element på webbsidan osynliga

*/
// Använd denna till uppgift 2.3
// import { animalFacts } from "./animalFacts.js"

// Kan de här variablerna användas till något?
let selectedId = 'tab-1'
let selectedContentId = 'tab-1-content'

