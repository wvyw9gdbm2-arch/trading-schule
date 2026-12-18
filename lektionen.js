/* Lektionen und Lexikon */
const K=[
 {
  "n": "Aktien von null an",
  "i": "Was eine Aktie ist, warum es sie gibt und wie du damit Geld gewinnst oder verlierst.",
  "l": [
   {
    "id": "aktie",
    "old": 0,
    "t": "Was dir mit einer Aktie gehört",
    "g": [
     "anteil",
     "pllong"
    ],
    "more": "<h3>Ein Beispiel von Anfang bis Ende</h3><p>Stell dir eine Pizzeria vor, die in 100 gleiche Teile zerlegt ist. Du kaufst ein Teil für 50 €. Damit ist die ganze Pizzeria rechnerisch 5.000 € wert. Läuft der Laden besser, wollen mehr Leute ein Teil haben und zahlen vielleicht 70 €. Verkaufst du, hast du 20 € Gewinn gemacht. Schließt der Laden, ist dein Teil fast nichts mehr wert.</p><p>Genau so funktioniert eine Aktie, nur sind es Millionen Teile und der Preis ändert sich im Sekundentakt. Den Wert aller Aktien zusammen nennt man Marktkapitalisierung.</p><h3>Was du nicht bekommst</h3><p>Du darfst nicht in die Fabrik gehen und dir etwas mitnehmen, und du haftest auch nicht für die Schulden der Firma. Du hast ein Recht auf deinen Anteil am Gewinn, aber nur, wenn die Hauptversammlung eine Ausschüttung beschließt.</p>",
    "T": [
     "Mit einer Aktie gehört dir ein kleiner Anteil am Unternehmen.",
     "Aktionäre haften nicht mit ihrem Privatvermögen für Schulden der Firma.",
     "Die Marktkapitalisierung ist Kurs mal Anzahl der Aktien."
    ],
    "F": [
     "Mit einer Aktie leihst du der Firma Geld und bekommst es sicher zurück.",
     "Eine Aktie kann nie auf null fallen.",
     "Ein niedriger Aktienkurs bedeutet immer, dass die Firma klein ist."
    ],
    "x": "<p>Eine Aktie ist ein kleiner Anteil an einem Unternehmen. Gibt es eine Million Aktien und du hast zehn, gehört dir ein Hunderttausendstel der Firma. Meist bekommst du damit ein Stimmrecht und einen Anteil am Gewinn, falls eine Dividende gezahlt wird.</p><p>Geld verdienen kannst du auf zwei Wegen: Der Kurs steigt und du verkaufst teurer, oder die Firma schüttet Dividende aus. Beides ist nicht garantiert. Geht die Firma pleite, werden zuerst die Gläubiger bezahlt. Für Aktionäre bleibt dann oft nichts.</p>",
    "k": "Mit einer normalen Aktie kannst du höchstens deinen Einsatz verlieren, aber den auch ganz.",
    "q": [
     [
      "Eine Firma geht pleite. Wer wird zuerst bezahlt?",
      [
       "Die Aktionäre",
       "Die Gläubiger, zum Beispiel Banken",
       "Alle gleichzeitig"
      ],
      1,
      "Aktionäre sind Miteigentümer und stehen ganz hinten in der Reihe."
     ],
     [
      "Du kaufst Aktien für 200 €, ohne Hebel. Wie viel kannst du höchstens verlieren?",
      [
       "100 €",
       "200 €",
       "Unbegrenzt viel"
      ],
      1,
      "Der Kurs kann auf null fallen, aber nicht darunter."
     ]
    ],
    "v": [
     "_mcv_8jMMac",
     "Aktien einfach erklärt in 5 Minuten!",
     "Finanzfluss"
    ]
   },
   {
    "id": "ipo",
    "t": "Warum Firmen an die Börse gehen",
    "g": [
     "marktcap",
     "pct"
    ],
    "v": [
     "r9G-OENi468",
     "Börsengang (IPO) erklärt: Das passiert in der Bilanz",
     "YouTube, etwas fortgeschritten"
    ],
    "x": "<p>Eine Firma braucht Geld, um zu wachsen: für neue Werke, Läden oder Forschung. Sie kann einen Kredit aufnehmen, den sie mit Zinsen zurückzahlen muss. Oder sie verkauft Anteile an sich selbst. Das Geld muss sie nicht zurückzahlen, dafür gehört sie danach auch anderen.</p><p>Der erste Verkauf von Aktien an alle heißt Börsengang, englisch IPO. Dieses Geld bekommt die Firma, oder es geht an frühere Eigentümer, die ihre Anteile verkaufen. Lies deshalb immer nach, wer beim Börsengang kassiert.</p><h3>Erster und zweiter Markt</h3><p>Nach dem Börsengang handeln die Anleger untereinander. Kaufst du heute eine Aktie, geht dein Geld an einen anderen Anleger und nicht an die Firma. Die Firma hat trotzdem etwas von einem hohen Kurs: Sie kann neue Aktien teurer ausgeben und andere Firmen damit bezahlen.</p><h3>Vorsicht am ersten Tag</h3><p>Rund um einen Börsengang gibt es viel Werbung und wenig Kursgeschichte. Der Kurs kann am ersten Tag stark steigen und danach monatelang fallen. Altaktionäre dürfen oft erst nach einer Sperrfrist verkaufen. Läuft sie ab, kommen manchmal viele Aktien auf einmal auf den Markt.</p>",
    "k": "Beim Börsengang bekommt die Firma oder ein Alteigentümer das Geld. Danach handeln nur noch die Anleger untereinander.",
    "T": [
     "Beim Börsengang werden Aktien zum ersten Mal öffentlich angeboten.",
     "Nach dem Börsengang geht dein Kaufpreis an einen anderen Anleger.",
     "Nach Ablauf einer Sperrfrist können Alteigentümer ihre Aktien verkaufen."
    ],
    "F": [
     "Bei jedem Aktienkauf bekommt die Firma dein Geld.",
     "Geld aus einem Börsengang muss die Firma mit Zinsen zurückzahlen.",
     "Aktien steigen nach einem Börsengang immer."
    ]
   },
   {
    "id": "kurs",
    "old": 1,
    "t": "Wie ein Kurs entsteht",
    "g": [
     "spread",
     "pct"
    ],
    "more": "<h3>Ein Orderbuch lesen</h3><p>Ein vereinfachtes Orderbuch sieht so aus: Auf der Käuferseite stehen 100 Stück zu 39,98 € und 300 Stück zu 39,95 €. Auf der Verkäuferseite stehen 80 Stück zu 40,02 € und 200 Stück zu 40,10 €.</p><p>Willst du sofort 150 Stück kaufen, bekommst du 80 zu 40,02 € und 70 zu 40,10 €. Dein Durchschnitt liegt bei rund 40,06 €. Dass du schlechter kaufst als zum ersten angezeigten Preis, nennt man Slippage.</p><h3>Wer sorgt für Angebote?</h3><p>Market Maker stellen ständig Kauf- und Verkaufspreise. Sie verdienen am Spread. Wird es turbulent, ziehen sie sich zurück oder machen den Spread breiter. Genau dann wird Handeln teuer.</p>",
    "T": [
     "Der Spread ist der Abstand zwischen Geld- und Briefkurs.",
     "In unruhigen Märkten wird der Spread oft breiter.",
     "Große Orders können mehrere Preisstufen im Orderbuch verbrauchen."
    ],
    "F": [
     "Die Firma legt den Börsenkurs ihrer Aktie selbst fest.",
     "Wer sofort kauft, bekommt den Geldkurs.",
     "Gute Nachrichten lassen den Kurs immer steigen."
    ],
    "x": "<p>An der Börse stehen Kaufangebote und Verkaufsangebote in einer Liste, dem Orderbuch. Der höchste Preis, den ein Käufer bietet, heißt Geldkurs. Der niedrigste Preis, den ein Verkäufer verlangt, heißt Briefkurs. Gehandelt wird, wenn sich beide treffen.</p><p><b>Beispiel:</b> Geld 39,98 €, Brief 40,02 €. Kaufst du sofort, zahlst du 40,02 €. Verkaufst du sofort wieder, bekommst du 39,98 €. Die 4 Cent dazwischen heißen Spread.</p><p>Kurse bewegen sich, wenn sich Erwartungen ändern. Deshalb kann eine Aktie trotz guter Zahlen fallen: Der Markt hatte noch bessere erwartet.</p>",
    "k": "Der Spread ist bei großen Aktien zu Haupthandelszeiten meist klein. Bei exotischen Werten und spätabends kann er teuer werden.",
    "q": [
     [
      "Geld 19,90 €, Brief 20,10 €. Was zahlst du, wenn du sofort kaufst?",
      [
       "19,90 €",
       "20,00 €",
       "20,10 €"
      ],
      2,
      "Käufer zahlen den Briefkurs, also den Preis des günstigsten Verkäufers."
     ],
     [
      "Eine Firma meldet Rekordgewinn und der Kurs fällt. Was ist eine plausible Erklärung?",
      [
       "Der Markt hatte mehr erwartet",
       "Das ist unmöglich",
       "Die Börse hat einen Fehler gemacht"
      ],
      0,
      "Im Kurs steckt schon, was die meisten erwarten. Bewegung entsteht durch die Abweichung davon."
     ]
    ],
    "v": [
     "TBRhvxEMu4U",
     "Börse für Anfänger erklärt! Börse, Börsengang & Aktienkurs verstehen",
     "Finanzfluss"
    ]
   },
   {
    "id": "divi",
    "t": "Dividende, Split und Rückkauf",
    "g": [
     "divi",
     "split"
    ],
    "v": [
     "yiCSE6d66Sw",
     "Was sind Dividenden? Aktien Dividende einfach erklärt!",
     "Finanzfluss"
    ],
    "x": "<p>Macht eine Firma Gewinn, kann sie ihn behalten oder verteilen. Die Ausschüttung an die Aktionäre heißt Dividende. In Deutschland wird sie meist einmal im Jahr gezahlt, in den USA oft viermal.</p><p><b>Beispiel:</b> Kurs 50 €, Dividende 2 €. Die Dividendenrendite ist 2 ÷ 50 = 4 %.</p><h3>Kein geschenktes Geld</h3><p>Am Ex-Tag wird die Aktie ohne Dividende gehandelt. Der Kurs fällt dann rechnerisch um etwa diesen Betrag, denn das Geld hat die Firma verlassen. Kurz vorher kaufen und danach verkaufen bringt deshalb nichts.</p><p>Eine sehr hohe Rendite ist oft ein Warnsignal. Fällt der Kurs von 50 € auf 20 €, steigt die Rendite rechnerisch auf 10 %. Häufig wird die Dividende danach gekürzt.</p><h3>Aktiensplit</h3><p>Bei einem Split 1 zu 4 werden aus einer Aktie zu 400 € vier Aktien zu 100 €. Du besitzt genauso viel wie vorher. Das ist wie ein Kuchen, der in mehr Stücke geschnitten wird. Ein Reverse Split fasst Aktien zusammen und ist oft ein Zeichen, dass der Kurs stark gefallen ist.</p><h3>Aktienrückkauf</h3><p>Die Firma kauft eigene Aktien und zieht sie ein. Der Gewinn verteilt sich auf weniger Aktien, dein Anteil wächst also leicht.</p>",
    "k": "Dividende und Split machen dich am Tag selbst nicht reicher. Entscheidend ist, was die Firma verdient.",
    "T": [
     "Am Ex-Tag fällt der Kurs rechnerisch etwa um die Dividende.",
     "Bei einem Aktiensplit bleibt der Gesamtwert deines Anteils gleich.",
     "Eine ungewöhnlich hohe Dividendenrendite kann ein Warnsignal sein."
    ],
    "F": [
     "Nach einem Split 1 zu 4 bist du viermal so reich.",
     "Dividenden sind gesetzlich garantiert.",
     "Wer kurz vor dem Ex-Tag kauft, macht sicheren Gewinn."
    ]
   },
   {
    "id": "etf",
    "old": 2,
    "t": "ETFs: viele Aktien auf einmal",
    "g": [
     "zins",
     "pct"
    ],
    "more": "<h3>Worauf du bei einem ETF schaust</h3><p><b>Index:</b> Was ist wirklich drin? Ein „Welt-ETF“ besteht oft zu einem großen Teil aus US-Firmen. <b>Kosten:</b> Die laufenden Kosten heißen TER und liegen bei breiten ETFs oft unter 0,3 % im Jahr. <b>Größe:</b> Sehr kleine ETFs werden manchmal geschlossen. <b>Ausschüttung:</b> Manche ETFs zahlen Dividenden aus, andere legen sie wieder an (thesaurierend).</p><h3>Hebel-ETFs sind etwas anderes</h3><p>Ein ETF mit zweifachem Hebel verdoppelt die Bewegung eines Tages, nicht die eines Jahres. Fällt der Index um 10 % und steigt dann um 11,1 %, steht er wieder bei null. Der Hebel-ETF verliert erst 20 % und gewinnt dann 22,2 %. Er steht bei rund −2,2 %. In unruhigen Seitwärtsphasen verliert er also, obwohl sich der Index kaum bewegt.</p>",
    "T": [
     "Ein breiter ETF verteilt dein Geld auf viele Firmen.",
     "Die laufenden Kosten eines ETF heißen TER.",
     "Ein Hebel-ETF kann in Seitwärtsphasen verlieren, obwohl der Index am Ende gleich steht."
    ],
    "F": [
     "Ein Welt-ETF kann nicht fallen.",
     "Ein ETF mit zweifachem Hebel bringt im Jahr immer genau das Doppelte des Index.",
     "Bei einem ETF wählst du jede Aktie einzeln aus."
    ],
    "x": "<p>Ein ETF ist ein Fonds, der an der Börse gehandelt wird und meist einen Index nachbildet, etwa den DAX oder einen Weltindex. Mit einem Anteil bist du an allen enthaltenen Firmen beteiligt.</p><p>Der Vorteil heißt Streuung: Geht eine von 1.500 Firmen pleite, merkst du es kaum. Bei einer einzelnen Aktie wäre dein Geld weg. Fällt aber der ganze Markt, fällt der ETF mit.</p><p>Für dich ist der ETF auch ein Maßstab. Bringt dein Trading nach Kosten weniger als ein einfacher Welt-ETF, hast du viel Arbeit für ein schlechteres Ergebnis gehabt.</p>",
    "k": "Vergleiche dein Trading immer mit einem breiten ETF. Im Übungsdepot passiert das automatisch.",
    "q": [
     [
      "Wovor schützt dich ein breiter ETF?",
      [
       "Vor jedem Verlust",
       "Vor der Pleite einer einzelnen Firma",
       "Vor einem Börsencrash"
      ],
      1,
      "Streuung senkt das Einzelrisiko. Das Risiko des Gesamtmarkts bleibt."
     ],
     [
      "Du machst 4 % mit Trading, der Welt-ETF 9 %. Was heißt das?",
      [
       "Das Trading war erfolgreich",
       "Das Trading war schlechter als Nichtstun mit ETF",
       "Man kann es nicht vergleichen"
      ],
      1,
      "Ein Gewinn allein sagt wenig. Wichtig ist, was du ohne Aufwand bekommen hättest."
     ]
    ],
    "v": [
     "YVB2TV0ziIE",
     "ETF einfach erklärt",
     "explainity"
    ]
   }
  ]
 },
 {
  "n": "Dein Depot",
  "i": "Konto, Kosten, Steuern und die Frage, ob Trading überhaupt zu dir passt.",
  "l": [
   {
    "id": "depot",
    "t": "Depot, Broker und Börsenplatz",
    "g": [
     "fee",
     "spread"
    ],
    "v": [
     "I1dznlke8ww",
     "Wie kauft man eigentlich eine Aktie? Schritt-für-Schritt",
     "Finanzfluss"
    ],
    "x": "<p>Aktien liegen in einem Depot, so wie Geld auf einem Konto liegt. Ein Broker führt dieses Depot und leitet deine Orders an die Börse weiter. Zum Depot gehört ein Verrechnungskonto, von dem Käufe bezahlt werden.</p><h3>Was passiert bei einer Pleite des Brokers?</h3><p>Deine Aktien gehören dir und nicht dem Broker. Sie fallen nicht in seine Insolvenzmasse, und du kannst sie zu einer anderen Bank übertragen. Für Guthaben auf dem Verrechnungskonto greift bei Banken in der EU die gesetzliche Einlagensicherung bis 100.000 €. Bei CFDs und Zertifikaten ist das anders: Sie sind nur ein Versprechen des Anbieters.</p><h3>Wo wird gehandelt?</h3><p>Xetra ist der wichtigste deutsche Handelsplatz und läuft werktags von 9 bis 17:30 Uhr. Andere Plätze sind länger offen, oft bis 22 oder 23 Uhr. Außerhalb der Xetra-Zeiten ist der Spread meist breiter, weil weniger gehandelt wird.</p><h3>So prüfst du einen Broker</h3><p>Schau in der Unternehmensdatenbank der BaFin nach, ob der Anbieter zugelassen ist. Vergleiche Ordergebühren, Spread, Währungskosten und ob er die deutsche Steuer automatisch abführt. Ruft dich ein „Broker“ von sich aus an, leg auf.</p>",
    "k": "Aktien im Depot gehören dir, auch wenn der Broker pleitegeht. CFDs und Zertifikate sind nur ein Versprechen des Anbieters.",
    "T": [
     "Aktien im Depot fallen nicht in die Insolvenzmasse des Brokers.",
     "Außerhalb der Xetra-Zeiten ist der Spread oft breiter.",
     "In der Datenbank der BaFin siehst du, ob ein Anbieter zugelassen ist."
    ],
    "F": [
     "Geht der Broker pleite, sind deine Aktien automatisch weg.",
     "Zertifikate sind genauso geschützt wie Aktien.",
     "Ein seriöser Broker ruft dich ungefragt an und drängt zur Einzahlung."
    ]
   },
   {
    "id": "kosten",
    "old": 3,
    "t": "Was ein Trade wirklich kostet",
    "g": [
     "fee",
     "spread"
    ],
    "more": "<h3>Die versteckten Kosten</h3><p>„0 € Gebühr“ heißt nicht kostenlos. Manche Anbieter verdienen am Spread, am Währungstausch oder an Zahlungen des Handelsplatzes. Kaufst du US-Aktien in Euro, steckt der Dollarkurs im Preis. Bei Hebelprodukten kommen tägliche Zinsen dazu.</p><h3>Deine Kosten in R</h3><p>Trader rechnen Kosten gern im Verhältnis zum Risiko. Riskierst du 20 € und zahlst 2 € Kosten, sind das 0,1 R. Riskierst du nur 5 € und zahlst auch 2 €, sind es 0,4 R. Dann muss deine Strategie schon sehr gut sein, um überhaupt etwas übrig zu lassen. Genau das ist das Problem kleiner Konten.</p>",
    "T": [
     "Jeder Trade kostet beim Kauf und beim Verkauf.",
     "Bei kleinen Positionen fallen feste Gebühren stärker ins Gewicht.",
     "Auch ohne Ordergebühr zahlst du den Spread."
    ],
    "F": [
     "Ein Trade ohne Ordergebühr ist komplett kostenlos.",
     "Häufiges Handeln senkt die Kosten.",
     "Kosten spielen nur bei Verlusten eine Rolle."
    ],
    "x": "<p>Jeder Trade kostet zweimal: beim Kauf und beim Verkauf. Dazu kommt der Spread.</p><p><b>Beispiel:</b> Du kaufst für 200 € und zahlst 1 € je Order. Kauf und Verkauf kosten 2 €, der Spread rund 0,20 €. Das sind 2,20 € oder 1,1 %. Deine Aktie muss also erst 1,1 % steigen, bevor du etwas verdienst. Bei 100 solchen Trades im Jahr sind 220 € weg, also 11 % von 2.000 €.</p><p>Auf Gewinne kommen in Deutschland 25 % Abgeltungsteuer plus Solidaritätszuschlag, zusammen 26,375 %, gegebenenfalls auch Kirchensteuer. Alleinstehende haben 1.000 € Kapitalerträge im Jahr frei (Stand 2026). Dafür stellst du bei deiner Bank einen Freistellungsauftrag.</p>",
    "k": "Je kleiner die Position und je öfter du handelst, desto mehr fressen die Kosten.",
    "q": [
     [
      "Position 100 €, 1 € Gebühr je Order. Wie viel Prozent muss die Aktie steigen, nur um die Gebühren zu decken?",
      [
       "1 %",
       "2 %",
       "0,5 %"
      ],
      1,
      "Kauf und Verkauf kosten zusammen 2 €, also 2 % von 100 €."
     ],
     [
      "Wie hoch ist der Sparerpauschbetrag für Alleinstehende (Stand 2026)?",
      [
       "801 €",
       "1.000 €",
       "2.000 €"
      ],
      1,
      "2.000 € gelten für gemeinsam veranlagte Paare, 801 € galten bis 2022."
     ]
    ],
    "v": [
     "I1dznlke8ww",
     "Wie kauft man eigentlich eine Aktie? Schritt-für-Schritt",
     "Finanzfluss"
    ]
   },
   {
    "id": "steuer",
    "t": "Steuern auf deine Gewinne",
    "g": [
     "tax",
     "fee"
    ],
    "n": "Für Steuern verlinke ich bewusst kein Video, weil viele Videos alte Zahlen nennen. Prüfe aktuelle Werte zum Beispiel bei Finanztip oder der Lohnsteuerhilfe.",
    "x": "<p>Auf Gewinne aus Aktien, ETFs, Dividenden und CFDs zahlst du in Deutschland 25 % Abgeltungsteuer plus 5,5 % Solidaritätszuschlag auf diese Steuer. Das sind zusammen 26,375 %. Mit Kirchensteuer ist es etwas mehr.</p><p>Der Sparerpauschbetrag von 1.000 € im Jahr bleibt für Alleinstehende steuerfrei (Stand 2026). Damit deine Bank ihn beachtet, stellst du einen Freistellungsauftrag.</p><p><b>Beispiel:</b> 1.800 € Gewinn. Davon sind 800 € steuerpflichtig. 800 × 26,375 % = 211 € Steuer.</p><h3>Verluste verrechnen</h3><p>Verluste aus Aktienverkäufen darfst du nur mit Gewinnen aus Aktienverkäufen verrechnen. Ob das so bleibt, prüft das Bundesverfassungsgericht. Verluste aus Termingeschäften wie CFDs waren früher auf 20.000 € im Jahr begrenzt. Diese Grenze wurde mit dem Jahressteuergesetz 2024 gestrichen.</p><h3>Deutscher oder ausländischer Broker</h3><p>Ein deutscher Broker führt die Steuer automatisch ab. Bei vielen ausländischen Anbietern musst du alles selbst in der Steuererklärung angeben. Der Gewinn ist trotzdem steuerpflichtig.</p><h3>Krypto läuft anders</h3><p>Direkt gehaltene Coins fallen nicht unter die Abgeltungsteuer. Dazu kommt eine eigene Lektion. Krypto-CFDs dagegen werden wie andere CFDs besteuert.</p><p class=\"mut\">Das ist eine Übersicht und keine Steuerberatung.</p>",
    "k": "Plane die Steuer sofort ein. Geld, das dem Finanzamt gehört, ist kein Trading-Kapital.",
    "T": [
     "Abgeltungsteuer und Soli ergeben zusammen 26,375 %.",
     "Aktienverluste lassen sich nur mit Aktiengewinnen verrechnen (Stand 2026).",
     "Bei ausländischen Brokern musst du Gewinne oft selbst in der Steuererklärung angeben."
    ],
    "F": [
     "Gewinne bei ausländischen Brokern sind steuerfrei.",
     "Der Sparerpauschbetrag gilt pro Trade.",
     "Wer weniger als ein Jahr handelt, zahlt auf Aktien keine Steuern."
    ]
   },
   {
    "id": "zinseszins",
    "t": "Zinseszins und Inflation",
    "g": [
     "zins",
     "infl"
    ],
    "v": [
     "kyYguppNaqE",
     "Reich durch Zinseszins? Zinseszinseffekt einfach erklärt!",
     "Finanzfluss"
    ],
    "x": "<p>Lässt du Gewinne im Depot, bringen sie selbst wieder Gewinne. Das ist der Zinseszins. Aus 2.000 € werden bei 7 % im Jahr nach 10 Jahren rund 3.930 € und nach 30 Jahren rund 15.220 €.</p><p>Eine Faustregel: 72 geteilt durch den Zinssatz ergibt ungefähr die Jahre bis zur Verdopplung. Bei 6 % sind das etwa 12 Jahre.</p><h3>Die Gegenrichtung</h3><p>Inflation frisst Kaufkraft. Bei 2,5 % Inflation sind 2.000 € nach 10 Jahren nur noch so viel wert wie heute etwa 1.560 €. Eine Rendite unter der Inflation ist in Wahrheit ein Verlust.</p><h3>Was das mit Trading zu tun hat</h3><p>Werbung rechnet gern so: „Nur 1 % am Tag, und aus 2.000 € werden in einem Jahr über 20.000 €.“ Rechnerisch stimmt das. In der Praxis schafft das niemand dauerhaft. Auch die besten Profis der Welt liegen über lange Zeit weit darunter. Wer dir feste Tagesgewinne verspricht, lügt.</p><p>Verluste wirken ebenfalls mit Zinseszins, nur nach unten. Deshalb ist es wichtiger, große Verluste zu vermeiden, als große Gewinne zu suchen.</p>",
    "k": "Wer 1 % am Tag verspricht, will dein Geld. Niemand schafft das dauerhaft.",
    "T": [
     "Beim Zinseszins bringen auch frühere Gewinne neue Gewinne.",
     "Liegt die Rendite unter der Inflation, verlierst du Kaufkraft.",
     "Die 72er-Regel schätzt, wann sich Geld verdoppelt."
    ],
    "F": [
     "Ein Prozent Gewinn pro Tag ist für Profis dauerhaft normal.",
     "Inflation erhöht den Wert von Bargeld.",
     "Zinseszins wirkt nur bei Beträgen über 10.000 €."
    ]
   },
   {
    "id": "oder",
    "old": 4,
    "t": "Traden oder investieren?",
    "g": [
     "beq",
     "fee"
    ],
    "more": "<h3>Der ehrliche Vergleich</h3><p><b>Investieren:</b> wenige Entscheidungen, wenig Zeit, niedrige Kosten, lange Dauer. Du wettest darauf, dass Firmen über Jahrzehnte mehr verdienen.</p><p><b>Trading:</b> viele Entscheidungen, viel Zeit, höhere Kosten, kurze Dauer. Nach Kosten ist es für alle Trader zusammen ein Minusspiel: Was einer gewinnt, verliert meist ein anderer, und der Broker verdient immer.</p><h3>Was du für Trading brauchst</h3><p>Du brauchst einen Vorteil, den andere nicht haben oder nicht nutzen. Das kann Geduld sein, eine geprüfte Strategie oder schlicht Disziplin. Ohne Vorteil führt häufiges Handeln fast sicher zu Verlusten, weil die Kosten bleiben.</p><p>Du musst dich nicht für eines entscheiden. Viele legen den größten Teil breit an und traden mit einem kleinen, festen Betrag.</p>",
    "T": [
     "Nach Kosten ist kurzfristiges Trading für alle Trader zusammen ein Minusspiel.",
     "Investieren braucht weniger Entscheidungen als Trading.",
     "Ohne echten Vorteil führt häufiges Handeln meist zu Verlusten."
    ],
    "F": [
     "Trading bringt immer mehr als ein ETF.",
     "Zum Traden eignet sich geliehenes Geld gut.",
     "Je öfter du handelst, desto sicherer wird dein Gewinn."
    ],
    "x": "<p>Investieren heißt, über viele Jahre am Wachstum von Firmen teilzuhaben. Traden heißt, von kürzeren Kursbewegungen zu leben. Dabei trittst du gegen Profis mit mehr Daten, Zeit und Technik an.</p><p>Die Zahlen sind hart: Laut der EU-Aufsicht ESMA (2018) verlieren 74 bis 89 % der Privatkonten bei CFDs Geld. CFDs sind gehebelte Wetten auf Kurse. Ohne Hebel verlierst du langsamer, aber auch dort bleiben Kosten und Konkurrenz.</p><p>Viele lernen deshalb Trading mit einem kleinen, festen Betrag und legen den Großteil ihres Geldes langfristig an. Trade nie mit Geld für Miete, Notfälle oder mit geliehenem Geld.</p>",
    "k": "Dein erstes Ziel ist nicht, viel zu gewinnen. Es ist, lange genug dabei zu bleiben, um zu lernen.",
    "q": [
     [
      "Wie viele Privatkonten verlieren laut ESMA bei CFDs Geld?",
      [
       "Etwa 30 bis 40 %",
       "Etwa 50 %",
       "74 bis 89 %"
      ],
      2,
      "Die Aufsicht verlangt deshalb Warnhinweise von den Anbietern."
     ],
     [
      "Welches Geld eignet sich zum Traden?",
      [
       "Geld, dessen Verlust dein Leben nicht verändert",
       "Der Notgroschen",
       "Ein günstiger Kredit"
      ],
      0,
      "Wer das Geld braucht, trifft unter Druck schlechtere Entscheidungen."
     ]
    ],
    "v": [
     "u_KiQ6__O8s",
     "Warum die meisten Trader scheitern? Die größten Fehler und Lösungen",
     "YouTube"
    ]
   }
  ]
 },
 {
  "n": "Was Trading ist",
  "i": "Was Trader eigentlich machen, welche Stile es gibt und was Entry, Stop und Target bedeuten.",
  "l": [
   {
    "id": "ablauf",
    "t": "Was ein Trader wirklich macht",
    "g": [
     "rr",
     "pllong"
    ],
    "v": [
     "0DrqQUEJDyQ",
     "Was ist Daytrading?",
     "trading.de, verkauft auch eigene Kurse"
    ],
    "x": "<p>Trading heißt: Du kaufst oder verkaufst etwas, weil du eine bestimmte Kursbewegung erwartest, und steigst danach wieder aus. Du willst die Firma nicht besitzen, du willst die Bewegung.</p><h3>Ein Trade in sechs Schritten</h3><ol><li><b>Beobachten:</b> Welche Märkte bewegen sich, und warum?</li><li><b>Idee:</b> „Die Aktie ist dreimal bei 40 € nach oben gedreht. Ich erwarte, dass sie es wieder tut.“</li><li><b>Plan:</b> Einstieg 40,50 €, Stop 39 €, Ziel 43,50 €.</li><li><b>Größe:</b> 20 € Risiko geteilt durch 1,50 € Abstand ergibt 13 Aktien.</li><li><b>Ausführen:</b> Order eingeben, Stop und Ziel dazu, Hände weg.</li><li><b>Auswerten:</b> Habe ich mich an den Plan gehalten? Was lerne ich daraus?</li></ol><p>Der größte Teil der Arbeit passiert vor und nach dem Trade. Das Klicken dauert Sekunden.</p><h3>Wie ein Arbeitstag aussieht</h3><p>Morgens werden Termine und Nachrichten geprüft und eine kurze Liste mit Kandidaten geschrieben. Dann folgt viel Warten. An manchen Tagen gibt es gar keinen passenden Trade, und kein Trade ist dann die richtige Entscheidung. Abends kommt das Tagebuch.</p><p>Das ist eher Buchhaltung als Action. Wer Nervenkitzel sucht, zahlt dafür meistens drauf.</p>",
    "k": "Plan vor dem Trade, Disziplin im Trade, Auswertung nach dem Trade. Das Klicken ist der kleinste Teil.",
    "T": [
     "Ein vollständiger Trade-Plan enthält Einstieg, Stop, Ziel und Größe.",
     "Kein Trade kann die richtige Entscheidung sein.",
     "Zum Trading gehört die Auswertung im Tagebuch."
    ],
    "F": [
     "Gute Trader handeln jeden Tag möglichst oft.",
     "Den Stop überlegst du dir am besten, wenn der Trade im Minus ist.",
     "Trader kaufen Aktien, um bei der Hauptversammlung abzustimmen."
    ]
   },
   {
    "id": "longshort",
    "t": "Long und Short",
    "g": [
     "plshort",
     "pllong"
    ],
    "v": [
     "HmF5TZxSlkY",
     "Leerverkäufe, Short Selling & Wertpapierleihe einfach erklärt!",
     "Finanzfluss"
    ],
    "fig": {
     "p": [
      30,
      34,
      32,
      40,
      46,
      44,
      54,
      60,
      58,
      50,
      46,
      48,
      38,
      32,
      34,
      26
     ],
     "h": [],
     "m": [
      [
       2,
       "Long auf"
      ],
      [
       7,
       "Long zu"
      ],
      [
       8,
       "Short auf"
      ],
      [
       15,
       "Short zu"
      ]
     ]
    },
    "x": "<p><b>Long</b> heißt, du verdienst, wenn der Kurs steigt. Du kaufst zuerst und verkaufst später.</p><p><b>Short</b> heißt, du verdienst, wenn der Kurs fällt. Du verkaufst zuerst und kaufst später zurück.</p><h3>Wie verkauft man etwas, das man nicht hat?</h3><p>Du leihst dir die Aktie. Beispiel: Du leihst eine Aktie und verkaufst sie für 50 €. Der Kurs fällt auf 42 €. Du kaufst sie zurück und gibst sie dem Verleiher. 8 € bleiben dir, abzüglich Leihgebühr und Kosten.</p><p>Privatanleger in Deutschland gehen meist über CFDs, Put-Optionsscheine oder Knock-outs short.</p><h3>Warum Short gefährlicher ist</h3><p>Bei Long kann der Kurs höchstens auf null fallen. Bei Short gibt es nach oben keine Grenze. Steigt die Aktie von 50 € auf 150 €, verlierst du 100 € je Aktie, also das Doppelte deines Verkaufspreises.</p><p>Müssen viele Short-Trader gleichzeitig zurückkaufen, treibt das den Kurs weiter hoch. Das heißt Short Squeeze. Bei GameStop stieg der Kurs im Januar 2021 so in wenigen Wochen auf ein Vielfaches.</p><p>Außerdem steigen breite Aktienmärkte langfristig eher, als dass sie fallen. Bei Short arbeitet die Zeit also oft gegen dich.</p>",
    "k": "Bei Long ist dein Verlust auf den Einsatz begrenzt. Bei einem echten Leerverkauf gibt es keine Obergrenze.",
    "T": [
     "Mit einer Short-Position verdienst du an fallenden Kursen.",
     "Bei einem Leerverkauf ist der mögliche Verlust theoretisch unbegrenzt.",
     "Bei einem Short Squeeze müssen viele Short-Trader gleichzeitig zurückkaufen."
    ],
    "F": [
     "Short bedeutet, dass du eine Aktie nur kurz hältst.",
     "Mit Short verdienst du an steigenden Kursen.",
     "Bei Short kannst du nie mehr als den Verkaufspreis verlieren."
    ]
   },
   {
    "id": "stile",
    "t": "Die vier Trading-Stile",
    "g": [
     "fee",
     "streak"
    ],
    "v": [
     "cDGsmsReiyA",
     "Die 4 Arten des Tradings: Position- & Swingtrading, Daytrading und Scalping",
     "YouTube"
    ],
    "x": "<p>Trading-Stile unterscheiden sich vor allem darin, wie lange du eine Position hältst.</p><p><b>Scalping:</b> Sekunden bis Minuten, viele Trades am Tag, winzige Gewinne. Du konkurrierst direkt mit Computern, und die Kosten fressen fast alles. Für Anfänger ungeeignet.</p><p><b>Daytrading:</b> Minuten bis Stunden. Am Abend ist alles geschlossen, also gibt es keine Lücken über Nacht. Dafür musst du stundenlang am Bildschirm sitzen.</p><p><b>Swingtrading:</b> einige Tage bis Wochen. Du entscheidest in Ruhe nach Börsenschluss. Das lässt sich neben Schule, Ausbildung oder Job machen. Dafür trägst du das Risiko von Kurslücken.</p><p><b>Positionstrading:</b> Wochen bis Monate. Wenige Trades, große Bewegungen, viel Geduld.</p><h3>Welcher Stil passt zum Lernen?</h3><p>Swingtrading auf Tagesbasis eignet sich am besten zum Anfangen. Du hast Zeit zum Nachdenken, die Kosten sind im Verhältnis kleiner, und ein Blick am Abend reicht. Genau so funktioniert auch das Übungsdepot in dieser App: ein Schritt ist ein Tag.</p><h3>Ein Rechenbeispiel zu den Kosten</h3><p>10 Trades am Tag mit je 2 € Kosten sind 20 € am Tag. Bei 2.000 € Konto ist das 1 % pro Tag, nur für Gebühren. Vier Swing-Trades im Monat kosten 8 €.</p>",
    "k": "Je kürzer du handelst, desto mehr zählen Kosten und Technik. Zum Lernen ist Swingtrading am vernünftigsten.",
    "T": [
     "Swingtrader halten Positionen meist einige Tage bis Wochen.",
     "Daytrader schließen ihre Positionen vor dem Ende des Handelstags.",
     "Beim Scalping fallen die Kosten besonders stark ins Gewicht."
    ],
    "F": [
     "Scalping ist der einfachste Stil für Anfänger.",
     "Swingtrader müssen den ganzen Tag vor dem Bildschirm sitzen.",
     "Daytrader tragen das größte Risiko durch Lücken über Nacht."
    ]
   },
   {
    "id": "maerkte",
    "t": "Welche Märkte es gibt",
    "g": [
     "fx",
     "pct"
    ],
    "v": [
     "OoGdWHTPo3E",
     "Derivate einfach erklärt",
     "YouTube"
    ],
    "x": "<p>Du kannst sehr unterschiedliche Dinge handeln. Jeder Markt hat eigene Zeiten, Kosten und Gefahren.</p><p><b>Aktien:</b> Anteile an Firmen. Xetra läuft von 9 bis 17:30 Uhr, die US-Börsen normalerweise von 15:30 bis 22 Uhr deutscher Zeit.</p><p><b>Indizes:</b> Körbe wie DAX, S&P 500 oder Hang Seng. Man handelt sie über ETFs oder Derivate.</p><p><b>Devisen (Forex):</b> Währungspaare wie Euro gegen Dollar. Der Markt läuft fast rund um die Uhr an fünf Tagen. Die Bewegungen sind klein, deshalb wird oft mit hohem Hebel gehandelt. Das macht es gefährlich.</p><p><b>Rohstoffe:</b> Gold, Öl, Gas. Privatanleger nutzen meist Derivate oder ETCs.</p><p><b>Krypto:</b> 24 Stunden, sieben Tage. Große Schwankungen, weniger Schutz.</p><p><b>Derivate:</b> Das ist kein eigener Markt, sondern eine Verpackung. Der Preis hängt von etwas anderem ab, dem Basiswert. CFDs, Optionen, Futures und Zertifikate gehören dazu.</p><h3>Liquidität entscheidet</h3><p>Ein liquider Markt hat viele Käufer und Verkäufer. Du kommst schnell und günstig rein und raus. In einem illiquiden Markt bewegt schon deine eigene Order den Kurs. Das gilt für kleine Nebenwerte genauso wie für Memecoins.</p>",
    "k": "Fang mit einem liquiden Markt an. Was sich nicht schnell verkaufen lässt, lässt sich auch nicht absichern.",
    "T": [
     "Ein Derivat bezieht seinen Preis von einem Basiswert.",
     "In liquiden Märkten ist der Spread meist enger.",
     "Krypto wird auch am Wochenende gehandelt."
    ],
    "F": [
     "Alle Börsen der Welt haben dieselben Öffnungszeiten.",
     "Ein illiquider Markt ist besonders günstig zu handeln.",
     "Ein CFD macht dich zum Miteigentümer der Firma."
    ]
   },
   {
    "id": "sprache",
    "t": "Entry, Stop und Target",
    "g": [
     "rr",
     "target"
    ],
    "v": [
     "FyxqHbr3qfA",
     "CRV Trading: Chance-Risiko-Verhältnis einfach erklärt",
     "YouTube"
    ],
    "fig": {
     "p": [
      52,
      50,
      46,
      42,
      40,
      44,
      48,
      46,
      52,
      58,
      56,
      64,
      70,
      74
     ],
     "h": [
      [
       44,
       "Entry",
       "i"
      ],
      [
       34,
       "Stop",
       "r"
      ],
      [
       74,
       "Target",
       "b"
      ]
     ]
    },
    "x": "<p>Im Trading gibt es viele englische Wörter. Diese drei brauchst du bei jedem Trade.</p><p><b>Entry (Einstieg):</b> der Preis, zu dem du einsteigst. <b>Stop:</b> der Preis, bei dem du aufgibst, weil deine Idee falsch war. <b>Target (Kursziel):</b> der Preis, bei dem du deinen Gewinn mitnimmst.</p><p>Der Abstand vom Entry zum Stop ist dein Risiko. Der Abstand vom Entry zum Target ist deine Chance. Teilst du Chance durch Risiko, bekommst du das Chance-Risiko-Verhältnis, kurz CRV.</p><p><b>Beispiel:</b> Entry 44 €, Stop 42 €, Target 50 €. Risiko 2 €, Chance 6 €, CRV 3. Das sagst du so: „Ein Trade mit 3 R Ziel.“</p><h3>Weitere Begriffe, die dir ständig begegnen</h3><p><b>Setup:</b> eine Situation, die zu deiner Strategie passt. <b>Trigger:</b> das genaue Signal zum Einsteigen. <b>Position:</b> ein offener Trade. <b>Volatilität:</b> wie stark ein Kurs schwankt. <b>Bullisch:</b> erwartet steigende Kurse. <b>Bärisch:</b> erwartet fallende Kurse. <b>Rallye:</b> kräftiger Anstieg. <b>Korrektur:</b> Rückgang um etwa 10 % oder mehr. <b>Bärenmarkt:</b> Rückgang um 20 % oder mehr.</p><p>Im Lexikon findest du alle Begriffe zum Nachschlagen.</p>",
    "k": "Ohne Entry, Stop und Target ist es kein Trade, sondern eine Wette.",
    "T": [
     "Das Target ist der Preis, bei dem du Gewinn mitnehmen willst.",
     "Das CRV teilt die mögliche Chance durch das Risiko.",
     "Ein Bärenmarkt ist ein Rückgang um 20 % oder mehr."
    ],
    "F": [
     "Der Stop ist der Preis, bei dem du deinen Gewinn mitnimmst.",
     "Bullisch heißt, dass jemand fallende Kurse erwartet.",
     "Ein CRV von 1 bedeutet, dass du nichts verlieren kannst."
    ]
   }
  ]
 },
 {
  "n": "Orders und Risiko",
  "i": "Das wichtigste Kapitel: wie du Orders setzt und warum die Größe über alles entscheidet.",
  "l": [
   {
    "id": "orders",
    "old": 5,
    "t": "Market- und Limit-Order",
    "g": [
     "limit",
     "spread"
    ],
    "more": "<h3>Alle wichtigen Orderarten</h3><p><b>Stop-Buy:</b> Kaufe erst, wenn der Kurs über eine Marke steigt. Das nutzt man bei Ausbrüchen. <b>Stop-Limit:</b> Wird die Marke erreicht, geht eine Limit-Order raus. Du bekommst keinen schlechteren Preis, aber vielleicht gar keine Ausführung. <b>Trailing-Stop:</b> Der Stop zieht automatisch mit, wenn der Kurs steigt, und bleibt stehen, wenn er fällt. <b>OCO:</b> Zwei Orders hängen zusammen, zum Beispiel Stop und Target. Wird eine ausgeführt, wird die andere gelöscht.</p><h3>Gültigkeit</h3><p>Eine Order kann nur für heute gelten oder bis zu einem Datum. Vergessene Orders sind ein häufiger Fehler. Schau regelmäßig in dein Orderbuch beim Broker.</p>",
    "T": [
     "Eine Limit-Order legt deinen schlechtesten akzeptierten Preis fest.",
     "Eine Stop-Buy-Order kauft erst, wenn der Kurs über eine Marke steigt.",
     "Ein Trailing-Stop zieht bei steigenden Kursen mit."
    ],
    "F": [
     "Eine Limit-Order wird immer sofort ausgeführt.",
     "Eine Market-Order garantiert dir einen bestimmten Preis.",
     "Ein Trailing-Stop wandert bei fallenden Kursen nach unten mit."
    ],
    "x": "<p>Eine <b>Market-Order</b> wird sofort zum nächsten verfügbaren Preis ausgeführt. Du weißt, dass du kaufst, aber nicht genau zu welchem Preis.</p><p>Eine <b>Limit-Order</b> legt deinen schlechtesten Preis fest. „Kaufen, Limit 40 €“ heißt: 40 € oder weniger. Du kennst den Preis, aber vielleicht kommt der Trade nie zustande.</p><p>Bei großen Aktien zu normalen Zeiten ist der Unterschied oft klein. Bei wenig gehandelten Werten oder direkt nach Nachrichten kann eine Market-Order böse überraschen.</p>",
    "k": "Market sichert die Ausführung, Limit sichert den Preis. Beides zusammen gibt es nicht.",
    "q": [
     [
      "Aktie steht bei 42 €. Du setzt ein Kauflimit bei 40 €. Was passiert?",
      [
       "Du kaufst sofort zu 42 €",
       "Du kaufst nur, wenn der Preis auf 40 € oder tiefer fällt",
       "Du kaufst, sobald sie über 42 € steigt"
      ],
      1,
      "Das Limit ist dein Höchstpreis beim Kauf."
     ],
     [
      "Wann ist eine Market-Order besonders riskant?",
      [
       "Bei wenig gehandelten Aktien",
       "Bei einem großen DAX-Wert mittags",
       "Nie"
      ],
      0,
      "Wenn wenige Angebote im Orderbuch stehen, kann der Preis weit weg liegen."
     ]
    ],
    "v": [
     "W2jbZhGR_Xc",
     "Limit Order, Market Order, Stop Order & Stop Limit Order: Orderarten einfach erklärt (+ Spread)",
     "YouTube"
    ]
   },
   {
    "id": "stop",
    "old": 6,
    "t": "Stop-Loss und seine Lücke",
    "g": [
     "gap",
     "atrstop"
    ],
    "fig": {
     "p": [
      50,
      54,
      52,
      56,
      55,
      58,
      null,
      38,
      40,
      37,
      41
     ],
     "h": [
      [
       46,
       "Stop",
       "r"
      ]
     ],
     "m": [
      [
       7,
       "Lücke: Verkauf hier"
      ]
     ]
    },
    "more": "<h3>Wohin mit dem Stop?</h3><p><b>Unter ein Tief:</b> Hat die Aktie dreimal bei 40 € gedreht, ist deine Idee unter 40 € falsch. Setz den Stop etwas darunter, zum Beispiel auf 39,40 €. Genau auf der runden Zahl liegen oft viele Stops.</p><p><b>Nach Schwankung:</b> Schwankt eine Aktie am Tag normalerweise um 2 €, ist ein Stop mit 0,50 € Abstand sinnlos. Du wirst durch normales Rauschen ausgestoppt.</p><p><b>Nicht nach Wunschverlust:</b> „Ich will nur 10 € riskieren, also setze ich den Stop eng“ ist der falsche Weg. Der Stop kommt aus dem Chart. Das Risiko steuerst du über die Stückzahl.</p><h3>Kommt die Lücke wirklich vor?</h3><p>Ja, regelmäßig: bei Quartalszahlen, Übernahmen, Gerichtsurteilen und politischen Entscheidungen. Wer vor Zahlen eine große Position hält, wettet auf eine Münze.</p>",
    "T": [
     "Bei einer Kurslücke kann ein Stop deutlich schlechter ausgeführt werden.",
     "Ein Stop gehört dorthin, wo die Trade-Idee widerlegt ist.",
     "Zu enge Stops werden oft durch normale Schwankungen ausgelöst."
    ],
    "F": [
     "Ein Stop-Loss garantiert immer den eingestellten Preis.",
     "Nähert sich der Kurs dem Stop, setzt man ihn tiefer.",
     "Je enger der Stop, desto sicherer der Gewinn."
    ],
    "x": "<p>Ein Stop-Loss ist eine Verkaufsorder, die erst scharf wird, wenn der Kurs eine Marke erreicht. Du kaufst bei 40 € und setzt den Stop bei 38 €. Fällt die Aktie auf 38 €, wird automatisch zum nächsten Preis verkauft.</p><p>Dieser nächste Preis kann tiefer liegen. Kommt über Nacht eine schlechte Nachricht und die Aktie öffnet bei 35 €, verkaufst du für etwa 35 €. Das nennt man Kurslücke oder Gap. Der Stop begrenzt dein Risiko also meistens, aber nicht sicher.</p><p>Setze den Stop dorthin, wo deine Idee widerlegt ist. Und verschiebe ihn nie nach unten, nur weil der Verlust wehtut.</p>",
    "k": "Erst den Stop festlegen, dann kaufen. Danach bist du nicht mehr neutral.",
    "q": [
     [
      "Stop bei 38 €, die Aktie öffnet morgens bei 35 €. Zu welchem Preis verkaufst du etwa?",
      [
       "38 €",
       "35 €",
       "Gar nicht"
      ],
      1,
      "Der Stop löst aus, verkauft wird aber zum nächsten verfügbaren Preis."
     ],
     [
      "Der Kurs nähert sich deinem Stop. Was ist richtig?",
      [
       "Stop tiefer setzen",
       "Stop löschen und hoffen",
       "Stop stehen lassen"
      ],
      2,
      "Wer Stops nach unten schiebt, macht aus kleinen Verlusten große."
     ]
    ],
    "v": [
     "vkHRMUUSWMM",
     "Die 5 wichtigsten Ordertypen: Limit-Order, Stop-Loss Order, Stop-Limit Order, Trailing-Stop Order",
     "YouTube"
    ]
   },
   {
    "id": "groesse",
    "old": 7,
    "t": "Die richtige Positionsgröße",
    "g": [
     "pos",
     "risk",
     "recover"
    ],
    "more": "<h3>Schritt für Schritt mit drei Konten</h3><p>Einstieg 25 €, Stop 23,50 €, also 1,50 € Risiko je Aktie, immer 1 %:</p><p><b>500 € Konto:</b> 5 € Risiko, 3 Aktien. <b>2.000 € Konto:</b> 20 € Risiko, 13 Aktien. <b>10.000 € Konto:</b> 100 € Risiko, 66 Aktien. Abgerundet wird immer.</p><h3>Mehrere Positionen gleichzeitig</h3><p>Fünf Trades mit je 1 % Risiko sind zusammen bis zu 5 %. Sind es fünf Tech-Aktien, fallen sie oft am selben Tag. Dann ist es fast ein einziger großer Trade. Viele Trader begrenzen deshalb das Gesamtrisiko, zum Beispiel auf 3 bis 5 %.</p><h3>Eine Notbremse</h3><p>Lege fest, wann Schluss ist: zum Beispiel nach 3 % Verlust an einem Tag oder 6 % in einem Monat. Dann pausierst du. Das schützt dich vor dem Tag, an dem alles schiefläuft und du es nicht mehr merkst.</p>",
    "T": [
     "Die Stückzahl ergibt sich aus erlaubtem Verlust geteilt durch den Abstand zum Stop.",
     "Nach 50 % Verlust brauchst du 100 % Gewinn zum Ausgleich.",
     "Fünf ähnliche Aktien können sich wie eine einzige große Position verhalten."
    ],
    "F": [
     "Die Positionsgröße ist egal, solange ein Stop gesetzt ist.",
     "Nach einem Verlust sollte man das Risiko verdoppeln.",
     "Ein Prozent Risiko heißt, dass die Position nur ein Prozent des Kontos groß ist."
    ],
    "x": "<p>Das ist die wichtigste Rechnung im ganzen Kurs. Lege zuerst fest, wie viel du verlieren darfst. Daraus ergibt sich die Stückzahl.</p><div class=\"key\"><p><b>Stückzahl = erlaubter Verlust ÷ (Einstieg − Stop)</b></p></div><p><b>Beispiel:</b> 2.000 € Konto, 1 % Risiko sind 20 €. Einstieg 40 €, Stop 38 €, also 2 € Risiko je Aktie. 20 ÷ 2 = 10 Aktien. Du kaufst für 400 €, riskierst aber geplant nur 20 €, zuzüglich Gebühren und möglicher Kurslücke.</p><p>Warum so wenig? Zehn Verluste in Folge kommen vor. Mit 1 % Risiko verlierst du dabei etwa 10 % deines Kontos. Mit 10 % Risiko sind es rund 65 %.</p>",
    "k": "Nach 50 % Verlust brauchst du 100 % Gewinn, um wieder bei null zu sein.",
    "q": [
     [
      "Konto 2.000 €, Risiko 1 %, Einstieg 50 €, Stop 46 €. Wie viele Aktien?",
      [
       "5",
       "20",
       "40"
      ],
      0,
      "20 € ÷ 4 € = 5 Aktien."
     ],
     [
      "Dein Konto fällt von 2.000 € auf 1.000 €. Wie viel Gewinn brauchst du zurück?",
      [
       "50 %",
       "75 %",
       "100 %"
      ],
      2,
      "Aus 1.000 € müssen wieder 2.000 € werden, also eine Verdopplung."
     ]
    ],
    "v": [
     "DEzrT2xKy7k",
     "Trading lernen: Risiko je Trade in EUR berechnen",
     "YouTube"
    ]
   },
   {
    "id": "target",
    "t": "Wie du ein Target setzt",
    "g": [
     "target",
     "rr"
    ],
    "v": [
     "QnepitJjYE0",
     "Trading lernen - das Chance Risiko Verhältnis „CRV“ einfach erklärt",
     "YouTube"
    ],
    "fig": {
     "p": [
      40,
      36,
      42,
      40,
      48,
      52,
      50,
      58,
      62,
      60,
      70
     ],
     "h": [
      [
       40,
       "Entry",
       "i"
      ],
      [
       30,
       "Stop",
       "r"
      ],
      [
       50,
       "1 R",
       "b"
      ],
      [
       60,
       "2 R",
       "b"
      ],
      [
       70,
       "3 R",
       "b"
      ]
     ]
    },
    "x": "<p>Viele überlegen lange beim Einstieg und gar nicht beim Ausstieg. Dabei entscheidet der Ausstieg, was am Ende übrig bleibt.</p><h3>Vier Methoden für das Kursziel</h3><p><b>1. Festes Vielfaches:</b> Du nimmst immer bei 2 R oder 3 R mit. Einfach, gut testbar und ideal zum Lernen.</p><p><b>2. Am Chart:</b> Du setzt das Ziel knapp vor den nächsten Widerstand. Warum knapp davor? Weil dort viele verkaufen wollen und der Kurs oft vorher dreht.</p><p><b>3. Nach Schwankung:</b> Bewegt sich eine Aktie im Schnitt 2 € am Tag, ist ein Ziel von 20 € in drei Tagen unrealistisch.</p><p><b>4. Nachziehen:</b> Kein festes Ziel. Du ziehst den Stop unter jedes neue Tief hoch und lässt dich ausstoppen. So erwischst du lange Trends, gibst aber immer einen Teil des Gewinns zurück.</p><h3>Teilverkauf</h3><p>Manche verkaufen die Hälfte bei 1 R und lassen den Rest laufen. Das beruhigt, senkt aber den Durchschnittsgewinn. Beispiel: Halbe Position bei 1 R, halbe bei 3 R ergibt 2 R statt 3 R.</p><h3>Passt das Ziel zum Risiko?</h3><p>Prüfe vor dem Einstieg: Ist bis zum nächsten Widerstand überhaupt Platz für 2 R? Wenn nicht, lass den Trade aus. Verschiebe nicht den Stop, damit die Rechnung schöner aussieht.</p>",
    "k": "Das Ziel steht fest, bevor du kaufst. Reicht der Platz nicht für dein CRV, gibt es keinen Trade.",
    "T": [
     "Ein Ziel bei 2 R bringt das Doppelte des riskierten Betrags.",
     "Ein Kursziel liegt oft sinnvoll knapp vor einem Widerstand.",
     "Teilverkäufe senken den möglichen Gewinn des ganzen Trades."
    ],
    "F": [
     "Das Kursziel legst du erst fest, wenn der Trade im Plus ist.",
     "Reicht das CRV nicht, setzt man den Stop einfach enger.",
     "Beim Nachziehen des Stops verkaufst du immer am höchsten Punkt."
    ]
   },
   {
    "id": "erwartung",
    "old": 8,
    "t": "Trefferquote ist nicht alles",
    "g": [
     "exp",
     "beq"
    ],
    "more": "<h3>Die Tabelle im Kopf</h3><p>So viele Treffer brauchst du, um vor Kosten auf null zu kommen: Bei CRV 1 sind es 50 %. Bei CRV 2 sind es 33 %. Bei CRV 3 sind es 25 %. Bei CRV 0,5 sind es 67 %.</p><h3>Die Falle mit dem CRV</h3><p>Ein weites Ziel sieht auf dem Papier toll aus, wird aber seltener erreicht. CRV 5 mit 10 % Treffern ergibt 0,1 × 5 − 0,9 = −0,4 R. CRV und Trefferquote gehören immer zusammen.</p><h3>Wie viel ist gut?</h3><p>Schon 0,1 bis 0,2 R pro Trade nach Kosten wären über Hunderte Trades ein gutes Ergebnis. Wer 1 R im Schnitt behauptet, hat meist nur wenige Trades oder rechnet Verluste nicht mit.</p>",
    "T": [
     "Bei einem CRV von 2 reichen vor Kosten rund 33 % Treffer für null.",
     "Eine hohe Trefferquote kann trotzdem Verlust bedeuten.",
     "Der Erwartungswert verbindet Trefferquote und Größe der Gewinne."
    ],
    "F": [
     "Eine Strategie mit 80 % Treffern macht immer Gewinn.",
     "Zehn Gewinner hintereinander beweisen, dass eine Strategie funktioniert.",
     "Ein höheres CRV ändert nichts daran, wie oft das Ziel erreicht wird."
    ],
    "x": "<p>Viele wollen möglichst oft recht haben. Entscheidend ist aber, wie groß Gewinne und Verluste im Verhältnis sind. Trader messen das in R. 1 R ist der Betrag, den du beim Einstieg riskierst.</p><p><b>Beispiel:</b> Du gewinnst nur 4 von 10 Trades, aber jeder Gewinn bringt 2 R und jeder Verlust kostet 1 R. Das ergibt 8 R − 6 R = 2 R nach zehn Trades, also 0,2 R pro Trade. Bei 20 € Risiko sind das 4 €. Zahlst du 2 € Gebühren, bleibt die Hälfte.</p><p>Zehn Trades beweisen nichts, denn Glück spielt eine große Rolle. Auch 50 Trades geben nur einen ersten Eindruck.</p>",
    "k": "Bei 2 R Gewinn und 1 R Verlust brauchst du gut 33 % Treffer, um vor Kosten auf null zu kommen.",
    "q": [
     [
      "70 % Treffer, Gewinn 1 R, Verlust 3 R. Was passiert auf Dauer?",
      [
       "Gewinn",
       "Verlust",
       "Genau null"
      ],
      1,
      "0,7 × 1 − 0,3 × 3 = −0,2 R pro Trade. Trotz hoher Trefferquote verlierst du."
     ],
     [
      "Nach 8 Trades bist du im Plus. Was weißt du?",
      [
       "Die Strategie funktioniert",
       "Noch fast nichts, es kann Glück sein",
       "Du solltest das Risiko verdoppeln"
      ],
      1,
      "Wenige Trades sagen kaum etwas über eine Strategie aus."
     ]
    ],
    "v": [
     "xBd3Tl0fw6U",
     "KELLY-FORMEL für Risikomanagement mit OPTIMALER Positionsgröße",
     "YouTube, fortgeschritten: für dich zählt der Teil zum Erwartungswert"
    ]
   }
  ]
 },
 {
  "n": "Charts lesen",
  "i": "Kerzen, Trends, Zonen und Volumen: die Sprache der Kurse.",
  "l": [
   {
    "id": "kerzen",
    "old": 9,
    "t": "Kerzencharts lesen",
    "g": [
     "candle",
     "body"
    ],
    "more": "<h3>Bekannte Kerzen und was sie heißen</h3><p><b>Doji:</b> Eröffnung und Schluss sind fast gleich. Käufer und Verkäufer waren ausgeglichen. <b>Hammer:</b> kleiner Körper oben, langer Docht unten. Der Kurs wurde tief verkauft und kam zurück. <b>Shooting Star:</b> das Gegenteil, langer Docht oben. <b>Engulfing:</b> Eine große Kerze umschließt den Körper der vorherigen in Gegenrichtung.</p><p>Eine einzelne Kerze reicht nie als Grund für einen Trade. Interessant wird sie erst an einer Stelle, die ohnehin wichtig ist, etwa an einer Unterstützung.</p><h3>Warum der Schlusskurs zählt</h3><p>Während des Tages springt der Kurs hin und her. Viele Strategien schauen deshalb nur auf den Schlusskurs. Eine Kerze, die mittags nach Ausbruch aussieht, kann abends ganz anders schließen.</p>",
    "T": [
     "Der Körper einer Kerze reicht von der Eröffnung bis zum Schlusskurs.",
     "Bei einem Doji liegen Eröffnung und Schluss fast gleich.",
     "Dochte zeigen das Hoch und das Tief eines Zeitraums."
    ],
    "F": [
     "Ein Hammer garantiert, dass der Kurs am nächsten Tag steigt.",
     "Der Docht zeigt, wie viele Aktien gehandelt wurden.",
     "Eine Kerze zeigt immer genau einen Tag."
    ],
    "x": "<p>Eine Kerze zeigt vier Preise eines Zeitraums, zum Beispiel eines Tages: Eröffnung, Schluss, Hoch und Tief.</p><svg viewBox=\"0 0 320 190\" style=\"width:100%;max-width:420px\" role=\"img\" aria-label=\"Aufbau einer steigenden und einer fallenden Kerze\"><g fill=\"currentColor\" font-size=\"14\" font-family=\"Inter,sans-serif\"><path d=\"M80 15V175\" stroke=\"var(--sl)\" stroke-width=\"3\"/><rect x=\"60\" y=\"50\" width=\"40\" height=\"85\" fill=\"var(--sl)\"/><text x=\"110\" y=\"22\">Hoch</text><text x=\"110\" y=\"56\">Schluss</text><text x=\"110\" y=\"138\">Eröffnung</text><text x=\"110\" y=\"176\">Tief</text><path d=\"M220 30V165\" stroke=\"var(--red)\" stroke-width=\"3\"/><rect x=\"200\" y=\"60\" width=\"40\" height=\"75\" fill=\"var(--red)\"/><text x=\"248\" y=\"66\">Eröffnung</text><text x=\"248\" y=\"138\">Schluss</text></g></svg><p>Der dicke Teil heißt Körper, die Linien heißen Dochte. In dieser App ist eine blaue Kerze gestiegen und eine rote gefallen. Ein langer Docht unten zeigt: Der Kurs war tiefer, aber Käufer haben ihn zurückgeholt.</p><p>Kerzen beschreiben, was war. Sie sagen nicht zuverlässig voraus, was kommt. Sei vorsichtig bei Videos, die sichere Muster versprechen, vor allem wenn am Ende ein Kurs verkauft wird.</p>",
    "k": "Ein Chart ist ein Protokoll, keine Vorhersage.",
    "q": [
     [
      "Eröffnung 40 €, Schluss 43 €, Tief 39 €, Hoch 44 €. Was für eine Kerze ist das?",
      [
       "Steigend, Körper von 40 bis 43",
       "Fallend, Körper von 39 bis 44",
       "Steigend, Körper von 39 bis 44"
      ],
      0,
      "Der Körper reicht von Eröffnung bis Schluss. Hoch und Tief sind die Dochte."
     ],
     [
      "Was zeigt ein langer unterer Docht?",
      [
       "Der Kurs steigt morgen sicher",
       "Der Kurs war tiefer und hat sich erholt",
       "Die Firma zahlt Dividende"
      ],
      1,
      "Es ist eine Beschreibung der Vergangenheit, keine Garantie."
     ]
    ],
    "v": [
     "nr5JkJJvpA8",
     "So liest du Candlestick Charts richtig! (Trading Anleitung)",
     "trading.de, verkauft auch eigene Kurse"
    ]
   },
   {
    "id": "trend",
    "t": "Trend und Seitwärtsphase",
    "g": [
     "trend",
     "pct"
    ],
    "v": [
     "nFkc6zAAIrQ",
     "Charts in Tradingview einfach analysieren: Linien richtig einzeichnen",
     "YouTube"
    ],
    "fig": {
     "p": [
      22,
      34,
      28,
      42,
      36,
      52,
      45,
      62,
      54,
      72,
      64,
      80
     ],
     "h": [],
     "m": [
      [
       1,
       "Hoch"
      ],
      [
       2,
       "Tief"
      ],
      [
       3,
       "höheres Hoch"
      ],
      [
       6,
       "höheres Tief"
      ]
     ]
    },
    "x": "<p>Ein <b>Aufwärtstrend</b> besteht aus höheren Hochs und höheren Tiefs. Der Kurs geht zwei Schritte vor und einen zurück. Ein <b>Abwärtstrend</b> besteht aus tieferen Hochs und tieferen Tiefs. Alles dazwischen ist eine <b>Seitwärtsphase</b>, auch Range genannt.</p><h3>So bestimmst du den Trend</h3><ol><li>Zoom heraus, sodass du etwa sechs bis zwölf Monate siehst.</li><li>Markiere die deutlichen Hochs und Tiefs, nicht jedes Zucken.</li><li>Frage: Werden beide höher, beide tiefer oder keins von beidem?</li></ol><p>Kannst du es nicht in fünf Sekunden sagen, gibt es keinen klaren Trend. Auch das ist eine Antwort.</p><h3>Wann endet ein Trend?</h3><p>Im Aufwärtstrend ist das erste tiefere Tief ein Warnzeichen. Kommt danach ein tieferes Hoch, ist der Trend wahrscheinlich gebrochen. Sicher weiß man es erst hinterher.</p><h3>Trendlinien</h3><p>Du verbindest mindestens zwei Tiefs mit einer Linie. Ein dritter Kontakt macht sie glaubwürdiger. Pass auf: Wer lange genug sucht, findet überall eine passende Linie.</p><h3>Warum der Trend wichtig ist</h3><p>Forscher haben für viele Märkte gefunden, dass Trends über mehrere Monate im Schnitt etwas öfter weiterlaufen als drehen. Dieser Effekt heißt Momentum. Er ist klein, setzt manchmal jahrelang aus und reicht nicht für blinde Käufe.</p>",
    "k": "Höhere Hochs und höhere Tiefs sind ein Aufwärtstrend. Erkennst du ihn nicht sofort, gibt es keinen.",
    "T": [
     "Ein Aufwärtstrend besteht aus höheren Hochs und höheren Tiefs.",
     "Eine Seitwärtsphase nennt man auch Range.",
     "Ein tieferes Tief im Aufwärtstrend ist ein Warnzeichen."
    ],
    "F": [
     "Ein Trend läuft immer mindestens ein Jahr.",
     "Im Abwärtstrend werden die Tiefs immer höher.",
     "Eine Trendlinie mit zwei Punkten beweist, dass der Kurs dort drehen wird."
    ]
   },
   {
    "id": "zonen",
    "t": "Unterstützung und Widerstand",
    "g": [
     "trend",
     "rr"
    ],
    "v": [
     "cTcO0_B7cBI",
     "Unterstützung und Widerstand im Trading erkennen",
     "YouTube"
    ],
    "fig": {
     "p": [
      50,
      66,
      44,
      30,
      46,
      68,
      52,
      32,
      50,
      66,
      48,
      31,
      44
     ],
     "h": [
      [
       68,
       "Widerstand",
       "r"
      ],
      [
       30,
       "Unterstützung",
       "b"
      ]
     ]
    },
    "x": "<p>Eine <b>Unterstützung</b> ist ein Bereich, in dem ein fallender Kurs mehrmals nach oben gedreht hat. Ein <b>Widerstand</b> ist ein Bereich, in dem ein steigender Kurs mehrmals gescheitert ist.</p><h3>Warum gibt es solche Zonen?</h3><p>Menschen merken sich Preise. Wer bei 40 € nicht gekauft hat und die Aktie auf 50 € steigen sah, will beim nächsten Mal bei 40 € zugreifen. Wer bei 60 € gekauft hat und im Minus sitzt, will oft genau bei 60 € ohne Verlust raus. Runde Zahlen ziehen zusätzlich Orders an.</p><h3>Zonen statt Striche</h3><p>Denk in Bereichen, nicht in einem exakten Preis. Dreht der Kurs bei 39,80 €, 40,10 € und 39,95 €, ist die Zone etwa 39,80 bis 40,10 €.</p><h3>Der Rollentausch</h3><p>Wird ein Widerstand nach oben durchbrochen, wird er oft zur neuen Unterstützung. Wer den Ausbruch verpasst hat, wartet dort auf einen zweiten Einstieg.</p><h3>Was stimmt an der Idee und was nicht?</h3><p>Je öfter eine Zone getestet wird, desto bekannter ist sie. Das heißt aber nicht, dass sie ewig hält. Bei jedem Test werden dort Orders verbraucht. Irgendwann bricht sie. Deshalb brauchst du auch an der schönsten Unterstützung einen Stop.</p>",
    "k": "Unterstützung und Widerstand sind Zonen, an denen Menschen handeln. Sie halten oft, aber nie sicher.",
    "T": [
     "Ein gebrochener Widerstand wird oft zur neuen Unterstützung.",
     "Unterstützungen sind eher Zonen als exakte Preise.",
     "An runden Zahlen liegen oft besonders viele Orders."
    ],
    "F": [
     "Eine Unterstützung, die dreimal gehalten hat, kann nicht mehr brechen.",
     "Ein Widerstand liegt immer unter dem aktuellen Kurs.",
     "An einer starken Unterstützung braucht man keinen Stop."
    ]
   },
   {
    "id": "volumen",
    "t": "Volumen",
    "g": [
     "vol",
     "pct"
    ],
    "v": [
     "jkEAq2trJX0",
     "Chartanalyse: Hilfreiches Tool oder kompletter Humbug?",
     "Finanzfluss, mit Kritik an der Methode"
    ],
    "x": "<p>Das Volumen zeigt, wie viele Stück in einem Zeitraum gehandelt wurden. Im Chart steht es meist als Balken unter den Kerzen.</p><p>Volumen beantwortet die Frage: Wie ernst ist diese Bewegung? Steigt ein Kurs um 5 % bei dreifachem Volumen, waren viele dabei. Steigt er um 5 % bei halbem Volumen, reichten vielleicht ein paar Käufer an einem Feiertag.</p><h3>Immer im Vergleich</h3><p>Eine Million Stück sagt allein nichts. Teile das heutige Volumen durch den Durchschnitt der letzten 20 Tage. Das Ergebnis heißt relatives Volumen. 2,0 heißt doppelt so viel wie üblich.</p><h3>Typische Situationen</h3><p><b>Ausbruch mit hohem Volumen:</b> glaubwürdiger als einer ohne. <b>Rücksetzer mit niedrigem Volumen:</b> Im Aufwärtstrend spricht das dafür, dass nur wenige verkaufen. <b>Extremes Volumen nach langem Anstieg:</b> Manchmal kaufen dann die Letzten, und danach fehlt Nachschub.</p><h3>Vorsicht bei Krypto</h3><p>Auf unregulierten Börsen kann Volumen gefälscht sein. Jemand handelt dann mit sich selbst, damit ein Coin beliebt aussieht. Das heißt Wash Trading. Verlass dich bei kleinen Coins nicht auf diese Zahl.</p><p>Auch bei Aktien siehst du je nach App nur das Volumen eines Handelsplatzes. Vergleiche also immer denselben Platz mit sich selbst.</p>",
    "k": "Volumen allein sagt nichts. Erst der Vergleich mit dem Durchschnitt zeigt, ob etwas Besonderes passiert.",
    "T": [
     "Relatives Volumen vergleicht das heutige Volumen mit dem Durchschnitt.",
     "Beim Wash Trading wird Volumen künstlich erzeugt.",
     "Ein Ausbruch mit hohem Volumen gilt als glaubwürdiger."
    ],
    "F": [
     "Hohes Volumen bedeutet immer steigende Kurse.",
     "Das Volumen zeigt den Gewinn der Firma.",
     "Volumen auf jeder Kryptobörse ist zuverlässig geprüft."
    ]
   },
   {
    "id": "zeit",
    "t": "Zeitebenen wählen",
    "g": [
     "trend",
     "candle"
    ],
    "v": [
     "IxxjL5Axk9Y",
     "Meine 5-Minuten Chart-Analyse für profitable TRADES",
     "YouTube, der Titel verspricht zu viel, die Methode Woche, Tag, 4 Stunden ist üblich"
    ],
    "x": "<p>Dieselbe Aktie kann auf dem Wochenchart steigen, auf dem Tageschart fallen und auf dem 5-Minuten-Chart seitwärts laufen. Alles gleichzeitig wahr. Deshalb musst du wissen, auf welcher Ebene du handelst.</p><h3>Von groß nach klein</h3><ol><li><b>Übergeordnet:</b> Wie ist die große Richtung? Für Swingtrader ist das der Wochenchart.</li><li><b>Handelsebene:</b> Hier suchst du dein Setup. Für Swingtrader ist das der Tageschart.</li><li><b>Feinabstimmung:</b> Hier suchst du den Einstieg, zum Beispiel im 4-Stunden-Chart. Das ist freiwillig.</li></ol><p>Nimm etwa den Faktor vier bis sechs zwischen den Ebenen. Mehr als drei Ebenen verwirren nur.</p><h3>Kleine Zeitebenen sind schwerer</h3><p>Je kürzer die Kerze, desto mehr Zufall steckt darin. Im 1-Minuten-Chart siehst du viel Rauschen und zahlst trotzdem bei jedem Trade die vollen Kosten. Anfänger sehen dort viele Signale und halten das für Chancen.</p><h3>Der häufigste Fehler</h3><p>Du planst einen kurzen Trade. Er läuft ins Minus. Plötzlich schaust du auf den Wochenchart und nennst es „langfristige Anlage“. So wird aus einem kleinen Verlust ein großer. Die Ebene, auf der du einsteigst, ist auch die Ebene, auf der du aussteigst.</p>",
    "k": "Steig auf derselben Zeitebene aus, auf der du eingestiegen bist. Ein misslungener Trade wird keine Geldanlage.",
    "T": [
     "Ein Kurs kann auf verschiedenen Zeitebenen gleichzeitig steigen und fallen.",
     "Kurze Zeitebenen enthalten mehr zufälliges Rauschen.",
     "Swingtrader suchen ihr Setup oft im Tageschart."
    ],
    "F": [
     "Der 1-Minuten-Chart ist für Anfänger am einfachsten.",
     "Läuft ein kurzer Trade schlecht, wird er am besten zur langfristigen Anlage.",
     "Man sollte möglichst zehn Zeitebenen gleichzeitig beachten."
    ]
   }
  ]
 },
 {
  "n": "Indikatoren und Muster",
  "i": "Was RSI, MACD, ATR und Chartmuster können, und wo sie dich täuschen.",
  "l": [
   {
    "id": "sma",
    "t": "Gleitende Durchschnitte",
    "g": [
     "sma",
     "trend"
    ],
    "v": [
     "MYd6lO6cX0Q",
     "SO funktioniert der Moving Average! (Deutsch)",
     "YouTube"
    ],
    "fig": {
     "p": [
      30,
      26,
      34,
      30,
      42,
      38,
      50,
      56,
      52,
      64,
      60,
      72,
      70,
      62
     ],
     "s": 4,
     "h": []
    },
    "x": "<p>Ein gleitender Durchschnitt glättet den Kurs. Der SMA 20 ist der Durchschnitt der letzten 20 Schlusskurse. Jeden Tag kommt ein neuer Wert dazu und der älteste fällt weg.</p><p><b>Beispiel mit fünf Tagen:</b> 10, 11, 12, 11, 13. Summe 57, geteilt durch 5 ergibt 11,40.</p><h3>SMA und EMA</h3><p>Beim SMA zählt jeder Tag gleich. Der EMA gewichtet neue Tage stärker und reagiert schneller. Schneller heißt aber auch mehr Fehlsignale. Keiner von beiden ist grundsätzlich besser.</p><h3>Wofür man sie nutzt</h3><p><b>Richtung:</b> Liegt der Kurs über dem SMA 200 und steigt dieser, gilt der große Trend als aufwärts. <b>Filter:</b> Manche kaufen nur Aktien über dem SMA 200. <b>Kreuzung:</b> Schneidet der SMA 50 den SMA 200 von unten, nennt man das Golden Cross. Andersherum heißt es Death Cross.</p><h3>Die Schwäche</h3><p>Ein Durchschnitt besteht aus alten Kursen. Er kommt immer zu spät. In einem langen Trend ist das egal. In einer Seitwärtsphase produziert er ein falsches Signal nach dem anderen: kaufen oben, verkaufen unten.</p><p>Im Übungsdepot kannst du den SMA 20 einblenden und das selbst beobachten.</p>",
    "k": "Ein gleitender Durchschnitt zeigt, was war. In Trends hilft er, in Seitwärtsphasen kostet er Geld.",
    "T": [
     "Der EMA gewichtet neuere Kurse stärker als der SMA.",
     "Gleitende Durchschnitte reagieren immer verzögert.",
     "Beim Golden Cross steigt der SMA 50 über den SMA 200."
    ],
    "F": [
     "Gleitende Durchschnitte sagen den Kurs von morgen voraus.",
     "In Seitwärtsphasen funktionieren Durchschnittssignale am besten.",
     "Der SMA 200 berücksichtigt nur den heutigen Kurs."
    ]
   },
   {
    "id": "rsi",
    "t": "RSI: überkauft und überverkauft",
    "g": [
     "rsi",
     "sma"
    ],
    "v": [
     "DATOxfZLl-A",
     "RSI einfach erklärt",
     "YouTube"
    ],
    "x": "<p>Der RSI misst, wie stark die Gewinne der letzten Tage im Vergleich zu den Verlusten waren. Er liegt immer zwischen 0 und 100. Üblich sind 14 Tage.</p><p>Über 70 gilt ein Wert als <b>überkauft</b>, unter 30 als <b>überverkauft</b>. Das klingt nach einem klaren Signal, ist aber keins.</p><h3>So wird gerechnet</h3><p>Du teilst den durchschnittlichen Gewinn durch den durchschnittlichen Verlust. Das Ergebnis heißt RS. Dann gilt: RSI = 100 − 100 ÷ (1 + RS). Ist RS = 3, also dreimal so viel Gewinn wie Verlust, ergibt das 100 − 25 = 75.</p><h3>Das große Missverständnis</h3><p>Überkauft heißt nicht „fällt gleich“. In einem starken Trend kann der RSI wochenlang über 70 bleiben, während der Kurs weiter steigt. Wer dort short geht, verliert immer wieder. Überkauft heißt nur: Es ging zuletzt schnell nach oben.</p><h3>Sinnvoller Einsatz</h3><p>In einer Seitwärtsphase können Werte unter 30 an einer Unterstützung interessant sein. Im Aufwärtstrend warten manche auf einen Rückgang des RSI auf etwa 40 bis 50 als Einstieg. Beides musst du testen, bevor du daran glaubst.</p><h3>Divergenz</h3><p>Macht der Kurs ein neues Hoch, der RSI aber nicht, lässt der Schwung nach. Das kann eine Wende ankündigen, oft passiert aber auch gar nichts.</p>",
    "k": "Überkauft ist kein Verkaufssignal. Starke Trends bleiben lange überkauft.",
    "T": [
     "Der RSI liegt immer zwischen 0 und 100.",
     "In starken Trends kann der RSI lange über 70 bleiben.",
     "Bei einer Divergenz macht der Kurs ein neues Hoch, der RSI aber nicht."
    ],
    "F": [
     "Ein RSI über 70 bedeutet, dass der Kurs morgen fällt.",
     "Der RSI misst den Gewinn des Unternehmens.",
     "Ein RSI von 20 heißt, dass die Aktie fair bewertet ist."
    ]
   },
   {
    "id": "macd",
    "t": "MACD und Bollinger-Bänder",
    "g": [
     "boll",
     "sma"
    ],
    "v": [
     "ga0vx_ccgPI",
     "Trading Indikatoren Bollinger Bands - RSI - MACD",
     "YouTube"
    ],
    "x": "<p><b>MACD</b> vergleicht zwei gleitende Durchschnitte, meist EMA 12 und EMA 26. Die Differenz ist die MACD-Linie. Ist sie positiv, läuft der Kurs kurzfristig besser als länger zurück. Dazu kommt eine Signallinie, der Durchschnitt der MACD-Linie über 9 Tage. Schneidet die MACD-Linie sie von unten, gilt das als Kaufsignal.</p><p>Der MACD ist also ein Durchschnitt von Durchschnitten. Er reagiert spät und liefert in Seitwärtsphasen viele falsche Signale.</p><h3>Bollinger-Bänder</h3><p>In der Mitte liegt der SMA 20. Oben und unten kommt je ein Band im Abstand von zwei Standardabweichungen dazu. Schwankt der Kurs stark, werden die Bänder breit. Ist er ruhig, werden sie eng.</p><p><b>Beispiel:</b> SMA 50 €, Standardabweichung 1,50 €. Oberes Band 53 €, unteres Band 47 €.</p><h3>Zwei gegensätzliche Nutzungen</h3><p><b>Rückkehr zur Mitte:</b> In einer Seitwärtsphase kaufen manche am unteren Band und verkaufen in der Mitte. <b>Ausbruch:</b> Sind die Bänder sehr eng, folgt oft eine größere Bewegung. Die Richtung verraten sie nicht.</p><p>Läuft der Kurs am oberen Band entlang, ist das im Trend ein Zeichen von Stärke und kein Grund zum Verkaufen.</p><h3>Zu viele Indikatoren</h3><p>RSI, MACD und Durchschnitte werden alle aus demselben Kurs berechnet. Sagen fünf davon dasselbe, hast du nicht fünf Beweise, sondern einen. Zwei reichen völlig.</p>",
    "k": "Fünf Indikatoren aus demselben Kurs sind nicht fünf Beweise. Nimm höchstens zwei.",
    "T": [
     "Enge Bollinger-Bänder zeigen eine ruhige Phase.",
     "Der MACD wird aus gleitenden Durchschnitten berechnet.",
     "Die meisten Indikatoren beruhen auf demselben Kurs und bestätigen sich daher nur scheinbar."
    ],
    "F": [
     "Enge Bollinger-Bänder verraten die Richtung des Ausbruchs.",
     "Je mehr Indikatoren, desto sicherer der Trade.",
     "Berührt der Kurs das obere Band, fällt er sofort."
    ]
   },
   {
    "id": "atr",
    "t": "ATR: Schwankung messen",
    "g": [
     "atrstop",
     "pos"
    ],
    "v": [
     "nh_91xnxMPA",
     "Gleitende Durchschnitte im Trading und wie man sie profitabel nutzen kann",
     "YouTube, zu Durchschnitten allgemein, ein gutes deutsches ATR-Video habe ich nicht gefunden"
    ],
    "x": "<p>Die ATR (Average True Range) sagt dir, wie weit sich ein Kurs an einem normalen Tag bewegt. Das ist einer der nützlichsten Werte überhaupt, weil er nichts vorhersagen will.</p><p>Für jeden Tag nimmt man die größte von drei Strecken: Hoch minus Tief, Hoch minus gestriger Schluss oder gestriger Schluss minus Tief. So werden auch Kurslücken erfasst. Der Durchschnitt über 14 Tage ist die ATR.</p><h3>Stops mit ATR</h3><p>Viele setzen den Stop 1,5 bis 3 ATR vom Einstieg entfernt. <b>Beispiel:</b> Einstieg 60 €, ATR 2 €, Faktor 2. Stop bei 60 − 4 = 56 €.</p><p>So bekommt jede Aktie einen Stop, der zu ihr passt. Ein ruhiger Versorger braucht wenig Platz, ein Krypto-Coin viel.</p><h3>Gleiche Regel, gerechte Größe</h3><p>Bei 20 € Risiko und 4 € Abstand kaufst du 5 Aktien. Bei einer ruhigeren Aktie mit 1 € Abstand wären es 20. Beide Trades riskieren dasselbe, obwohl die Positionen ganz verschieden groß sind.</p><h3>Realistische Ziele</h3><p>Bei 2 € ATR ist ein Ziel in 8 € Entfernung etwa vier volle Tagesbewegungen weg. Kurse laufen selten geradeaus, also brauchst du eher zwei bis drei Wochen Geduld.</p><h3>Wenn die ATR steigt</h3><p>Verdoppelt sich die Schwankung, halbiert sich bei gleichem Risiko deine Stückzahl. Wer in wilden Zeiten gleich viele Stücke kauft, verdoppelt heimlich sein Risiko.</p>",
    "k": "Die ATR macht aus „weit“ und „eng“ eine Zahl. Steigt sie, kaufst du weniger Stück.",
    "T": [
     "Die ATR misst die durchschnittliche Schwankung und keine Richtung.",
     "Steigt die ATR, sinkt bei gleichem Risiko die Stückzahl.",
     "Die True Range berücksichtigt auch Kurslücken."
    ],
    "F": [
     "Eine hohe ATR bedeutet, dass der Kurs steigt.",
     "Alle Aktien brauchen denselben Stop-Abstand in Prozent.",
     "Die ATR sagt das nächste Kursziel voraus."
    ]
   },
   {
    "id": "muster",
    "t": "Chartmuster",
    "g": [
     "trend",
     "rr"
    ],
    "v": [
     "uD39qouEHtg",
     "Was sind die wichtigsten Chartmuster im Trading? Einfach erklärt für Anfänger",
     "YouTube"
    ],
    "fig": {
     "p": [
      70,
      58,
      44,
      32,
      42,
      54,
      44,
      33,
      46,
      56,
      66,
      74
     ],
     "h": [
      [
       55,
       "Nackenlinie",
       "i"
      ]
     ],
     "m": [
      [
       3,
       "1. Tief"
      ],
      [
       7,
       "2. Tief"
      ]
     ]
    },
    "x": "<p>Chartmuster sind Formen, die sich wiederholen. Man teilt sie in Fortsetzung und Umkehr.</p><h3>Umkehrmuster</h3><p><b>Doppelboden (W):</b> Der Kurs fällt zweimal auf etwa dasselbe Tief. Steigt er über das Zwischenhoch, die Nackenlinie, gilt das Muster als bestätigt. <b>Doppeltop (M):</b> dasselbe auf dem Kopf. <b>Schulter-Kopf-Schulter:</b> drei Hochs, das mittlere ist das höchste.</p><h3>Fortsetzungsmuster</h3><p><b>Flagge:</b> Nach einem steilen Anstieg pendelt der Kurs leicht schräg gegen den Trend. Danach läuft er oft weiter. <b>Dreieck:</b> Die Schwankungen werden immer kleiner. Irgendwann bricht der Kurs aus.</p><h3>Das Ziel messen</h3><p>Beim Doppelboden nimmt man die Höhe vom Tief bis zur Nackenlinie und trägt sie nach oben ab. Tief 33 €, Nackenlinie 55 €, Höhe 22 €, rechnerisches Ziel 77 €. Das ist eine Faustregel und kein Versprechen.</p><h3>Der ehrliche Teil</h3><p>Menschen sehen überall Formen, auch in zufälligen Linien. Im Übungsdepot sind die Kurse zufällig, und du wirst trotzdem Flaggen und Doppelböden finden. Nimm das als Warnung.</p><p>Studien zu Chartmustern kommen zu gemischten Ergebnissen. Nach Kosten bleibt oft wenig übrig. Nutze Muster deshalb nicht als Beweis, sondern als Gerüst: Sie geben dir einen klaren Einstieg, einen klaren Stop und ein klares Ziel.</p>",
    "k": "Auch in reinem Zufall entstehen schöne Muster. Ein Muster liefert einen Plan, aber keinen Beweis.",
    "T": [
     "Ein Doppelboden gilt erst nach Überschreiten der Nackenlinie als bestätigt.",
     "Auch in zufälligen Kursen findet man scheinbare Muster.",
     "Eine Flagge ist ein Fortsetzungsmuster."
    ],
    "F": [
     "Chartmuster treffen fast immer ein.",
     "Ein Doppeltop ist ein Zeichen für weiter steigende Kurse.",
     "Ein Muster ersetzt den Stop-Loss."
    ]
   }
  ]
 },
 {
  "n": "Firmen und Wirtschaft",
  "i": "Zahlen, Bewertung, Zinsen und Nachrichten: was Kurse langfristig treibt.",
  "l": [
   {
    "id": "zahlen",
    "t": "Umsatz, Gewinn und Schulden",
    "g": [
     "marge",
     "eps"
    ],
    "v": [
     "L7p4GNu3C6U",
     "Börse Berlin 4U: Wie geht Aktienbewertung mit KGV und KCV? (Folge 13)",
     "Börse Berlin"
    ],
    "x": "<p>Jede börsennotierte Firma veröffentlicht regelmäßig Zahlen. Du musst kein Buchhalter sein, um das Wichtigste zu verstehen.</p><h3>Die Gewinn-und-Verlust-Rechnung</h3><p><b>Umsatz:</b> alles, was verkauft wurde. <b>Kosten:</b> Material, Löhne, Miete, Werbung. <b>Gewinn:</b> was nach allem übrig bleibt, auch nach Zinsen und Steuern.</p><p>Die <b>Gewinnmarge</b> ist Gewinn geteilt durch Umsatz. Ein Supermarkt verdient oft nur 2 bis 3 € an 100 € Umsatz, eine Softwarefirma kann 25 € oder mehr schaffen.</p><h3>Die Bilanz</h3><p>Links steht, was die Firma besitzt. Rechts steht, wem es gehört: den Eigentümern (Eigenkapital) oder den Gläubigern (Schulden). Die <b>Eigenkapitalquote</b> zeigt, wie viel ohne Schulden finanziert ist. Hohe Schulden sind gefährlich, wenn Zinsen steigen oder das Geschäft schwächelt.</p><h3>Der Cashflow</h3><p>Gewinn kann man in gewissen Grenzen schönrechnen, Geld auf dem Konto kaum. Macht eine Firma jahrelang Gewinn, aber es kommt kein Geld herein, ist Vorsicht angesagt.</p><h3>Der Gewinn je Aktie</h3><p>Teile den Gewinn durch die Anzahl der Aktien. 50 Mio. € Gewinn bei 25 Mio. Aktien sind 2 € je Aktie. Diese Zahl heißt EPS und taucht in jeder Nachricht zu Quartalszahlen auf.</p>",
    "k": "Umsatz ist Eitelkeit, Gewinn ist Meinung, Geld auf dem Konto ist Wirklichkeit.",
    "T": [
     "Die Gewinnmarge ist Gewinn geteilt durch Umsatz.",
     "Das EPS ist der Gewinn je Aktie.",
     "Hohe Schulden werden gefährlicher, wenn die Zinsen steigen."
    ],
    "F": [
     "Umsatz und Gewinn sind dasselbe.",
     "Eine Firma mit Gewinn kann nie in Geldnot kommen.",
     "Die Bilanz zeigt den Börsenkurs der letzten Jahre."
    ]
   },
   {
    "id": "kgv",
    "t": "KGV: teuer oder billig?",
    "g": [
     "kgv",
     "eps"
    ],
    "v": [
     "KSpS0agfzlo",
     "Aktienbewertung mit dem KGV (Erklärung in unter 3 Minuten!)",
     "YouTube"
    ],
    "x": "<p>Das Kurs-Gewinn-Verhältnis teilt den Kurs durch den Gewinn je Aktie. Kurs 60 €, Gewinn 4 € ergibt KGV 15. Anders gesagt: Bei gleichbleibendem Gewinn hätte die Firma deinen Kaufpreis nach 15 Jahren verdient.</p><h3>Ein hohes KGV ist nicht automatisch teuer</h3><p>Firma A hat KGV 10 und wächst nicht. Firma B hat KGV 30, verdoppelt ihren Gewinn aber in drei Jahren. Dann liegt B auf Basis des künftigen Gewinns bei 15. Der Markt bezahlt Erwartungen.</p><h3>Ein niedriges KGV ist nicht automatisch billig</h3><p>Bricht der Gewinn im nächsten Jahr ein, war das KGV eine Täuschung. Das heißt Value Trap. Besonders bei Autobauern, Chemie oder Rohstoffen ist das KGV am Höhepunkt niedrig und in der Krise hoch.</p><h3>Richtig vergleichen</h3><p>Vergleiche nur Firmen derselben Branche oder eine Firma mit ihrer eigenen Vergangenheit. Macht eine Firma Verlust, gibt es kein sinnvolles KGV. Dann nutzt man manchmal das KUV, also Kurs durch Umsatz je Aktie.</p><h3>Wozu braucht das ein Trader?</h3><p>Für einen Trade über fünf Tage ist das KGV fast egal. Es hilft dir aber zu verstehen, warum eine teuer bewertete Aktie bei kleinster Enttäuschung um 20 % fällt: In ihrem Preis steckte schon Perfektion.</p>",
    "k": "Das KGV misst Erwartungen. Je höher es ist, desto härter wird eine Enttäuschung bestraft.",
    "T": [
     "Das KGV teilt den Kurs durch den Gewinn je Aktie.",
     "Firmen mit Verlust haben kein sinnvolles KGV.",
     "Ein niedriges KGV kann eine Falle sein, wenn der Gewinn bald einbricht."
    ],
    "F": [
     "Eine Aktie mit niedrigem KGV ist immer ein guter Kauf.",
     "Das KGV sagt, um wie viel der Kurs morgen steigt.",
     "KGVs vergleicht man am besten quer über alle Branchen."
    ]
   },
   {
    "id": "quartal",
    "t": "Quartalszahlen",
    "g": [
     "surprise",
     "gap"
    ],
    "v": [
     "ebEvSJyJcZc",
     "Einfach erklärt: So wendest Du das KGV richtig an!",
     "YouTube, als Wiederholung zur Bewertung"
    ],
    "x": "<p>Viele Firmen legen alle drei Monate Zahlen vor. Das sind die Tage, an denen Aktien über Nacht um 10 oder 20 % springen.</p><h3>Nicht gut oder schlecht zählt, sondern besser oder schlechter</h3><p>Analysten schätzen vorher den Gewinn. Der Durchschnitt heißt Konsens. Schätzen alle 2,00 € je Aktie und es werden 2,20 €, ist das eine positive Überraschung von 10 %. Werden es 1,90 €, fällt die Aktie vielleicht, obwohl 1,90 € ein Rekord ist.</p><h3>Der Ausblick ist oft wichtiger</h3><p>Die Zahlen beschreiben die Vergangenheit. Die Prognose der Firma für das nächste Jahr beschreibt die Zukunft. Viele Aktien drehen erst in der Telefonkonferenz, wenn dieser Ausblick kommt.</p><h3>Was bedeutet das für deinen Trade?</h3><p>Prüfe vor jedem Einstieg den nächsten Termin. Er steht im Finanzkalender der Firma. Hältst du über den Termin, schützt dein Stop nicht, weil die Aktie darüber hinwegspringt.</p><p>Du hast drei Möglichkeiten: vorher schließen, die Position stark verkleinern oder bewusst wetten. Die dritte ist Glücksspiel. Viele erfahrene Trader wählen die erste.</p><h3>Die Bewegung danach</h3><p>Forscher haben beobachtet, dass Aktien nach großen Überraschungen oft noch einige Wochen in dieselbe Richtung weiterlaufen. Der Effekt ist über die Jahre schwächer geworden.</p>",
    "k": "Schau vor jedem Aktien-Trade nach dem nächsten Zahlentermin. Über Nacht hilft dir kein Stop.",
    "T": [
     "Der Kurs reagiert vor allem auf die Abweichung von den Erwartungen.",
     "Der Durchschnitt der Analystenschätzungen heißt Konsens.",
     "Nach Quartalszahlen entstehen oft große Kurslücken."
    ],
    "F": [
     "Ein Rekordgewinn lässt den Kurs immer steigen.",
     "Ein Stop-Loss schützt sicher vor Lücken nach Quartalszahlen.",
     "Der Ausblick einer Firma ist für den Kurs unwichtig."
    ]
   },
   {
    "id": "makro",
    "t": "Zinsen, Inflation und Konjunktur",
    "g": [
     "infl",
     "zins"
    ],
    "n": "Zu diesem Thema ist die Seite „Bildung“ der Deutschen Bundesbank besser als die meisten Videos. Such dort nach Leitzins und Geldpolitik.",
    "x": "<p>Zinsen sind wie die Schwerkraft für Kurse. Steigen sie, drückt das auf fast alles.</p><h3>Warum ist das so?</h3><p><b>Alternative:</b> Gibt es 4 % sicher auf dem Konto, muss eine Aktie mehr bieten. <b>Kosten:</b> Kredite werden teurer, Firmen verdienen weniger. <b>Bewertung:</b> Gewinne in ferner Zukunft sind heute weniger wert. Das trifft Wachstumsfirmen und Krypto besonders hart.</p><h3>Wer legt den Zins fest?</h3><p>In der Eurozone die Europäische Zentralbank (EZB), in den USA die Federal Reserve (Fed). Beide wollen die Inflation bei etwa 2 % halten. Ist sie höher, erhöhen sie eher die Zinsen.</p><h3>Termine, die alles bewegen</h3><p>Zinsentscheidungen, US-Inflationsdaten (CPI) und der US-Arbeitsmarktbericht, meist am ersten Freitag im Monat um 14:30 Uhr deutscher Zeit. In diesen Minuten springen Kurse wild, und Spreads werden breit. Anfänger sollten dann keine neuen Trades öffnen.</p><h3>Auch hier zählt die Erwartung</h3><p>Erhöht die EZB den Zins genau wie erwartet, passiert oft wenig. Überraschungen bewegen den Markt, nicht die Nachricht selbst.</p><h3>Krypto hängt mit dran</h3><p>Bitcoin wurde lange als unabhängig verkauft. In den letzten Jahren fiel er in Stressphasen oft zusammen mit Technologieaktien. Verlass dich also nicht darauf, dass Krypto dein Aktiendepot schützt.</p>",
    "k": "Kenne die großen Termine der Woche. Um Zinsentscheidungen und Inflationsdaten herum eröffnest du nichts Neues.",
    "T": [
     "Steigende Zinsen belasten besonders Wachstumsaktien und Krypto.",
     "Die EZB strebt eine Inflation von etwa 2 % an.",
     "Bei wichtigen Wirtschaftsdaten werden Spreads oft breiter."
    ],
    "F": [
     "Steigende Zinsen sind gut für alle Aktien.",
     "Eine erwartete Zinserhöhung löst immer einen Crash aus.",
     "Bitcoin steigt immer, wenn Aktien fallen."
    ]
   },
   {
    "id": "news",
    "t": "Nachrichten handeln",
    "g": [
     "gap",
     "spread"
    ],
    "n": "Hier gibt es bewusst kein Video. Viele Videos zu diesem Thema wollen dir ein Signal oder einen Kurs verkaufen. Übe stattdessen, eine Meldung bis zur Originalquelle zurückzuverfolgen.",
    "x": "<p>„Buy the rumor, sell the news“ ist eine alte Regel: Kaufe das Gerücht, verkaufe die Nachricht. Dahinter steckt, dass Erwartungen schon vor der offiziellen Meldung im Kurs landen. Kommt die gute Nachricht, gibt es niemanden mehr, der noch kaufen will.</p><h3>Du bist nicht schnell genug</h3><p>Computer lesen Meldungen in Bruchteilen einer Sekunde. Bis du auf dem Handy eine Push-Nachricht siehst, ist die erste Bewegung vorbei. Wer dann hinterherspringt, kauft oft am höchsten Punkt.</p><h3>Was du trotzdem tun kannst</h3><p>Warte, bis sich der Kurs beruhigt. Frage dann: Ändert diese Nachricht wirklich etwas am Geschäft? Hat sich nach ein bis zwei Tagen ein neuer Trend gebildet? Dann handelst du nach deinen normalen Regeln.</p><h3>Quellen prüfen</h3><p>Sieh nach, wer etwas sagt und was er davon hat. Ein Influencer, der einen Coin empfiehlt, besitzt ihn oft selbst und verkauft an seine Zuschauer. Das heißt Pump and Dump. Echte Firmenmeldungen stehen auf der Seite „Investor Relations“ der Firma.</p><h3>Drei Fragen vor jedem Nachrichten-Trade</h3><ol><li>Ist es eine Originalquelle oder nur ein Screenshot?</li><li>Wie weit ist der Kurs schon gelaufen?</li><li>Wo wäre mein Stop, und passt die Größe dazu?</li></ol><p>Kannst du eine Frage nicht beantworten, lässt du es.</p>",
    "k": "Siehst du die Nachricht auf dem Handy, ist die schnelle Bewegung schon vorbei.",
    "T": [
     "Erwartungen sind oft schon vor der offiziellen Meldung im Kurs enthalten.",
     "Bei Pump and Dump wird ein Kurs hochgeredet, um selbst zu verkaufen.",
     "Computer reagieren auf Meldungen schneller als jeder Mensch."
    ],
    "F": [
     "Wer eine Push-Nachricht bekommt, handelt schneller als der Markt.",
     "Empfehlungen von Influencern sind immer unabhängig.",
     "Nach einer guten Nachricht ist es nie zu spät zum Kaufen."
    ]
   }
  ]
 },
 {
  "n": "Krypto, Memecoins, China, Hebel",
  "i": "Deine Wunschmärkte, mit ihren besonderen Gefahren.",
  "l": [
   {
    "id": "krypto",
    "old": 10,
    "t": "Krypto verstehen",
    "g": [
     "tax2",
     "pct"
    ],
    "more": "<h3>Die wichtigsten Arten</h3><p><b>Bitcoin:</b> der älteste Coin, höchstens 21 Millionen Stück. <b>Ethereum:</b> eine Plattform, auf der Programme laufen, sogenannte Smart Contracts. <b>Stablecoins:</b> sollen immer einen Dollar wert sein. Das klappt meistens, aber nicht immer: TerraUSD brach 2022 völlig zusammen. <b>Altcoins:</b> alles andere, mit sehr unterschiedlicher Qualität.</p><h3>Börse oder eigene Wallet?</h3><p>Lässt du Coins auf der Börse, ist es bequem, aber du vertraust ihr. 2022 ging die große Börse FTX pleite, und Kunden kamen lange nicht an ihr Geld. In der eigenen Wallet hast du die Kontrolle. Verlierst du den Schlüssel, ist aber alles weg.</p><h3>Regulierung</h3><p>In der EU gilt die Verordnung MiCA. Anbieter brauchen eine Zulassung. Das schützt vor manchen Betrügern, aber nicht vor fallenden Kursen.</p>",
    "T": [
     "Auch der Tausch von einem Coin in einen anderen zählt steuerlich als Verkauf.",
     "Wer die Seed Phrase kennt, kontrolliert die Coins.",
     "Auch Stablecoins können ihren festen Wert verlieren."
    ],
    "F": [
     "Krypto-Gewinne sind in Deutschland immer steuerfrei.",
     "Der Support einer Börse darf nach deiner Seed Phrase fragen.",
     "Coins auf einer Börse sind durch die Einlagensicherung geschützt."
    ],
    "x": "<p>Eine Kryptowährung ist ein digitaler Wert, der in einer gemeinsamen Datenbank verwaltet wird, der Blockchain. Hinter einem Coin steht meist keine Firma mit Gewinn. Sein Preis hängt davon ab, was andere dafür zahlen wollen.</p><p>Krypto wird rund um die Uhr gehandelt, auch am Wochenende. Große Coins schwanken deutlich stärker als breite Aktienindizes, und Einbrüche um mehr als die Hälfte gab es schon mehrfach. Du trägst zusätzliche Risiken: Die Börse kann pleitegehen oder gehackt werden, und wer deinen geheimen Schlüssel hat, hat deine Coins.</p><p><b>Steuern (Stand 2026):</b> Verkaufst du direkt gehaltene Coins nach mehr als einem Jahr, ist der Gewinn steuerfrei. Innerhalb eines Jahres zählt dein persönlicher Steuersatz, sobald deine Gewinne aus allen privaten Verkäufen 1.000 € erreichen. Dann ist der ganze Gewinn steuerpflichtig. Auch der Tausch von Coin zu Coin zählt. Über Änderungen wird diskutiert, prüfe die Regeln also vor dem Start noch einmal.</p>",
    "k": "Gib deine Wiederherstellungswörter (Seed Phrase) niemals weiter. Kein echter Support fragt danach.",
    "q": [
     [
      "Du tauschst nach drei Monaten Coin A mit Gewinn gegen Coin B. Zählt das steuerlich?",
      [
       "Nein, erst der Verkauf in Euro",
       "Ja, auch ein Tausch gilt als Verkauf",
       "Nur bei Memecoins"
      ],
      1,
      "Jeder Tausch ist ein Verkauf des alten Coins. Deshalb brauchst du eine lückenlose Liste."
     ],
     [
      "Jemand vom „Support“ bittet um deine Seed Phrase. Was tust du?",
      [
       "Nur die Hälfte senden",
       "Senden, wenn die Seite echt aussieht",
       "Nicht senden und den Kontakt beenden"
      ],
      2,
      "Wer die Wörter kennt, kann alles abziehen. Zurückholen lässt sich das praktisch nicht."
     ]
    ],
    "v": [
     "blMoryQcfUM",
     "Kryptowährung einfach erklärt",
     "explainity, schon älter, für die Grundlagen"
    ]
   },
   {
    "id": "meme",
    "old": 11,
    "t": "Memecoins: Wette statt Anlage",
    "g": [
     "recover",
     "pos"
    ],
    "more": "<h3>So läuft ein typischer Memecoin</h3><p>Jemand erstellt den Coin in wenigen Minuten und fast kostenlos. Die Ersteller und ihre Freunde kaufen zuerst. Dann folgt Werbung auf X, TikTok und Telegram. Der Kurs steigt um Hunderte Prozent, und die Screenshots locken weitere Käufer. An diese verkaufen die Ersten ihre Coins. Danach fällt der Kurs um 80 bis 99 %.</p><h3>Rechne nach</h3><p>Nach −90 % müsste sich der Kurs verzehnfachen, damit du wieder bei null bist. Das passiert bei den wenigsten.</p><h3>Wenn du es trotzdem ausprobierst</h3><p>Nimm einen Betrag, den du auch für einen Kinoabend ausgibst. Nutze eine eigene Wallet nur dafür, in der sonst nichts liegt. Und lege vorher fest, wann du verkaufst, zum Beispiel den Einsatz bei Verdopplung.</p>",
    "T": [
     "Bei einem Rug Pull ziehen die Ersteller das Geld ab.",
     "Bei Memecoins ist der Totalverlust ein realistischer Fall.",
     "Nach 90 % Verlust müsste sich der Kurs verzehnfachen, um wieder bei null zu sein."
    ],
    "F": [
     "Ein Stop-Loss schützt zuverlässig vor einem Rug Pull.",
     "Viele Follower beweisen, dass ein Coin seriös ist.",
     "Ein Memecoin für 0,0001 € ist günstiger bewertet als eine Aktie für 100 €."
    ],
    "x": "<p>Memecoins leben von Witz, Hype und Aufmerksamkeit. Es gibt keinen Gewinn und meist kein Produkt. Du verdienst nur, wenn nach dir jemand noch mehr zahlt.</p><p>Typische Falle ist der Rug Pull: Die Ersteller halten viele Coins oder kontrollieren das Geld im Handelstopf, ziehen es ab, und der Kurs fällt in Minuten fast auf null. Ein Stop-Loss hilft dann kaum, weil niemand mehr kauft.</p><p>Auf der Plattform Pump.fun machte im März 2026 laut Dune-Daten etwa die Hälfte der rund 1,4 Millionen Wallets Verlust. Rund 96 % verloren oder gewannen weniger als 500 $. Das schwankt stark von Monat zu Monat.</p><p><b>Warnzeichen:</b> wenige Wallets halten fast alles, anonyme Macher, Druck in Telegram-Gruppen, versprochene Gewinne, Werbung durch Influencer, Verkauf technisch gesperrt.</p>",
    "k": "Rechne bei einem Memecoin den ganzen Einsatz als Verlust. Bei 2.000 € und 1 % Risiko sind das höchstens 20 €.",
    "q": [
     [
      "Warum schützt ein Stop-Loss beim Rug Pull kaum?",
      [
       "Weil Käufer fehlen und der Kurs sofort abstürzt",
       "Weil Stops verboten sind",
       "Weil Memecoins nicht fallen können"
      ],
      0,
      "Der Stop löst aus, aber es gibt kaum jemanden, der dir den Coin abkauft."
     ],
     [
      "Konto 2.000 €, 1 % Risiko. Wie viel steckst du höchstens in einen Memecoin?",
      [
       "200 €",
       "20 €",
       "100 € mit Stop bei 20 %"
      ],
      1,
      "Weil der Totalverlust realistisch ist, ist dein Einsatz gleich dein Risiko."
     ]
    ],
    "n": "Für dieses Thema habe ich kein gutes deutsches Video gefunden. Viele Treffer auf YouTube sind Anleitungen von Betrügern. Verbinde deine Wallet nie mit einer Seite aus so einem Video."
   },
   {
    "id": "china",
    "old": 12,
    "t": "China-Aktien",
    "g": [
     "fx",
     "gap"
    ],
    "more": "<h3>Drei Arten von China-Aktien</h3><p><b>A-Aktien</b> werden in Shanghai und Shenzhen gehandelt, in der Landeswährung. <b>H-Aktien</b> sind chinesische Firmen an der Börse Hongkong. <b>ADRs</b> werden in den USA in Dollar gehandelt.</p><p>Die Börse Hongkong läuft nach deutscher Winterzeit etwa von 2:30 bis 9 Uhr. Wenn du aufstehst, ist der Handel fast vorbei.</p><h3>Das Risiko mit dem Delisting</h3><p>Zwischen den USA und China gibt es immer wieder Streit über Prüfberichte und Sanktionen. Firmen können von US-Börsen genommen werden, so wie der Fahrdienst Didi 2022. Anteile lassen sich dann oft nach Hongkong tauschen, aber das kostet Zeit und Nerven.</p><h3>Einfacher Einstieg</h3><p>Wer an China glaubt, muss keine einzelne Firma wählen. Ein breiter China- oder Schwellenländer-ETF verteilt das Firmenrisiko. Das politische Risiko bleibt.</p>",
    "T": [
     "Chinesische Internetfirmen nutzen oft eine VIE-Struktur.",
     "H-Aktien werden in Hongkong gehandelt.",
     "Kurslücken am Morgen sind bei China-Aktien häufig."
    ],
    "F": [
     "China-Aktien sind vor politischen Eingriffen geschützt.",
     "Ein ADR ist dasselbe wie eine deutsche Aktie.",
     "Die Börse Hongkong öffnet zur gleichen Zeit wie Xetra."
    ],
    "x": "<p>Firmen wie Tencent oder Alibaba sind riesig. Trotzdem handeln ihre Aktien oft mit Risiken, die du bei deutschen Aktien so nicht hast.</p><p><b>Politik:</b> Der Staat kann Regeln über Nacht ändern. 2021 verbot China gewinnorientierte Nachhilfe in Schulfächern, und die Aktien der Anbieter brachen ein.</p><p><b>Was du besitzt:</b> Oft kaufst du ein ADR, also einen Hinterlegungsschein, oder Anteile an einer Firma im Ausland. Diese hat bei vielen Internetkonzernen nur Verträge mit dem chinesischen Unternehmen. Das heißt VIE-Struktur. Vor Gericht ist unklar, was diese Verträge wert sind.</p><p><b>Zeit und Währung:</b> Hongkong handelt, während du schläfst. Deshalb öffnet die Aktie in Deutschland oft mit einer Lücke. Dazu schwankt der Wechselkurs.</p>",
    "k": "Bei China-Aktien sind Kurslücken normal. Plane kleinere Positionen, denn dein Stop kann übersprungen werden.",
    "q": [
     [
      "Was besitzt du bei einer VIE-Struktur?",
      [
       "Direkt Anteile an der Firma in China",
       "Anteile an einer Auslandsfirma mit Verträgen",
       "Eine Staatsanleihe"
      ],
      1,
      "Dir gehört die Auslandsfirma, nicht das eigentliche Geschäft in China."
     ],
     [
      "Warum öffnen China-Aktien bei uns oft mit einer Lücke?",
      [
       "In Asien wurde nachts schon gehandelt",
       "Deutsche Börsen machen Fehler",
       "Wegen der Dividende"
      ],
      0,
      "Nachrichten und Kurse aus Hongkong sind morgens schon da."
     ]
    ],
    "v": [
     "UXztCpVg-bo",
     "Investieren in China: Die größten Risiken & Probleme chinesischer Aktien erklärt!",
     "Finanzfluss, von 2022"
    ]
   },
   {
    "id": "hebel",
    "old": 13,
    "t": "Wie ein Hebel wirkt",
    "g": [
     "lever",
     "mcost"
    ],
    "more": "<h3>Ein Trade, zwei Enden</h3><p>Du hast 500 € und bist von einer Aktie überzeugt. Ohne Hebel kaufst du für 500 €. Fällt sie um 8 %, hast du 460 €. Mit Hebel 5 bewegst du 2.500 €. Fällt sie um 8 %, verlierst du 200 € und hast noch 300 €. Dieselbe Aktie, derselbe Tag, aber fünfmal so viel Schmerz.</p><h3>Die Zinsen</h3><p>Geliehen sind hier 2.000 €. Bei 7 % im Jahr kostet das rund 0,38 € am Tag. Nach 60 Tagen sind das etwa 23 €, also 4,6 % deines Einsatzes.</p><h3>Wann nutzen Profis Hebel?</h3><p>Nicht um mehr zu riskieren, sondern um weniger Geld zu binden. Das Risiko pro Trade bleibt bei 1 %. Der Hebel sorgt nur dafür, dass das restliche Geld frei bleibt.</p>",
    "T": [
     "Ein Hebel vergrößert Gewinne und Verluste gleich stark.",
     "Für Privatkunden ist der Hebel bei Krypto-CFDs auf 2 begrenzt.",
     "Für geliehenes Geld fallen laufend Zinsen an."
    ],
    "F": [
     "Ein Hebel vergrößert nur die Gewinne.",
     "Für Privatkunden ist bei Aktien-CFDs in der EU ein Hebel von 100 erlaubt.",
     "Hebelprodukte eignen sich am besten für jahrelanges Halten."
    ],
    "x": "<p>Mit einem Hebel bewegst du mehr Geld, als du einsetzt. Dein Einsatz heißt Margin. Gewinn und Verlust werden auf die ganze Position gerechnet.</p><p><b>Beispiel:</b> 100 € Margin, Hebel 5, also 500 € Position. Steigt die Aktie um 4 %, gewinnst du 20 €, das sind 20 % auf deinen Einsatz. Fällt sie um 4 %, verlierst du 20 €.</p><p>Für Privatkunden begrenzt die BaFin den Hebel bei CFDs: bei einzelnen Aktien auf 5, bei Krypto auf 2. Dein Verlust ist dabei auf dein CFD-Konto begrenzt. Anbieter, die dir Hebel 100 auf Krypto versprechen, halten sich nicht an diese Regeln.</p><p>Für das geliehene Geld zahlst du jeden Tag Zinsen. Hebel lohnt sich deshalb selten für langes Halten.</p>",
    "k": "Ein Hebel macht eine schlechte Strategie nicht besser. Du verlierst nur schneller.",
    "q": [
     [
      "200 € Margin, Hebel 5, die Aktie fällt um 3 %. Wie viel verlierst du?",
      [
       "6 €",
       "15 €",
       "30 €"
      ],
      2,
      "Die Position ist 1.000 € groß. 3 % davon sind 30 €, also 15 % deines Einsatzes."
     ],
     [
      "Wie hoch ist der Hebel für Privatkunden bei Krypto-CFDs höchstens?",
      [
       "2",
       "5",
       "100"
      ],
      0,
      "Je stärker ein Markt schwankt, desto niedriger ist die Grenze."
     ]
    ],
    "v": [
     "SpEOMWkLReI",
     "CFDs einfach erklärt: Hebel, Margin und Risiko",
     "YouTube"
    ]
   },
   {
    "id": "liq",
    "old": 14,
    "t": "Hebel, Stop und Zwangsverkauf",
    "g": [
     "liq",
     "lever"
    ],
    "more": "<h3>Die Faustformel</h3><p>Wird bei der Hälfte der Margin geschlossen, liegt die Grenze bei etwa 50 % geteilt durch den Hebel. Hebel 2 ergibt 25 %, Hebel 3 etwa 16,7 %, Hebel 5 ergibt 10 %.</p><h3>Cross und Isolated Margin</h3><p>Auf Kryptobörsen begegnen dir zwei Einstellungen. Bei <b>Isolated</b> haftet nur der Betrag, den du dem Trade zugeteilt hast. Bei <b>Cross</b> haftet dein gesamtes Guthaben dort. Ein einziger schlechter Trade kann dann alles mitnehmen.</p><h3>Nicht nachschießen</h3><p>Viele zahlen Geld nach, um den Zwangsverkauf zu verhindern. Damit wird ein Verlust größer, den dein Plan längst beendet hätte. Wenn die Position nur mit neuem Geld überlebt, war sie zu groß.</p>",
    "T": [
     "Bei Hebel 5 reichen etwa 10 % Kursverlust für den Zwangsverkauf.",
     "Bei Cross Margin haftet das gesamte Guthaben auf dem Margin-Konto.",
     "Der eigene Stop sollte deutlich vor dem Zwangsverkauf liegen."
    ],
    "F": [
     "Bei einem drohenden Zwangsverkauf zahlt man am besten immer Geld nach.",
     "Ein höherer Hebel gibt der Position mehr Platz nach unten.",
     "Bei Isolated Margin haftet immer das ganze Konto."
    ],
    "x": "<p>Verlierst du zu viel, schließt der Anbieter deine Position automatisch. In der EU passiert das bei CFDs spätestens, wenn nur noch die Hälfte der nötigen Margin da ist.</p><div class=\"key\"><p><b>Hebel 5:</b> Schluss bei etwa −10 % im Kurs<br><b>Hebel 2:</b> Schluss bei etwa −25 % im Kurs</p></div><p>Bei Krypto sind 10 % an einem Tag nicht ungewöhnlich. Deine Idee kann also richtig sein, und du fliegst trotzdem vorher raus.</p><p>Dein Stop gehört deshalb deutlich vor den Zwangsverkauf. Und die Positionsgröße rechnest du wie immer: erlaubter Verlust geteilt durch Abstand zum Stop. Der Hebel ändert nur, wie viel Geld gebunden ist. Er ist kein Grund, mehr zu riskieren.</p>",
    "k": "Erst Stop, dann Stückzahl, zuletzt der Hebel. Nie andersherum.",
    "q": [
     [
      "Hebel 5, Einstieg 100 €. Wo wird etwa zwangsverkauft?",
      [
       "Bei 50 €",
       "Bei 90 €",
       "Bei 99 €"
      ],
      1,
      "Deine Margin ist 20 €. Bei 10 € Verlust ist die Hälfte weg, also bei 90 €."
     ],
     [
      "Du erhöhst den Hebel von 1 auf 5. Wie änderst du die Stückzahl bei gleichem Stop?",
      [
       "Gar nicht",
       "Mal fünf",
       "Mal zwei"
      ],
      0,
      "Gleicher Stop und gleiches erlaubtes Risiko ergeben die gleiche Stückzahl. Es ist nur weniger Geld gebunden."
     ]
    ],
    "v": [
     "AC4U9UAHByQ",
     "CFDs erklärt für Anfänger",
     "YouTube"
    ]
   }
  ]
 },
 {
  "n": "Hebelprodukte für Fortgeschrittene",
  "i": "Knock-outs, Optionen und Futures: verstehen, bevor du sie anfasst.",
  "l": [
   {
    "id": "ko",
    "t": "Knock-outs und Faktor-Zertifikate",
    "g": [
     "ko",
     "lever"
    ],
    "v": [
     "LVqWBo9HylY",
     "Knockout Zertifikate - Einfach erklärt",
     "YouTube"
    ],
    "x": "<p>Knock-outs, auch Turbos genannt, sind in Deutschland sehr beliebt. Eine Bank gibt sie heraus. Du zahlst nur einen Teil des Basiswerts, den Rest finanziert die Bank.</p><h3>So rechnet man</h3><p>Aktie 100 €, Finanzierungslevel 80 €, Bezugsverhältnis 1. Ein Turbo-Long kostet dann etwa 100 − 80 = 20 €. Der Hebel ist 100 ÷ 20 = 5. Steigt die Aktie auf 104 €, ist der Schein 24 € wert, also 20 % mehr.</p><h3>Die Barriere</h3><p>Berührt der Kurs die Knock-out-Schwelle, verfällt der Schein sofort, fast immer wertlos. Danach kann die Aktie steigen, so viel sie will: Du bist raus. Je höher der Hebel, desto näher liegt die Schwelle.</p><h3>Versteckte Kosten</h3><p>Die Bank schlägt jeden Tag Zinsen auf das Finanzierungslevel auf. Die Schwelle wandert also langsam auf den Kurs zu. Dazu kommt der Spread, den die Bank selbst bestimmt.</p><h3>Faktor-Zertifikate</h3><p>Sie haben jeden Tag denselben Hebel, zum Beispiel 4. In Seitwärtsphasen verlieren sie Wert, wie ein Hebel-ETF, nur schneller. Sie sind höchstens für sehr kurze Zeit gedacht.</p><h3>Emittentenrisiko</h3><p>Geht die Bank pleite, ist dein Schein wertlos, egal wo die Aktie steht. 2008 verloren viele Deutsche so Geld mit Zertifikaten von Lehman Brothers.</p><p>Rechne bei Knock-outs den ganzen Einsatz als Risiko. Dann ist die Positionsgröße von selbst klein genug.</p>",
    "k": "Ein Knock-out verzeiht nichts: einmal berührt, für immer weg. Dein Einsatz ist dein Risiko.",
    "T": [
     "Berührt der Kurs die Schwelle, verfällt ein Knock-out-Schein.",
     "Zertifikate tragen das Pleiterisiko der herausgebenden Bank.",
     "Je höher der Hebel eines Turbos, desto näher liegt die Schwelle."
    ],
    "F": [
     "Nach einem Knock-out lebt der Schein wieder auf, wenn der Kurs zurückkommt.",
     "Zertifikate sind durch die Einlagensicherung geschützt.",
     "Faktor-Zertifikate eignen sich gut für lange Seitwärtsphasen."
    ]
   },
   {
    "id": "option",
    "t": "Optionen: Call und Put",
    "g": [
     "optcall",
     "optput"
    ],
    "v": [
     "5bmbaxa82QU",
     "Call-Option und Put-Option einfach erklärt",
     "YouTube"
    ],
    "x": "<p>Eine Option ist ein Recht, aber keine Pflicht. Ein <b>Call</b> gibt dir das Recht, eine Aktie bis zu einem Datum zu einem festen Preis zu kaufen. Ein <b>Put</b> gibt dir das Recht, sie zu einem festen Preis zu verkaufen. Der feste Preis heißt Strike oder Basispreis. Für das Recht zahlst du eine Prämie.</p><h3>Wie eine Reservierung</h3><p>Du zahlst 5 €, um ein Fahrrad drei Monate lang für 100 € kaufen zu dürfen. Kostet es dann 130 €, nutzt du das Recht: 130 − 100 − 5 = 25 € Gewinn. Kostet es 80 €, lässt du das Recht verfallen und verlierst nur die 5 €.</p><h3>Break-even</h3><p>Beim Call ist das Strike plus Prämie, hier 105 €. Beim Put ist es Strike minus Prämie. Erst dahinter verdienst du am Laufzeitende.</p><h3>Zwei Bestandteile des Preises</h3><p><b>Innerer Wert:</b> was du sofort hättest, wenn du ausübst. Aktie 110 €, Strike 100 €, also 10 €. <b>Zeitwert:</b> der Rest, also die Hoffnung auf mehr. Er schrumpft jeden Tag und ist am Ende null.</p><h3>Käufer und Verkäufer</h3><p>Als Käufer verlierst du höchstens die Prämie. Als Verkäufer bekommst du die Prämie und trägst das Risiko. Beim Verkauf eines ungedeckten Calls ist der mögliche Verlust unbegrenzt. Lass davon die Finger.</p><h3>Option oder Optionsschein?</h3><p>Optionen werden an Terminbörsen gehandelt, meist für 100 Aktien auf einmal. Optionsscheine gibt eine Bank heraus. Sie sind kleiner gestückelt, aber oft teurer und mit Emittentenrisiko.</p>",
    "k": "Als Optionskäufer musst du bei Richtung, Stärke und Zeitpunkt recht haben. Eins davon falsch reicht zum Verlieren.",
    "T": [
     "Wer eine Option kauft, kann höchstens die Prämie verlieren.",
     "Ein Put gewinnt, wenn der Kurs des Basiswerts fällt.",
     "Der Zeitwert einer Option ist am Laufzeitende null."
    ],
    "F": [
     "Der Käufer einer Option muss sie immer ausüben.",
     "Der Verkauf eines ungedeckten Calls hat ein begrenztes Risiko.",
     "Ein Call gewinnt, wenn der Kurs fällt."
    ]
   },
   {
    "id": "griechen",
    "t": "Was Optionspreise bewegt",
    "g": [
     "optcall",
     "delta"
    ],
    "v": [
     "VG6cZIaJYWQ",
     "Termingeschäfte Option Optionsschein verständlich erklärt",
     "YouTube"
    ],
    "x": "<p>Viele Anfänger kaufen einen Call, die Aktie steigt, und sie machen trotzdem Verlust. Der Grund liegt in den „Griechen“. Das sind Kennzahlen, die zeigen, wie der Optionspreis reagiert.</p><p><b>Delta:</b> Um wie viel ändert sich die Option, wenn die Aktie um 1 € steigt? Delta 0,50 heißt etwa 0,50 € je Aktie. Grob gesehen ist das Delta auch die Chance, dass ein Call am Ende im Geld liegt.</p><p><b>Theta:</b> Was kostet dich ein Tag Warten? Theta −0,05 heißt 5 Cent Verlust am Tag. Kurz vor dem Ende beschleunigt sich das.</p><p><b>Vega:</b> Wie stark reagiert der Preis auf die erwartete Schwankung?</p><p><b>Gamma:</b> Wie schnell ändert sich das Delta selbst?</p><h3>Die Falle vor Quartalszahlen</h3><p>Vor Zahlen erwarten alle eine große Bewegung. Optionen sind dann teuer, weil die <b>implizite Volatilität</b> hoch ist. Nach den Zahlen fällt diese Erwartung zusammen. Das heißt IV-Crush. Steigt die Aktie nur um 3 %, kann dein Call trotzdem 30 % verlieren.</p><h3>Einfache Kombinationen</h3><p><b>Protective Put:</b> Du besitzt die Aktie und kaufst einen Put als Versicherung. <b>Covered Call:</b> Du besitzt die Aktie und verkaufst einen Call darauf. Du bekommst die Prämie, gibst aber große Gewinne ab. <b>Bull Call Spread:</b> Du kaufst einen Call und verkaufst einen mit höherem Strike. Das ist billiger, dafür ist der Gewinn begrenzt.</p><p>Das ist Stoff für später. Merk dir vor allem: Bei Optionen läuft immer eine Uhr gegen den Käufer.</p>",
    "k": "Die Aktie steigt und der Call fällt: Das ist bei Optionen normal, wenn die Erwartung vorher zu hoch war.",
    "T": [
     "Das Delta zeigt, wie stark eine Option auf den Basiswert reagiert.",
     "Theta beschreibt den Zeitwertverlust pro Tag.",
     "Nach Quartalszahlen kann die implizite Volatilität stark fallen."
    ],
    "F": [
     "Steigt die Aktie, steigt ein Call in jedem Fall.",
     "Eine hohe implizite Volatilität macht Optionen billig.",
     "Theta arbeitet für den Käufer einer Option."
    ]
   },
   {
    "id": "future",
    "t": "Futures und Funding Rate",
    "g": [
     "funding",
     "future"
    ],
    "n": "Die meisten Videos hierzu werben für ausländische Kryptobörsen mit hohem Hebel. Deshalb verlinke ich keins. Übe die Rechnungen im Fragentrainer.",
    "x": "<p>Ein <b>Future</b> ist ein Vertrag, etwas zu einem festen Preis an einem festen Tag zu kaufen oder zu verkaufen. Anders als bei einer Option bist du verpflichtet. Ursprünglich sicherten Bauern damit den Preis ihrer Ernte ab.</p><h3>Punkte und Geld</h3><p>Jeder Future hat einen festen Wert pro Punkt. Beim großen DAX-Future sind es 25 €, beim kleinsten 1 €. Bewegt sich der DAX um 150 Punkte, sind das 3.750 € oder 150 €. Anfänger unterschätzen das ständig.</p><h3>Perpetuals bei Krypto</h3><p>Kryptobörsen bieten Futures ohne Enddatum an, die Perpetuals. Damit ihr Preis nicht vom echten Kurs wegläuft, gibt es die <b>Funding Rate</b>. Meist alle acht Stunden zahlt eine Seite an die andere. Ist sie positiv, zahlen Long-Trader an Short-Trader.</p><p><b>Beispiel:</b> Position 1.000 €, Funding 0,01 % alle 8 Stunden. Das sind 0,10 € je Zahlung, 0,30 € am Tag und rund 9 € im Monat. In heißen Phasen kann der Satz zehnmal so hoch sein.</p><h3>Was sie verrät</h3><p>Eine sehr hohe Funding Rate zeigt, dass fast alle mit Hebel long sind. Fällt der Kurs dann etwas, werden viele zwangsverkauft, und das drückt den Kurs weiter. So eine Kettenreaktion heißt Liquidationskaskade.</p><h3>Für dich als Privatkunde</h3><p>In Deutschland dürfen Anbieter Privatkunden keine Futures mit Nachschusspflicht verkaufen. Ausländische Kryptobörsen mit Hebel 50 oder 100 haben oft keine Erlaubnis für deutsche Kunden. Dort hilft dir im Streitfall niemand.</p>",
    "k": "Rechne bei Futures immer zuerst aus, was ein Punkt kostet. Erst dann weißt du, wie groß dein Trade ist.",
    "T": [
     "Bei positiver Funding Rate zahlen Long-Trader an Short-Trader.",
     "Ein Future verpflichtet beide Seiten.",
     "Viele gehebelte Positionen in dieselbe Richtung können eine Liquidationskaskade auslösen."
    ],
    "F": [
     "Ein Future ist ein Recht ohne Pflicht.",
     "Perpetuals laufen nach genau drei Monaten aus.",
     "Die Funding Rate ist eine einmalige Gebühr bei der Anmeldung."
    ]
   },
   {
    "id": "hedge",
    "t": "Korrelation und Absichern",
    "g": [
     "hedge",
     "risk"
    ],
    "v": [
     "EDSdNbzDNvI",
     "Long Short Strategie - einfach erklärt an einem Beispiel",
     "YouTube"
    ],
    "x": "<p>Korrelation misst, wie ähnlich sich zwei Kurse bewegen. Sie liegt zwischen −1 und +1. Bei +1 laufen beide gleich, bei 0 haben sie nichts miteinander zu tun, bei −1 laufen sie entgegengesetzt.</p><h3>Warum das dein Risiko verändert</h3><p>Du hast drei Trades mit je 1 % Risiko: Nvidia, AMD und einen Halbleiter-ETF. Das fühlt sich nach Streuung an. Tatsächlich ist es fast dreimal derselbe Trade. Fällt die Branche, werden alle drei Stops am selben Tag ausgelöst.</p><p>Echte Streuung hast du erst, wenn sich die Positionen unterschiedlich verhalten.</p><h3>In der Krise laufen alle zusammen</h3><p>In ruhigen Zeiten wirken viele Dinge unabhängig. Im Crash verkaufen alle gleichzeitig alles, was sie loswerden. Die Korrelation steigt genau dann, wenn du Streuung am dringendsten brauchst. So war es im März 2020 auch zwischen Aktien und Bitcoin.</p><h3>Absichern (Hedging)</h3><p>Beim Hedging nimmst du eine Gegenposition ein. Du hast Aktien für 2.000 € und befürchtest einen Rückgang. Mit einer Short-Position über 1.000 € auf den Index halbierst du ungefähr dein Marktrisiko. Fällt der Markt um 10 %, verlierst du 200 € und gewinnst 100 € zurück.</p><p>Eine Absicherung kostet Geld und nimmt dir einen Teil des Gewinns. Für kleine Konten gibt es einen einfacheren Hedge: weniger Positionen und mehr Bargeld.</p>",
    "k": "Drei ähnliche Trades sind ein großer Trade. Der billigste Hedge ist eine kleinere Position.",
    "T": [
     "Korrelation liegt zwischen −1 und +1.",
     "In Krisen steigt die Korrelation vieler Anlagen.",
     "Eine Absicherung kostet auch einen Teil des möglichen Gewinns."
    ],
    "F": [
     "Drei Aktien derselben Branche sind eine gute Streuung.",
     "Eine Korrelation von 0 heißt, dass beide Kurse gleich laufen.",
     "Hedging erhöht den Gewinn in jeder Marktlage."
    ]
   }
  ]
 },
 {
  "n": "Methoden und Strategien",
  "i": "Vier bewährte Ansätze mit klaren Regeln für Einstieg, Stop und Ziel.",
  "l": [
   {
    "id": "regeln",
    "t": "Was eine Strategie ausmacht",
    "g": [
     "exp",
     "rr"
    ],
    "v": [
     "bob2KNoGNV0",
     "Daytrading für Anfänger: Setups, Tools, Chancen, Risiken & typische Fehler vermeiden",
     "YouTube"
    ],
    "x": "<p>„Ich kaufe, wenn es gut aussieht“ ist keine Strategie. Eine Strategie ist so klar, dass zwei Menschen mit demselben Chart dieselbe Entscheidung treffen. Nur dann kannst du sie testen und verbessern.</p><h3>Die sieben Bausteine</h3><ol><li><b>Markt:</b> Was handelst du? Zum Beispiel die 40 DAX-Aktien.</li><li><b>Zeitebene:</b> zum Beispiel Tageschart.</li><li><b>Filter:</b> Wann darfst du überhaupt handeln? Zum Beispiel nur über dem SMA 200.</li><li><b>Setup und Trigger:</b> Was muss genau passieren?</li><li><b>Stop:</b> Wo ist die Idee falsch?</li><li><b>Ausstieg:</b> Ziel, Nachziehen oder Zeitlimit?</li><li><b>Größe:</b> zum Beispiel 1 % Risiko pro Trade.</li></ol><h3>Woher kommt der Vorteil?</h3><p>Frage dich bei jeder Strategie: Warum sollte das funktionieren, und wer verliert das Geld, das ich gewinne? Bekannte Gründe sind menschliches Verhalten (Angst, Gier, Herdentrieb), Geduld oder die Übernahme eines Risikos, das andere loswerden wollen. Findest du keinen Grund, war der Test wahrscheinlich Zufall.</p><h3>Jede Strategie hat schlechte Zeiten</h3><p>Trendfolge verliert in Seitwärtsphasen. Rückkehr zur Mitte verliert in Trends. Wer nach fünf Verlusten die Strategie wechselt, erwischt oft bei jeder genau die schlechte Phase.</p><p>In den nächsten vier Lektionen bekommst du vier Strategien als Lernvorlage. Sie sind keine Empfehlung, echtes Geld einzusetzen.</p>",
    "k": "Zwei Menschen, ein Chart, dieselbe Entscheidung: Erst dann ist es eine Strategie.",
    "T": [
     "Eine Strategie braucht eindeutige Regeln für Einstieg und Ausstieg.",
     "Jede Strategie hat Marktphasen, in denen sie verliert.",
     "Ein Filter legt fest, wann man überhaupt handeln darf."
    ],
    "F": [
     "Eine gute Strategie verliert nie.",
     "Nach drei Verlusten sollte man immer die Strategie wechseln.",
     "Bauchgefühl ist leichter zu testen als feste Regeln."
    ]
   },
   {
    "id": "trendfolge",
    "t": "Strategie 1: Trendfolge",
    "g": [
     "exp",
     "trend"
    ],
    "v": [
     "adQVcf3rJ58",
     "200-Tage-Linie einfach erklärt: Gleitender Durchschnitt und Trendfolge-Trading",
     "YouTube"
    ],
    "fig": {
     "p": [
      28,
      32,
      30,
      36,
      42,
      40,
      48,
      56,
      54,
      62,
      70,
      68,
      76,
      72,
      62
     ],
     "s": 4,
     "h": [],
     "m": [
      [
       4,
       "Kauf"
      ],
      [
       14,
       "Ausstieg"
      ]
     ]
    },
    "x": "<p><b>Idee:</b> Was steigt, steigt oft noch eine Weile. Du kaufst Stärke und bleibst dabei, bis sie nachlässt.</p><h3>Die Regeln als Vorlage</h3><ul><li><b>Filter:</b> Kurs über dem SMA 200, und der SMA 200 steigt.</li><li><b>Einstieg:</b> Der Schlusskurs steigt über das Hoch der letzten 50 Tage.</li><li><b>Stop:</b> 2,5 ATR unter dem Einstieg.</li><li><b>Ausstieg:</b> Schlusskurs unter dem SMA 50 oder Stop. Kein festes Ziel.</li><li><b>Größe:</b> 1 % Risiko.</li></ul><h3>So fühlt es sich an</h3><p>Die Trefferquote liegt bei solchen Systemen oft nur bei 30 bis 45 %. Du hast also viele kleine Verluste und wenige große Gewinne. Die meisten geben genau deshalb auf, meist kurz vor dem großen Trend.</p><p><b>Rechenbeispiel:</b> 35 % Treffer mit durchschnittlich 3 R, 65 % Verluste mit 1 R. 0,35 × 3 − 0,65 = 0,40 R pro Trade vor Kosten. Nimmst du Gewinne aus Angst schon bei 1 R mit, wird daraus 0,35 − 0,65 = −0,30 R. Dieselben Einstiege, anderes Verhalten, und aus Gewinn wird Verlust.</p><h3>Schwächen</h3><p>In Seitwärtsphasen kaufst du oben und verkaufst unten. Das kann viele Monate dauern. Du steigst nie am Tiefpunkt ein und nie am Höhepunkt aus.</p><h3>Im Übungsdepot</h3><p>Dort sind Kurse zufällig, echte Trends gibt es also nicht. Üben kannst du trotzdem das Schwerste: nicht zu früh zu verkaufen.</p>",
    "k": "Trendfolge lebt von wenigen großen Gewinnern. Wer sie zu früh verkauft, zerstört die ganze Strategie.",
    "T": [
     "Trendfolge hat oft viele kleine Verluste und wenige große Gewinne.",
     "Trendfolge verliert typischerweise in Seitwärtsphasen.",
     "Trendfolger kaufen Stärke statt Schwäche."
    ],
    "F": [
     "Trendfolge erwischt immer den tiefsten Punkt.",
     "Trendfolge braucht mindestens 70 % Treffer.",
     "Bei Trendfolge nimmt man Gewinne so früh wie möglich mit."
    ]
   },
   {
    "id": "ausbruch",
    "t": "Strategie 2: Ausbruch",
    "g": [
     "rr",
     "vol"
    ],
    "v": [
     "iip4alJ60KM",
     "Chartformationen für Anfänger: Trends, Ausbrüche, Wimpel und Flagge",
     "YouTube"
    ],
    "fig": {
     "p": [
      40,
      54,
      42,
      55,
      44,
      54,
      46,
      55,
      50,
      60,
      68,
      64,
      74
     ],
     "h": [
      [
       56,
       "Widerstand",
       "r"
      ],
      [
       44,
       "Stop",
       "r"
      ]
     ],
     "m": [
      [
       9,
       "Kauf"
      ]
     ]
    },
    "x": "<p><b>Idee:</b> Pendelt ein Kurs lange in einer engen Spanne, sammeln sich darüber Kauforders. Bricht er aus, kann es schnell gehen.</p><h3>Die Regeln als Vorlage</h3><ul><li><b>Filter:</b> mindestens 20 Tage Seitwärtsphase mit zwei klaren Tests des Widerstands.</li><li><b>Einstieg:</b> Schlusskurs über dem Widerstand, und das Volumen liegt beim 1,5-Fachen des Durchschnitts.</li><li><b>Stop:</b> in der Mitte der alten Spanne.</li><li><b>Ziel:</b> Höhe der Spanne nach oben abgetragen.</li><li><b>Zeitlimit:</b> Tut sich nach zehn Tagen nichts, raus.</li></ul><p><b>Beispiel:</b> Spanne 44 bis 56 €, Höhe 12 €. Einstieg 57 €, Stop 50 €, Ziel 68 €. Risiko 7 €, Chance 11 €, CRV etwa 1,6.</p><h3>Das Hauptproblem: Fehlausbrüche</h3><p>Viele Ausbrüche scheitern. Der Kurs springt kurz über die Marke, löst Käufe aus und fällt zurück. Wer oben gekauft hat, ist gefangen. Das heißt Bull Trap.</p><p>Drei Dinge helfen, aber nichts schützt sicher: auf den Schlusskurs warten, hohes Volumen verlangen und nicht kaufen, wenn der Kurs schon weit weg vom Ausbruch ist.</p><h3>Alternative: der Rücktest</h3><p>Statt sofort zu kaufen, wartest du, bis der Kurs zum alten Widerstand zurückkommt und dort hält. Der Stop liegt näher, das CRV wird besser. Dafür verpasst du Ausbrüche, die ohne Rücktest davonlaufen.</p>",
    "k": "Warte auf den Schlusskurs. Viele Ausbrüche am Mittag sind abends keine mehr.",
    "T": [
     "Ein gescheiterter Ausbruch nach oben heißt Bull Trap.",
     "Hohes Volumen macht einen Ausbruch glaubwürdiger.",
     "Beim Rücktest kommt der Kurs zum durchbrochenen Widerstand zurück."
    ],
    "F": [
     "Jeder Ausbruch über einen Widerstand führt zu einem Trend.",
     "Je weiter der Kurs schon gelaufen ist, desto besser der Einstieg.",
     "Ein Ausbruch ohne Volumen ist besonders zuverlässig."
    ]
   },
   {
    "id": "pullback",
    "t": "Strategie 3: Rücksetzer im Trend",
    "g": [
     "target",
     "pos"
    ],
    "v": [
     "WWRiKhoAoTs",
     "Die 79% Pullback Pattern Strategie",
     "YouTube, die Zahl im Titel ist Werbung, das Prinzip ist üblich"
    ],
    "fig": {
     "p": [
      24,
      36,
      46,
      56,
      50,
      42,
      48,
      58,
      68,
      62,
      56,
      64,
      76
     ],
     "s": 4,
     "h": [],
     "m": [
      [
       6,
       "Kauf nach Rücksetzer"
      ]
     ]
    },
    "x": "<p><b>Idee:</b> Auch in einem Aufwärtstrend gibt es Pausen. Du kaufst nicht am Hoch, sondern wenn der Kurs zurückkommt und wieder dreht.</p><h3>Die Regeln als Vorlage</h3><ul><li><b>Filter:</b> klarer Aufwärtstrend mit höheren Hochs und Tiefs, Kurs über dem SMA 50.</li><li><b>Setup:</b> Der Kurs fällt drei bis acht Tage in Richtung SMA 20 oder alter Widerstand.</li><li><b>Einstieg:</b> erste Kerze, die über dem Hoch des Vortags schließt.</li><li><b>Stop:</b> knapp unter dem Tief des Rücksetzers.</li><li><b>Ziel:</b> 2 R oder das letzte Hoch, falls dort mindestens 1,5 R möglich sind.</li></ul><p><b>Beispiel:</b> Tief des Rücksetzers 42 €, Einstieg 44 €, Stop 41,50 €. Risiko 2,50 €, Ziel bei 2 R sind 49 €. Bei 20 € Risiko kaufst du 8 Stück.</p><h3>Warum Anfänger das mögen</h3><p>Der Stop liegt nah, das Verhältnis ist gut, und du handelst mit der großen Richtung. Du brauchst nur Geduld.</p><h3>Der typische Fehler</h3><p>Viele kaufen schon, während der Kurs noch fällt, weil er „jetzt so billig“ ist. Ohne Trigger weißt du nicht, ob es ein Rücksetzer oder das Ende des Trends ist. Das nennt man in ein fallendes Messer greifen.</p><h3>Gesund oder gefährlich?</h3><p>Ein gesunder Rücksetzer ist langsam, kleiner als der vorherige Anstieg und hat wenig Volumen. Ein gefährlicher kommt mit großen roten Kerzen, viel Volumen und einer schlechten Nachricht.</p>",
    "k": "Kaufe nicht den fallenden Kurs, sondern die Drehung danach.",
    "T": [
     "Ein gesunder Rücksetzer ist meist kleiner als der Anstieg davor.",
     "Beim Rücksetzer im Trend liegt der Stop unter dem Tief des Rücksetzers.",
     "Ein Trigger bestätigt, dass der Kurs wieder dreht."
    ],
    "F": [
     "Man kauft einen Rücksetzer am besten, solange er noch fällt.",
     "Rücksetzer gibt es nur im Abwärtstrend.",
     "Große rote Kerzen mit viel Volumen zeigen einen gesunden Rücksetzer."
    ]
   },
   {
    "id": "mean",
    "t": "Strategie 4: Rückkehr zur Mitte",
    "g": [
     "boll",
     "exp"
    ],
    "v": [
     "r-b1hM5_XlA",
     "Mean Reversion Trading Strategien",
     "YouTube, Webinar"
    ],
    "fig": {
     "p": [
      50,
      60,
      48,
      36,
      30,
      42,
      52,
      64,
      70,
      58,
      48,
      34,
      30,
      44,
      52
     ],
     "h": [
      [
       70,
       "oberes Band",
       "r"
      ],
      [
       50,
       "Mitte",
       "i"
      ],
      [
       30,
       "unteres Band",
       "b"
      ]
     ],
     "m": [
      [
       5,
       "Kauf"
      ],
      [
       6,
       "Ziel"
      ]
     ]
    },
    "x": "<p><b>Idee:</b> Kurse übertreiben. Nach einem schnellen Rückgang kommen sie oft wieder in Richtung Durchschnitt zurück. Auf Englisch heißt das Mean Reversion.</p><h3>Die Regeln als Vorlage</h3><ul><li><b>Filter:</b> Seitwärtsphase, der SMA 50 läuft flach. Nie gegen einen starken Abwärtstrend.</li><li><b>Einstieg:</b> Schlusskurs unter dem unteren Bollinger-Band, danach eine Kerze, die wieder darüber schließt.</li><li><b>Stop:</b> 1,5 ATR unter dem Tief.</li><li><b>Ziel:</b> die Mitte, also der SMA 20.</li><li><b>Zeitlimit:</b> fünf bis zehn Tage.</li></ul><h3>Das Gegenteil der Trendfolge</h3><p>Hier gewinnst du oft und wenig, und verlierst selten und viel. <b>Rechenbeispiel:</b> 65 % Treffer mit 0,8 R, 35 % Verluste mit 1 R. 0,65 × 0,8 − 0,35 = 0,17 R vor Kosten.</p><p>Das fühlt sich angenehm an, und genau darin liegt die Gefahr. Nach zehn Gewinnern lässt man beim elften den Stop weg. Dann kommt der Trend, und ein einziger Verlust frisst alles auf.</p><h3>Nie verbilligen ohne Plan</h3><p>Viele kaufen nach, wenn der Kurs weiter fällt. Der Durchschnittspreis sinkt, aber die Position wächst mit jedem Fehler. Wer jedes Mal verdoppelt (Martingale), gewinnt lange und verliert dann alles. Bei 20 € Start kostet die siebte Verdopplung schon 2.560 €.</p><h3>Welche passt zu dir?</h3><p>Erträgst du viele kleine Verluste? Dann eher Trendfolge. Brauchst du häufige Erfolge und hältst Stops eisern ein? Dann eher diese. Teste beide im Übungsdepot auf dein Verhalten.</p>",
    "k": "Viele kleine Gewinne machen leichtsinnig. Ein einziger Trade ohne Stop kann sie alle auslöschen.",
    "T": [
     "Mean Reversion setzt auf die Rückkehr zum Durchschnitt.",
     "Beim Martingale verdoppelt man nach jedem Verlust den Einsatz.",
     "Mean Reversion verliert typischerweise in starken Trends."
    ],
    "F": [
     "Martingale ist eine sichere Methode, weil irgendwann ein Gewinn kommt.",
     "Bei Mean Reversion braucht man keinen Stop.",
     "Nachkaufen im Minus senkt immer das Risiko."
    ]
   }
  ]
 },
 {
  "n": "Testen, Statistik, Bots",
  "i": "Woran du erkennst, ob etwas funktioniert oder nur Glück war.",
  "l": [
   {
    "id": "backtest",
    "t": "Eine Strategie testen",
    "g": [
     "exp",
     "pf"
    ],
    "v": [
     "C8AP_kMVHlQ",
     "Backtest ANY Trading Strategy with Python",
     "YouTube, Englisch, deutsche Untertitel lassen sich meist einschalten"
    ],
    "x": "<p>Bei einem Backtest wendest du deine Regeln auf alte Kurse an. Du siehst, was passiert wäre. Das ersetzt keine Zukunft, filtert aber schlechte Ideen heraus, bevor sie Geld kosten.</p><h3>Von Hand geht es auch</h3><ol><li>Schreib deine Regeln vollständig auf.</li><li>Öffne einen Chart und geh zwei Jahre zurück.</li><li>Decke die rechte Seite ab oder nutze die Wiedergabefunktion deiner Chart-App.</li><li>Geh Kerze für Kerze vor und notiere jeden Trade in R.</li><li>Sammle mindestens 50, besser 100 Trades.</li></ol><p>Das dauert ein paar Abende und bringt dir mehr als zehn Videos.</p><h3>Die vier häufigsten Fehler</h3><p><b>Blick in die Zukunft:</b> Du nutzt den Schlusskurs für einen Kauf am Morgen desselben Tages. <b>Überlebende:</b> Du testest nur Firmen, die es heute noch gibt. Die Pleiten fehlen, und alles sieht zu gut aus. <b>Keine Kosten:</b> Ohne Gebühren und Slippage gewinnt fast alles. <b>Rosinen:</b> Du übersiehst Verlierer, weil „das Setup nicht ganz perfekt war“.</p><h3>Danach: vorwärts testen</h3><p>Handle die Strategie mehrere Wochen live mit Spielgeld. Das heißt Paper Trading. Erst wenn Backtest und Vorwärtstest ähnlich aussehen, hast du einen ernsten Kandidaten.</p>",
    "k": "Schreib die Regeln auf, bevor du testest. Sonst passt du sie beim Testen an und betrügst dich selbst.",
    "T": [
     "Ein Backtest wendet Regeln auf vergangene Kurse an.",
     "Der Survivorship Bias entsteht, wenn pleitegegangene Firmen im Test fehlen.",
     "Paper Trading testet eine Strategie mit Spielgeld in Echtzeit."
    ],
    "F": [
     "Ein guter Backtest garantiert künftige Gewinne.",
     "Gebühren kann man im Backtest weglassen.",
     "Zehn Trades reichen für einen zuverlässigen Backtest."
    ]
   },
   {
    "id": "overfit",
    "t": "Wenn Tests zu schön aussehen",
    "g": [
     "streak",
     "pf"
    ],
    "v": [
     "KtFDI2TQdRE",
     "Backtest ANY Trading Strategy in Python",
     "YouTube, Englisch"
    ],
    "x": "<p>Du testest einen SMA mit 20 Tagen, dann 21, dann 22. Bei 37 Tagen, RSI unter 28 und nur dienstags ist das Ergebnis fantastisch. Glückwunsch, du hast den Zufall auswendig gelernt. Das heißt <b>Overfitting</b> oder Überanpassung.</p><h3>Warum das immer klappt</h3><p>Probierst du 100 sinnlose Varianten aus, sehen bei einer üblichen Prüfung etwa fünf davon zufällig gut aus. Zeigst du nur diese fünf, wirkt das wie Können. Viele verkaufte „Wunderstrategien“ sind genau so entstanden.</p><h3>Woran du es erkennst</h3><p>Viele Regeln mit krummen Zahlen. Ein kleiner Dreh, zum Beispiel 35 statt 37 Tage, und der Gewinn verschwindet. Fast keine Verlustphasen. Sehr wenige Trades.</p><h3>So schützt du dich</h3><ol><li><b>Daten trennen:</b> Entwickle mit 70 % der Daten. Teste genau einmal mit den restlichen 30 %, die du vorher nie angesehen hast.</li><li><b>Einfach bleiben:</b> höchstens drei bis vier Regeln.</li><li><b>Nachbarn prüfen:</b> Funktioniert 20, müssen auch 18 und 22 ungefähr funktionieren.</li><li><b>Andere Märkte:</b> Eine echte Idee klappt oft auch bei ähnlichen Werten.</li><li><b>Grund nennen:</b> Warum sollte das funktionieren?</li></ol><h3>Die richtige Erwartung</h3><p>Rechne damit, dass die Wirklichkeit schlechter ist als der Test. Halbiere den Gewinn und verdopple den größten Rückgang. Willst du die Strategie dann immer noch handeln?</p>",
    "k": "Wer lange genug sucht, findet in alten Kursen alles. Teste am Ende mit Daten, die du nie gesehen hast.",
    "T": [
     "Beim Overfitting passt sich eine Strategie an zufällige Besonderheiten an.",
     "Ein Teil der Daten sollte bis zum letzten Test unberührt bleiben.",
     "Robuste Strategien funktionieren auch mit leicht veränderten Werten."
    ],
    "F": [
     "Je mehr Regeln eine Strategie hat, desto zuverlässiger ist sie.",
     "Krumme, genau optimierte Werte sind ein gutes Zeichen.",
     "Ein Backtest ohne jede Verlustphase ist besonders vertrauenswürdig."
    ]
   },
   {
    "id": "dd",
    "t": "Drawdown und Pleiterisiko",
    "g": [
     "dd",
     "recover",
     "streak"
    ],
    "n": "Hierzu gibt es keine Videoempfehlung. Nutze stattdessen den Fragentrainer dieser Lektion, dort übst du genau diese Rechnungen.",
    "x": "<p>Der <b>Drawdown</b> ist der Rückgang vom höchsten Kontostand bis zum tiefsten Punkt danach. Stieg dein Konto auf 2.400 € und fiel dann auf 1.800 €, sind das 600 ÷ 2.400 = 25 %, auch wenn du mit 2.000 € gestartet bist.</p><h3>Verluste wachsen ungleich</h3><p>Nach 10 % brauchst du 11 % Gewinn. Nach 20 % brauchst du 25 %. Nach 50 % brauchst du 100 %. Nach 80 % brauchst du 400 %. Deshalb ist Verteidigung wichtiger als Angriff.</p><h3>Verlustserien sind normal</h3><p>Bei 50 % Trefferquote ist die Chance auf fünf Verluste direkt hintereinander bei einem bestimmten Start 0,5⁵, also etwa 3 %. Klingt selten. Bei 200 Trades ist so eine Serie aber fast sicher irgendwann dabei, und auch acht in Folge sind nicht ungewöhnlich.</p><h3>Was das für dein Risiko heißt</h3><p>Acht Verluste in Folge kosten bei 1 % Risiko rund 8 % des Kontos. Bei 5 % sind es rund 34 %. Bei 10 % sind es rund 57 %. Dieselbe Strategie, dieselbe Pechsträhne, aber nur einer macht weiter.</p><h3>Risk of Ruin</h3><p>So nennt man die Wahrscheinlichkeit, so viel zu verlieren, dass du aufhören musst. Sie hängt von drei Dingen ab: deinem Vorteil, deiner Trefferquote und deinem Risiko pro Trade. Nur das letzte kannst du sofort selbst ändern.</p>",
    "k": "Du kontrollierst nicht, ob du gewinnst. Du kontrollierst nur, wie viel du riskierst.",
    "T": [
     "Ein Drawdown wird vom letzten Höchststand gemessen.",
     "Lange Verlustserien kommen auch bei guten Strategien vor.",
     "Nach 20 % Verlust braucht man 25 % Gewinn zum Ausgleich."
    ],
    "F": [
     "Nach 20 % Verlust reichen 20 % Gewinn zum Ausgleich.",
     "Bei 50 % Trefferquote wechseln sich Gewinn und Verlust ab.",
     "Der Drawdown wird immer vom Startkapital gemessen."
    ]
   },
   {
    "id": "kennzahlen",
    "t": "Kennzahlen für deine Trades",
    "g": [
     "pf",
     "exp",
     "dd"
    ],
    "n": "Dein bestes Material sind hier deine eigenen Trades aus dem Übungsdepot. Rechne die Kennzahlen mit ihnen nach.",
    "x": "<p>Ohne Zahlen erinnerst du dich vor allem an deine besten Trades. Diese sechs Werte zeigen dir die Wahrheit.</p><p><b>Trefferquote:</b> Gewinner geteilt durch alle Trades. Allein wenig wert.</p><p><b>Durchschnittlicher Gewinn und Verlust in R:</b> Sind deine Verluste im Schnitt größer als 1 R, hältst du Stops nicht ein oder hast viele Lücken.</p><p><b>Erwartungswert:</b> durchschnittliches Ergebnis pro Trade in R. Er muss nach Kosten über null liegen.</p><p><b>Profitfaktor:</b> Summe aller Gewinne geteilt durch Summe aller Verluste. 900 € Gewinne und 600 € Verluste ergeben 1,5. Unter 1 verlierst du. Über 2 bei wenigen Trades solltest du misstrauisch sein.</p><p><b>Größter Drawdown:</b> Hättest du das ausgehalten?</p><p><b>Sharpe Ratio:</b> Rendite über dem sicheren Zins, geteilt durch die Schwankung. Über 1 auf Jahresbasis gilt als gut. So vergleichst du ruhige und wilde Strategien fair.</p><h3>Wie sicher ist dein Ergebnis?</h3><p>Nach 30 Trades kann ein Erwartungswert von +0,2 R immer noch reines Glück sein. Bei typischer Streuung brauchst du eher 100 bis 300 Trades, um etwas Belastbares zu sagen. Das ist der Grund, warum 50 Übungstrades nur ein Anfang sind.</p><h3>Nach Gruppen schauen</h3><p>Teile deine Trades auf: nach Strategie, Wochentag, Markt, Grund für den Einstieg. Oft kommt heraus, dass eine einzige schlechte Gewohnheit den ganzen Gewinn auffrisst.</p>",
    "k": "Ein Profitfaktor über 1 nach Kosten und über viele Trades: Das ist ein Ergebnis. Alles andere ist ein Gefühl.",
    "T": [
     "Der Profitfaktor teilt alle Gewinne durch alle Verluste.",
     "Ein Profitfaktor unter 1 bedeutet Verlust.",
     "Die Sharpe Ratio setzt Rendite ins Verhältnis zur Schwankung."
    ],
    "F": [
     "Die Trefferquote allein zeigt, ob eine Strategie gut ist.",
     "Nach 30 Trades steht fest, ob eine Strategie funktioniert.",
     "Ein durchschnittlicher Verlust von 2 R zeigt gute Disziplin."
    ]
   },
   {
    "id": "bot",
    "t": "Dein erster Trading-Bot",
    "g": [
     "sma",
     "fee"
    ],
    "v": [
     "lTd17VVW4rY",
     "How to create a trading bot in Python with backtesting & live paper-trading",
     "YouTube, Englisch, nur für den Teil mit Spielgeld"
    ],
    "x": "<p>Ein Trading-Bot ist ein Programm, das feste Regeln ausführt. Er denkt nicht und hat kein Geheimwissen. Er ist nur schnell, geduldig und hat keine Angst. Aus einer schlechten Strategie macht er eine schlechte Strategie, die rund um die Uhr läuft.</p><h3>Die fünf Teile</h3><ol><li><b>Daten:</b> Kurse abrufen.</li><li><b>Signal:</b> Regeln prüfen.</li><li><b>Risiko:</b> Stückzahl berechnen und Grenzen prüfen.</li><li><b>Ausführung:</b> Order senden.</li><li><b>Protokoll:</b> alles aufschreiben.</li></ol><h3>So sieht ein Signal in Python aus</h3><pre>def signal(kurse):\n    kurz = sum(kurse[-20:]) / 20\n    lang = sum(kurse[-50:]) / 50\n    if kurz > lang:\n        return \"long\"\n    return \"raus\"</pre><p>Fünf Zeilen: Ist der Durchschnitt der letzten 20 Tage höher als der von 50 Tagen, will der Bot im Markt sein.</p><h3>Was schiefgehen kann</h3><p>Ein Fehler im Programm kauft hundertmal statt einmal. Die Internetverbindung bricht ab, während eine Position offen ist. Die Börse ändert ihre Schnittstelle. Deshalb braucht jeder Bot harte Grenzen: höchste Positionsgröße, höchster Tagesverlust, Notausschalter.</p><h3>API-Schlüssel schützen</h3><p>Damit ein Bot handeln darf, braucht er einen Schlüssel. Er gehört nie in den Programmcode und nie auf GitHub. Schalte Auszahlungen für diesen Schlüssel immer ab. Und lass jeden Bot zuerst monatelang mit Spielgeld laufen.</p><p>Gekaufte Bots mit Gewinnversprechen sind fast immer Betrug. Wer eine Gelddruckmaschine hätte, würde sie nicht für 99 € verkaufen.</p>",
    "k": "Ein Bot nimmt dir die Ausführung ab, aber nicht das Denken. Erst Spielgeld, dann lange nichts anderes.",
    "T": [
     "Ein Bot führt nur die Regeln aus, die man ihm gibt.",
     "API-Schlüssel gehören nicht in öffentlichen Code.",
     "Ein Bot braucht harte Grenzen und einen Notausschalter."
    ],
    "F": [
     "Ein Bot macht aus einer schlechten Strategie eine gute.",
     "Für einen Trading-Bot sollte man Auszahlungen immer freischalten.",
     "Gekaufte Bots mit Gewinngarantie sind seriös."
    ]
   }
  ]
 },
 {
  "n": "Kopf, Schutz und Beruf",
  "i": "Gefühle, Betrüger, dein eigener Plan und die ehrliche Rechnung zum Vollzeit-Trading.",
  "l": [
   {
    "id": "kopf",
    "t": "Angst, Gier und Rache",
    "g": [
     "streak",
     "recover"
    ],
    "v": [
     "kbVxZWuJw3A",
     "FOMO im Trading",
     "FOREX.com, ein Broker mit eigenem Interesse"
    ],
    "x": "<p>Die meisten Trader scheitern nicht an fehlendem Wissen, sondern daran, dass sie ihre eigenen Regeln nicht einhalten. Diese Muster treffen fast jeden.</p><p><b>FOMO:</b> die Angst, etwas zu verpassen. Ein Coin ist um 80 % gestiegen, alle reden davon, und du kaufst ohne Plan. <b>Gegenmittel:</b> Ist dein Einstieg vorbei, ist der Trade vorbei. Es kommt immer ein nächster.</p><p><b>Revenge Trading:</b> Nach einem Verlust willst du das Geld sofort zurück. Du verdoppelst die Größe und suchst irgendeinen Trade. <b>Gegenmittel:</b> Nach zwei Verlusten am Tag ist Schluss.</p><p><b>Verlustaversion:</b> Ein Verlust schmerzt ungefähr doppelt so stark, wie ein gleich großer Gewinn freut. Das zeigten die Forscher Kahneman und Tversky. Deshalb verkaufen viele Gewinner zu früh und halten Verlierer zu lange.</p><p><b>Bestätigungsfehler:</b> Du liest nur noch Meinungen, die zu deiner Position passen. <b>Gegenmittel:</b> Schreib vor dem Kauf auf, was dagegen spricht.</p><p><b>Selbstüberschätzung:</b> Nach fünf Gewinnen hältst du dich für gut. Oft war es nur der Markt.</p><h3>Eine Checkliste für den Moment</h3><ol><li>Würde ich diesen Trade auch machen, wenn der letzte ein Gewinn gewesen wäre?</li><li>Steht er in meinem Plan?</li><li>Ist mir der Verlust wirklich egal?</li></ol><h3>Wenn es kein Spaß mehr ist</h3><p>Trading kann süchtig machen wie Glücksspiel. Warnzeichen sind Heimlichkeit, geliehenes Geld, schlechter Schlaf und der Drang, Verluste sofort zurückzuholen. Dann hör auf und sprich mit jemandem. In Deutschland berät check-dein-spiel.de kostenlos und anonym.</p>",
    "k": "Der beste Schutz vor Gefühlen ist eine Regel, die du in Ruhe geschrieben hast.",
    "T": [
     "Verluste werden meist stärker empfunden als gleich große Gewinne.",
     "Beim Revenge Trading will man Verluste sofort zurückholen.",
     "Trading kann ähnlich süchtig machen wie Glücksspiel."
    ],
    "F": [
     "Nach einem Verlust handelt man am besten sofort größer.",
     "Profis haben beim Trading keine Gefühle.",
     "FOMO ist ein zuverlässiges Kaufsignal."
    ]
   },
   {
    "id": "tagebuch",
    "t": "Das Trading-Tagebuch",
    "g": [
     "pf",
     "exp"
    ],
    "v": [
     "P0ceuCeUNeI",
     "Wie führt man ein Trading-Tagebuch? So schreibe ich jeden Handelstag mit",
     "YouTube"
    ],
    "x": "<p>Ein Tagebuch ist das billigste und wirksamste Werkzeug, das es gibt. Ohne Tagebuch machst du denselben Fehler zwanzigmal und merkst es nicht.</p><h3>Vor dem Trade</h3><p>Datum, Markt, Strategie. Einstieg, Stop, Ziel, Stückzahl, Risiko in Euro. Ein Satz: Warum jetzt? Ein Satz: Was spricht dagegen? Dazu ein Screenshot vom Chart.</p><h3>Nach dem Trade</h3><p>Ausstieg und Grund. Ergebnis in R. Habe ich den Plan eingehalten, ja oder nein? Wie habe ich mich gefühlt?</p><h3>Gut oder schlecht ist nicht Gewinn oder Verlust</h3><p>Es gibt vier Möglichkeiten: guter Trade mit Gewinn, guter Trade mit Verlust, schlechter Trade mit Verlust und schlechter Trade mit Gewinn. Die letzte ist die gefährlichste, weil sie dich für einen Fehler belohnt. Bewerte, ob du den Plan befolgt hast, nicht nur das Ergebnis.</p><h3>Der Wochenrückblick</h3><ol><li>Wie viele Trades waren nach Plan?</li><li>Was kosteten mich Trades außerhalb des Plans?</li><li>Welcher eine Fehler kam am häufigsten vor?</li><li>Was ändere ich nächste Woche? Nur eine Sache.</li></ol><p>Nimm dir dafür jeden Sonntag 20 Minuten. Rechne einmal aus, wie dein Konto stünde, wenn du nur Trades nach Plan gemacht hättest. Diese Zahl überzeugt mehr als jeder Ratgeber.</p><p>Das Übungsdepot in dieser App schreibt die wichtigsten Daten automatisch mit. Dein „Warum“ musst du selbst eintragen.</p>",
    "k": "Ein Gewinn gegen deine Regeln ist ein schlechter Trade. Er bringt dir den falschen Reflex bei.",
    "T": [
     "Ein guter Trade kann mit Verlust enden.",
     "Ins Tagebuch gehört der Grund für den Einstieg.",
     "Ein Gewinn trotz Regelbruch ist gefährlich, weil er den Fehler belohnt."
    ],
    "F": [
     "Ins Tagebuch gehören nur Gewinne.",
     "Jeder Trade mit Gewinn war ein guter Trade.",
     "Nach jeder Woche sollte man möglichst alle Regeln auf einmal ändern."
    ]
   },
   {
    "id": "betrug",
    "t": "Betrug erkennen",
    "g": [
     "zins",
     "spread"
    ],
    "v": [
     "t2ptHY6cYeY",
     "So schützt du dich vor Abzocke und Betrug im Trading und Investment-Bereich",
     "YouTube"
    ],
    "x": "<p>Wer sich für Trading interessiert, wird zur Zielgruppe von Betrügern. Diese Maschen solltest du kennen.</p><p><b>Falscher Broker:</b> Die Webseite sieht echt aus, dein Konto zeigt Gewinne. Willst du auszahlen, sollst du erst „Steuern“ oder „Gebühren“ überweisen. Das Geld ist längst weg.</p><p><b>Chatgruppen:</b> Du landest in einer WhatsApp- oder Telegram-Gruppe mit angeblichen Profis. Die anderen Mitglieder sind oft erfunden. Erst klappen kleine Tipps, dann kommt der große.</p><p><b>Love Scam:</b> Eine nette Person lernt dich online kennen und erwähnt nach Wochen ihre Krypto-Gewinne.</p><p><b>Deepfakes:</b> Ein Video zeigt einen bekannten Politiker oder Moderator, der eine Plattform empfiehlt. Gesicht und Stimme sind künstlich.</p><p><b>Recovery Scam:</b> Nach dem Betrug meldet sich jemand, der dein Geld gegen Vorkasse zurückholen will. Das sind oft dieselben Täter.</p><p><b>Teure Kurse:</b> Nicht verboten, aber oft wertlos. Frage dich: Warum verdient jemand sein Geld mit Kursen statt mit Trading? Echte Nachweise sind geprüfte Kontoauszüge, keine Screenshots.</p><h3>Fünf Regeln</h3><ol><li>Anbieter bei der BaFin suchen, auch in der Warnliste.</li><li>Adresse der Webseite selbst eintippen, nie über Links.</li><li>Nie jemandem Fernzugriff auf dein Gerät geben.</li><li>Garantierte Gewinne gibt es nicht.</li><li>Zeitdruck heißt Nein.</li></ol><p>Ist es passiert: sofort die Bank anrufen, alles sichern, Anzeige bei der Polizei erstatten und kein weiteres Geld schicken.</p>",
    "k": "Garantierter Gewinn plus Zeitdruck ergibt immer Betrug.",
    "T": [
     "Wer vor einer Auszahlung erst Gebühren verlangt, ist sehr wahrscheinlich ein Betrüger.",
     "Videos mit bekannten Personen können künstlich erzeugt sein.",
     "Die BaFin veröffentlicht Warnungen vor unerlaubten Anbietern."
    ],
    "F": [
     "Garantierte Gewinne sind bei guten Brokern üblich.",
     "Fernzugriff auf das Handy ist bei der Depoteröffnung normal.",
     "Screenshots von Gewinnen sind ein sicherer Nachweis."
    ]
   },
   {
    "id": "plan",
    "t": "Dein eigener Trading-Plan",
    "g": [
     "pos",
     "risk"
    ],
    "v": [
     "5986_NtZjzk",
     "Chartanalyse einfach anwenden: Mit Checkliste Trends und Signale erkennen",
     "YouTube"
    ],
    "x": "<p>Jetzt kommt alles zusammen. Ein Trading-Plan ist ein Blatt Papier, das du an ruhigen Tagen schreibst, damit es an schlechten Tagen für dich entscheidet.</p><h3>Die Vorlage</h3><p><b>1. Ziel:</b> „Ich halte in den nächsten drei Monaten bei mindestens 90 % der Trades meinen Plan ein.“ Das kannst du kontrollieren. „Ich verdiene 500 €“ kannst du nicht kontrollieren.</p><p><b>2. Geld:</b> Höhe des Kontos, Risiko pro Trade, höchstes Gesamtrisiko, Notbremse pro Tag und Monat.</p><p><b>3. Märkte:</b> höchstens zwei zum Start. Was handle ich nie?</p><p><b>4. Strategie:</b> genau eine, mit allen sieben Bausteinen.</p><p><b>5. Ablauf:</b> Wann schaue ich Charts an? Zum Beispiel werktags von 18 bis 18:30 Uhr.</p><p><b>6. Checkliste vor jedem Trade:</b> Passt der Filter? Ist der Trigger da? Steht der Stop? Stimmt die Größe? Gibt es morgen Zahlen? Bin ich ruhig?</p><p><b>7. Auswertung:</b> jeden Sonntag.</p><h3>Stufen statt Sprung</h3><p><b>Stufe 1:</b> 50 bis 100 Übungstrades. <b>Stufe 2:</b> sehr kleines Echtgeld, zum Beispiel 200 bis 500 €, ohne Hebel. Ziel ist nur das Gefühl. <b>Stufe 3:</b> Erst nach weiteren 50 Trades nach Plan erhöhst du langsam. Hältst du den Plan nicht ein, gehst du eine Stufe zurück.</p><h3>Wann du aufhörst</h3><p>Auch das gehört hinein. Zum Beispiel: „Verliere ich 20 % meines Echtgelds, höre ich mindestens drei Monate auf.“ Wer diesen Satz vorher schreibt, rettet die restlichen 80 %.</p>",
    "k": "Ein guter Plan enthält Ziele, die du selbst kontrollierst, und einen Satz, wann du aufhörst.",
    "T": [
     "Ein Trading-Plan sollte eine Regel zum Aufhören enthalten.",
     "Den Plan einzuhalten ist ein Ziel, das man selbst kontrollieren kann.",
     "Anfänger sollten mit einer einzigen Strategie beginnen."
    ],
    "F": [
     "Ein gutes Ziel ist ein fester Gewinn pro Tag.",
     "Ein Trading-Plan wird am besten während eines Verlusts geschrieben.",
     "Mehr Strategien gleichzeitig machen Anfänger erfolgreicher."
    ]
   },
   {
    "id": "vollzeit",
    "t": "Vollzeit-Trading, ehrlich gerechnet",
    "g": [
     "full",
     "tax"
    ],
    "v": [
     "u_KiQ6__O8s",
     "Warum die meisten Trader scheitern? Die größten Fehler und Lösungen",
     "YouTube"
    ],
    "x": "<p>Viele träumen davon, vom Trading zu leben. Rechnen wir es durch.</p><h3>Mit 2.000 €</h3><p>Selbst 20 % im Jahr wären ein sehr starkes Ergebnis. Das sind 400 € im Jahr oder 33 € im Monat. Davon lebt niemand. Wer aus 2.000 € jeden Monat 2.000 € holen will, muss sein Konto jeden Monat verdoppeln. Das geht nur mit einem Risiko, bei dem bald alles weg ist.</p><h3>Wie viel bräuchtest du?</h3><p>Du willst 2.000 € netto im Monat, also 24.000 € im Jahr. Nach Abzug von Pauschbetrag und 26,375 % Steuer brauchst du rund 32.200 € Gewinn. Bei 10 % Rendite sind das etwa 322.000 € Kapital. Dazu kommen Krankenversicherung und Altersvorsorge, und in schlechten Jahren gibt es gar nichts.</p><h3>Was die Forschung sagt</h3><p>Eine Studie aus Brasilien hat Menschen untersucht, die zwischen 2013 und 2015 mit Daytrading von Futures anfingen und mehr als 300 Tage dabeiblieben. 97 % verloren Geld. Nur 1,1 % verdienten mehr als den brasilianischen Mindestlohn.</p><h3>Was trotzdem geht</h3><p><b>Nebenbei lernen:</b> mit kleinem Geld und einem Einkommen im Rücken. Das nimmt den Druck, der die meisten zu Fehlern treibt.</p><p><b>Ein Beruf im Finanzbereich:</b> Banken, Börsen, Fonds, Energiehändler und Fintechs suchen Leute. Typische Wege sind eine Ausbildung zur Bankkauffrau oder zum Bankkaufmann oder ein Studium in Wirtschaft, Mathematik, Statistik oder Informatik. Dort handelst du mit dem Geld der Firma und bekommst ein Gehalt.</p><p><b>Programmieren:</b> Wer Daten auswerten und Bots bauen kann, ist auch außerhalb der Börse gefragt.</p><h3>Und Prop-Firmen?</h3><p>Sie versprechen dir viel Kapital gegen eine Prüfungsgebühr. Die meisten Teilnehmer bestehen nicht und zahlen mehrmals. Oft ist die Gebühr das eigentliche Geschäft.</p><p>Diese App macht dich nicht zum Vollzeit-Trader. Sie gibt dir eine Grundlage, mit der du Angebote durchschaust, Risiken berechnest und selbst entscheiden kannst.</p>",
    "k": "Behalte dein Einkommen. Trading unter dem Druck, die Miete zu verdienen, geht fast immer schief.",
    "T": [
     "Mit 2.000 € Kapital bringen selbst 20 % Rendite nur 400 € im Jahr.",
     "In einer brasilianischen Studie verloren 97 % der ausdauernden Daytrader Geld.",
     "Ein festes Einkommen nimmt beim Trading Druck heraus."
    ],
    "F": [
     "Mit 2.000 € kann man problemlos vom Trading leben.",
     "Die meisten Daytrader verdienen mehr als in einem normalen Beruf.",
     "Prop-Firmen verschenken ihr Geld ohne Gegenleistung."
    ]
   }
  ]
 }
];
const LEX=[["Aktie","Anteil an einem Unternehmen",0],
["Marktkapitalisierung","Kurs mal Anzahl aller Aktien",0],
["IPO","Erster öffentlicher Verkauf von Aktien, also der Börsengang",0],
["Dividende","Ausschüttung eines Teils des Gewinns an die Aktionäre",0],
["Ex-Tag","Tag, ab dem eine Aktie ohne Anspruch auf die nächste Dividende gehandelt wird",0],
["Aktiensplit","Teilung jeder Aktie in mehrere billigere, ohne dass sich der Gesamtwert ändert",0],
["Aktienrückkauf","Firma kauft eigene Aktien, sodass sich der Gewinn auf weniger Stück verteilt",0],
["Geldkurs","Höchster Preis, den ein Käufer gerade bietet",0],
["Briefkurs","Niedrigster Preis, zu dem ein Verkäufer gerade verkauft",0],
["Orderbuch","Liste aller offenen Kauf- und Verkaufsangebote",0],
["Slippage","Unterschied zwischen erwartetem und tatsächlichem Ausführungspreis",0],
["Market Maker","Händler, der ständig Kauf- und Verkaufspreise stellt",0],
["ETF","Börsengehandelter Fonds, der meist einen Index nachbildet",0],
["TER","Laufende jährliche Kosten eines Fonds oder ETF",0],
["Depot","Konto, in dem Wertpapiere verwahrt werden",1],
["Broker","Anbieter, der deine Orders an die Börse weiterleitet",1],
["Xetra","Wichtigster elektronischer Handelsplatz in Deutschland",1],
["Spread","Abstand zwischen Geld- und Briefkurs",1],
["Freistellungsauftrag","Auftrag an die Bank, den Sparerpauschbetrag zu berücksichtigen",1],
["Sparerpauschbetrag","Steuerfreier Betrag für Kapitalerträge pro Jahr",1],
["Abgeltungsteuer","Pauschale Steuer von 25 % auf Kapitalerträge",1],
["Zinseszins","Ertrag auf bereits erzielte Erträge",1],
["Inflation","Allgemeiner Anstieg der Preise und Verlust an Kaufkraft",1],
["Kaufkraft","Menge an Waren, die man für einen Geldbetrag bekommt",1],
["Rendite","Ertrag im Verhältnis zum eingesetzten Geld",1],
["Long","Position, die an steigenden Kursen verdient",2],
["Short","Position, die an fallenden Kursen verdient",2],
["Short Squeeze","Schneller Anstieg, weil viele Short-Trader zurückkaufen müssen",2],
["Scalping","Handel über Sekunden bis Minuten mit winzigen Gewinnen",2],
["Daytrading","Handel, bei dem alle Positionen am selben Tag geschlossen werden",2],
["Swingtrading","Handel über einige Tage bis Wochen",2],
["Entry","Preis, zu dem man einsteigt",2],
["Target","Preis, bei dem man den Gewinn mitnehmen will",2],
["CRV","Möglicher Gewinn geteilt durch das Risiko eines Trades",2],
["Setup","Marktsituation, die zu einer Strategie passt",2],
["Trigger","Genaues Signal, das den Einstieg auslöst",2],
["Volatilität","Maß dafür, wie stark ein Kurs schwankt",2],
["Liquidität","Wie leicht sich etwas ohne großen Preiseinfluss handeln lässt",2],
["Derivat","Produkt, dessen Preis von einem Basiswert abhängt",2],
["Bärenmarkt","Marktrückgang um 20 % oder mehr",2],
["Forex","Handel mit Währungspaaren",2],
["Market-Order","Auftrag, der sofort zum nächsten verfügbaren Preis ausgeführt wird",3],
["Limit-Order","Auftrag mit einem Preis, der nicht schlechter werden darf",3],
["Stop-Loss","Verkaufsauftrag, der bei Erreichen einer Marke ausgelöst wird",3],
["Trailing-Stop","Stop, der bei steigenden Kursen automatisch mitzieht",3],
["OCO-Order","Zwei verbundene Orders, bei denen die eine die andere löscht",3],
["Kurslücke","Sprung zwischen zwei Kursen ohne Handel dazwischen",3],
["Positionsgröße","Anzahl der Stücke, passend zum erlaubten Verlust",3],
["R","Betrag, den man beim Einstieg riskiert, als Maßeinheit",3],
["Erwartungswert","Durchschnittliches Ergebnis pro Trade über viele Trades",3],
["Trefferquote","Anteil der Trades, die mit Gewinn enden",3],
["Körper","Teil der Kerze zwischen Eröffnung und Schluss",4],
["Docht","Linie der Kerze bis zum Hoch oder Tief",4],
["Doji","Kerze mit fast gleichem Eröffnungs- und Schlusskurs",4],
["Hammer","Kerze mit kleinem Körper oben und langem Docht unten",4],
["Aufwärtstrend","Folge von höheren Hochs und höheren Tiefs",4],
["Range","Seitwärtsphase zwischen zwei Preiszonen",4],
["Unterstützung","Zone, in der ein fallender Kurs mehrmals gedreht hat",4],
["Widerstand","Zone, an der ein steigender Kurs mehrmals gescheitert ist",4],
["Volumen","Anzahl der gehandelten Stücke in einem Zeitraum",4],
["Wash Trading","Scheinhandel mit sich selbst, um Volumen vorzutäuschen",4],
["Momentum","Neigung von Trends, noch eine Weile weiterzulaufen",4],
["SMA","Einfacher Durchschnitt der letzten Schlusskurse",5],
["EMA","Durchschnitt, der neuere Kurse stärker gewichtet",5],
["Golden Cross","Kreuzung, bei der der SMA 50 über den SMA 200 steigt",5],
["RSI","Indikator von 0 bis 100 für das Tempo der letzten Bewegung",5],
["Divergenz","Kurs macht ein neues Hoch, der Indikator aber nicht",5],
["MACD","Indikator aus der Differenz zweier gleitender Durchschnitte",5],
["Bollinger-Bänder","Bänder im Abstand von zwei Standardabweichungen um den Durchschnitt",5],
["ATR","Durchschnittliche Schwankung pro Tag inklusive Lücken",5],
["Doppelboden","Umkehrmuster mit zwei etwa gleich tiefen Tiefs",5],
["Nackenlinie","Marke, deren Überschreiten einen Doppelboden bestätigt",5],
["Flagge","Kurze Gegenbewegung nach einem steilen Anstieg",5],
["Umsatz","Summe aller Verkäufe eines Unternehmens",6],
["Gewinnmarge","Gewinn geteilt durch Umsatz",6],
["EPS","Gewinn je Aktie",6],
["KGV","Kurs geteilt durch den Gewinn je Aktie",6],
["Cashflow","Geld, das tatsächlich in die Firma hinein- und herausfließt",6],
["Eigenkapitalquote","Anteil der Firma, der ohne Schulden finanziert ist",6],
["Konsens","Durchschnitt der Schätzungen aller Analysten",6],
["Value Trap","Scheinbar billige Aktie, deren Gewinn bald einbricht",6],
["Leitzins","Zinssatz, den die Zentralbank festlegt",6],
["EZB","Zentralbank der Eurozone",6],
["Pump and Dump","Hochreden eines Kurses, um selbst teuer zu verkaufen",6],
["Blockchain","Gemeinsam geführte Datenbank, in der Transaktionen stehen",7],
["Wallet","Programm oder Gerät, das die Schlüssel zu Coins verwaltet",7],
["Seed Phrase","Geheime Wörter, mit denen man vollen Zugriff auf eine Wallet hat",7],
["Stablecoin","Coin, der einen festen Wert wie einen Dollar halten soll",7],
["Rug Pull","Ersteller ziehen das Geld ab und der Kurs stürzt ab",7],
["ADR","In den USA gehandelter Hinterlegungsschein für ausländische Aktien",7],
["VIE-Struktur","Vertragskonstruktion, mit der Anleger an chinesischen Firmen beteiligt werden",7],
["Margin","Sicherheit, die man für eine gehebelte Position hinterlegt",7],
["Hebel","Verhältnis von bewegter Summe zu eigenem Einsatz",7],
["Liquidation","Zwangsverkauf, wenn die Sicherheit nicht mehr reicht",7],
["CFD","Wette auf eine Kursdifferenz mit dem Broker als Gegenseite",7],
["Knock-out","Hebelschein, der beim Berühren einer Schwelle verfällt",8],
["Emittentenrisiko","Gefahr, dass die Bank hinter einem Zertifikat pleitegeht",8],
["Call","Recht, etwas zu einem festen Preis zu kaufen",8],
["Put","Recht, etwas zu einem festen Preis zu verkaufen",8],
["Strike","Fester Preis, zu dem eine Option ausgeübt werden kann",8],
["Prämie","Preis, den man für eine Option bezahlt",8],
["Zeitwert","Teil des Optionspreises, der bis zum Laufzeitende verschwindet",8],
["Delta","Änderung des Optionspreises, wenn der Basiswert um 1 € steigt",8],
["Theta","Wertverlust einer Option pro Tag",8],
["Implizite Volatilität","Vom Markt erwartete Schwankung, die im Optionspreis steckt",8],
["Future","Verpflichtender Vertrag über Kauf oder Verkauf zu einem festen Termin",8],
["Funding Rate","Regelmäßige Zahlung zwischen Long- und Short-Seite bei Perpetuals",8],
["Korrelation","Maß von −1 bis +1, wie ähnlich sich zwei Kurse bewegen",8],
["Hedge","Gegenposition, die einen Teil des Risikos ausgleicht",8],
["Trendfolge","Strategie, die Stärke kauft und hält, bis sie nachlässt",9],
["Ausbruch","Anstieg über eine Zone, an der der Kurs vorher gescheitert ist",9],
["Bull Trap","Gescheiterter Ausbruch nach oben, der Käufer gefangen hält",9],
["Rücksetzer","Vorübergehender Rückgang innerhalb eines Aufwärtstrends",9],
["Mean Reversion","Strategie, die auf die Rückkehr zum Durchschnitt setzt",9],
["Martingale","Verdoppeln des Einsatzes nach jedem Verlust",9],
["Filter","Bedingung, die festlegt, wann man überhaupt handeln darf",9],
["Rücktest","Rückkehr des Kurses zur durchbrochenen Marke",9],
["Backtest","Test einer Strategie mit vergangenen Kursen",10],
["Overfitting","Überanpassung einer Strategie an zufällige Muster in alten Daten",10],
["Survivorship Bias","Verzerrung, weil nur überlebende Firmen im Test stehen",10],
["Paper Trading","Handeln in Echtzeit mit Spielgeld",10],
["Drawdown","Rückgang vom Höchststand des Kontos",10],
["Profitfaktor","Summe der Gewinne geteilt durch Summe der Verluste",10],
["Sharpe Ratio","Rendite über dem sicheren Zins im Verhältnis zur Schwankung",10],
["Risk of Ruin","Wahrscheinlichkeit, so viel zu verlieren, dass man aufhören muss",10],
["API-Schlüssel","Zugangscode, mit dem ein Programm auf ein Konto zugreift",10],
["FOMO","Angst, eine Bewegung zu verpassen",11],
["Revenge Trading","Überstürztes Handeln, um Verluste sofort zurückzuholen",11],
["Verlustaversion","Verluste schmerzen stärker, als gleich große Gewinne freuen",11],
["Bestätigungsfehler","Man beachtet nur Informationen, die zur eigenen Meinung passen",11],
["Recovery Scam","Betrüger versprechen, verlorenes Geld gegen Vorkasse zurückzuholen",11],
["Deepfake","Künstlich erzeugtes Video oder Audio einer echten Person",11],
["Trading-Plan","Schriftliche Regeln für Geld, Märkte, Strategie und Aufhören",11],
["Prop-Firma","Anbieter, der Kapital gegen eine Prüfungsgebühr in Aussicht stellt",11]];
