---
effort: M
value: M
---

# Wochentags-Effekt

Die Seite soll zeigen, an welchen Wochentagen die Messung im Schnitt über oder unter dem Trend liegt, etwa „Montags wiegst du 0,4 kg mehr“. So sieht man, wo die „schlimmen Tage“ sind, zum Beispiel nach dem Wochenende, und ein roter Montag erschreckt nicht mehr, wenn man das Muster kennt.

Jeder `Trend` in `src/trend/trend.ts` hat schon `z`, die Abweichung der Messung von dem, was der Filter erwartet hat, in Standardabweichungen. Gruppiert nach Wochentag ergibt das das Muster, ohne neuen Filter-Code.

Offen ist, ab wie vielen Wochen das Muster belastbar genug ist, um es zu zeigen. Für Versuche dazu gibt es `analysis/kalman/`.

Später ließe sich der Effekt auch im Filter herausrechnen, damit Ampel und Satz zum Morgen nicht an bestimmten Wochentagen grundlos kippen und weniger Messungen als Ausreißer gelten. Das wäre ein eigener, größerer Schritt.
