/* Uppgift 1
Detta ska du göra:
1. När användaren klickar på knappen "Acceptera alla kakor" ska följande meddelande visas för användaren: "Du valde att acceptera alla kakor.".

2. På samma sätt, när man klickar på knappen "Inga kakor" ska meddelandet "Du valde att neka valfria kakor" visas.

3. När användaren klickar på checkboxen "Inställningar" ska ett meddelande visas, som talar om för användaren om man slog på eller av reglaget. (Whether switched on or off.)

4. Samma sak för "Reklam och sånt"

5. När "Inställningar" eller "Reklam och sånt" är vald ska texten i den stora blå knappen ändras till "Acceptera urval".

6. När man klickar på "Inga kakor" ska de valfria kakornas switchar slås av. När man klickar på "Acceptera" ska de slås på.


Tips:
+ du måste skapa variabler för alla DOM-element du behöver
+ alla element har inte id eller class - lägg till det du behöver för att kunna plocka ut elementet
+ input-element har egenskapen "checked" som kan vara true eller false: input.checked = true
+ skapa fler variabler om du behöver
*/
const messageBox = document.querySelector('#cookie-message-box')
const cbNeccessary = document.querySelector('#cookie-cb-1')
// TODO: skapa fler variabler här...


if( !cbNeccessary ) {
	console.error('Kunde inte hitta DOM-element! Kontrollera att du skrivit rätt CSS-selektor i querySelector.')
}
// -------------------------------------------------

function showMessageToUser(text) {
	messageBox.textContent = text
}

showMessageToUser('Detta är ett test att funktionen fungerar. Denna text har lagts till av JavaScript! Ta bort mig när du är klar.')

/* Tips för övning 1
1. plocka ut button-elementet från webbsidan med querySelector (det är en <a> som ser ut som en button)
2. lägg till en event listener till button-elementet
3. inuti event listener ska du anropa funktionen showMessageToUser
*/


const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});