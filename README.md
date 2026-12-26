# Padel styrke

Træningsapp på dansk med login, ugentlig streak (tre træninger om ugen), historik og rangliste for et inviteret hold.

- `index.html` er hele appen.
- `config.js` peger på Firebase-projektet. Værdierne er ikke hemmelige.
- `firestore.rules` bestemmer, hvem der må læse og skrive hvad. Ændres den, skal den også indsættes under Firestore, Rules i Firebase.
- `firebase-*-compat.js` er Firebase SDK 13.5.1, uændret.

Den første, der opretter sig, ejer holdet og får invitationskoden.
