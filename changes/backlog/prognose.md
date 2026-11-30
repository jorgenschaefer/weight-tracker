---
effort: M
value: M
---

# Prognose

Die Trendlinie soll über heute hinaus weitergehen: im Graphen rechts der gestrichelten Linie für heute als Trichter, der nach vorne breiter wird, und dazu ein Satz wie „In 4 Wochen voraussichtlich 81,2 ± 1,1 kg.“ Ein Tempo von −0,35 kg/Wo ist abstrakt; wohin es in ein paar Wochen führt, ist greifbar und lässt sich später überprüfen.

Der Filter kann das schon: `predict(state, t)` in `src/trend/trend.ts` trägt Gewicht, Tempo und ihre Varianzen beliebig viele Tage weiter, ohne Messung. Die Unsicherheit wächst dabei schnell, allein der Anteil `PACE_VARIANCE_PER_DAY · t³ / 3` macht nach 28 Tagen etwa 0,7 kg² aus. Eine Prognose über 4 Wochen hat also mindestens etwa ±1 kg Unsicherheit.

Im Graphen bleiben die Tage nach heute leer (`GraphWindow` im Glossar), dort ist Platz für den Trichter.

Das Gewichtsziel (`gewichtsziel.md`) will wissen, wann man das Ziel ungefähr erreicht; die Prognose wäre dafür ein Baustein, ist aber auch ohne Ziel nützlich.
