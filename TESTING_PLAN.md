# Testimisplaan - Nutikas Ostukorv

## Projekti kirjeldus

Projekt on veebipoe ostukorvi rakendus (Shopping Cart App), kus kasutaja saab lisada tooteid ostukorvi, muuta nende kogust, rakendada sooduskoode ja näha reaalajas arvutatavat koondsummat.

## Testimise eesmärk

Eesmärk on kontrollida rakenduse põhifunktsionaalsusi, et veenduda, et:

- Ostukorvi loogika ja matemaatilised arvutused töötavad ootuspäraselt
- UI komponendid ja nupud reageerivad õigesti oleku muutustele
- Sisendi valideerimine ja allahindlused toimivad korrektselt

## Testitavad funktsionaalsused

| Testi nr | Funktsionaalsus                | Miks testida                                                             | Oodatav tulemus                                         |
| -------- | ------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------- |
| 1        | `addToCart` funktsioon         | Kontrollida, et toote lisamisel ostukorvi massiivi suurus suureneb       | Toode lisatakse ostukorvi ja loendur suureneb           |
| 2        | `incrementQuantity` funktsioon | Veenduda, et duikaatridade asemel suurendatakse olemasoleva toote kogust | Toote kogus (quantity) suureneb ühe võrra               |
| 3        | `removeFromCart` funktsioon    | Kontrollida, et toode eemaldatakse ostukorvist täielikult                | Toode kaob ostukorvi nimekirjast                        |
| 4        | `calculateTotal` loogika       | Tagada, et ostukorvi lõppsumma arvutatakse matemaatiliselt õigesti       | Lõppsumma klapib toodete hindade ja koguste korrutisega |
| 5        | `applyDiscountCode` funktsioon | Kontrollida, et kood "ALE20" rakendab korrektselt 20% allahindlust       | Lõppsummat vähendatakse täpselt 20% võrra               |
| 6        | `CheckoutButton` komponent     | Veenduda, et tühja ostukorviga ei saa tellimust vormistada               | Kui ostukorv on tühi, on nupp disabled staatuses        |

## Testimisraamistik

- Kasutatakse **Vitest** + **React Testing Library**
- Testide käivitamiseks: `npm test`

## Testimise sammud

1. Käivita testid käsuga `npm test`
2. Veendu, et kõik 6 testi läbivad edukalt (`PASS`)
3. Tee kuvatõmmis terminalist ja lisa see siia dokumendi alla.
