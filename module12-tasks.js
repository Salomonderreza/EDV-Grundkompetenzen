import { shuffle, pick, randomInt } from "./taskEngine.js";

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

export const MODULE12_TASKS = {
  fehlermeldung_lesen: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Ruhig lesen, was genau gemeldet wird, statt sofort wegzuklicken" },
          { id: "d1", label: "Sofort wegklicken, ohne zu lesen" },
          { id: "d2", label: "Den Computer sofort ausschalten" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Ein Fenster mit einer Fehlermeldung erscheint. Was ist der sinnvollste erste Schritt?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Die Meldung enthält meist einen Hinweis darauf, was schiefgelaufen ist.`,
          hint2: `Vorschnelles Handeln ohne zu lesen hilft selten weiter.`,
          demo: `Ruhiges Lesen der Meldung ist der beste erste Schritt.`,
        },
      };
    },
  },

  datei_nicht_gefunden: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Prüfen, ob Name und Ort stimmen, und notfalls im Papierkorb nachsehen" },
          { id: "d1", label: "Den Computer neu starten und nichts weiter prüfen" },
          { id: "d2", label: "Eine komplett neue Datei mit anderem Inhalt anlegen" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Ein Programm meldet „Datei nicht gefunden“. Was prüfst du zuerst?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Die häufigsten Ursachen sind ein falscher Name, ein falscher Ort oder eine versehentlich gelöschte Datei.`,
          hint2: `Der Papierkorb ist ein guter erster Ort zum Nachsehen.`,
          demo: `Name, Ort und Papierkorb prüfen – meist liegt es an einem dieser drei Punkte.`,
        },
      };
    },
  },

  programm_reagiert_nicht: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Kurz warten, dann notfalls über den Task-Manager kontrolliert schließen" },
          { id: "d1", label: "Sofort den Netzstecker ziehen" },
          { id: "d2", label: "Mehrfach wild auf alle Tasten drücken" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Ein Programm reagiert seit einer Weile nicht mehr. Was tust du?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Manchmal braucht ein Programm nur kurz länger – Geduld hilft oft schon.`,
          hint2: `Hilft Warten nicht, gibt es eine kontrollierte Möglichkeit zum Schließen.`,
          demo: `Erst kurz warten, dann notfalls über den Task-Manager kontrolliert beenden.`,
        },
      };
    },
  },

  fehlerdialog_reagieren: {
    generate(phase, rng) {
      const scenarios = [
        {
          title: "Drucker nicht erreichbar",
          message: "Der Drucker konnte nicht gefunden werden.",
          items: ["Wiederholen", "Abbrechen", "Ignorieren"],
          target: "Wiederholen",
          why: "Nachdem du den Drucker eingeschaltet/verbunden hast, ist ein erneuter Versuch sinnvoll.",
        },
        {
          title: "Vorgang nicht möglich",
          message: "Diese Aktion ist mit den aktuellen Dateien nicht möglich.",
          items: ["Wiederholen", "Abbrechen", "Ignorieren"],
          target: "Abbrechen",
          why: "Wenn eine Aktion grundsätzlich nicht möglich ist, hilft Wiederholen nicht weiter – abbrechen und die Ursache klären ist sinnvoller.",
        },
      ];
      const s = pickOne(scenarios, rng);
      return {
        kind: "dialog",
        mode: "pick-one",
        title: s.title,
        items: s.items,
        targetItem: s.target,
        prompt: `Meldung: „${s.message}“ – Du hast die Ursache gerade behoben (z. B. Drucker eingeschaltet). Welche Schaltfläche wählst du?`,
        feedback: {
          correct: `Richtig – „${s.target}“ war hier sinnvoll.`,
          hint1: `Überlege, ob ein erneuter Versuch nach der Behebung sinnvoll ist oder nicht.`,
          hint2: `„Ignorieren“ lässt das Problem bestehen, das ist selten die beste Wahl.`,
          demo: s.why,
        },
      };
    },
  },

  neu_starten_wann: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Wenn ein allgemeines, unklares Problem vorliegt und andere Schritte nicht geholfen haben" },
          { id: "d1", label: "Immer als allererster Schritt bei jedem kleinen Problem" },
          { id: "d2", label: "Nie, ein Neustart hilft grundsätzlich nicht" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Wann ist ein Neustart des Computers sinnvoll?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Ein Neustart ist kein Allheilmittel, kann aber bei unklaren, allgemeinen Störungen helfen.`,
          hint2: `Bei einem klar erkannten, spezifischen Problem (z. B. falscher Dateiname) hilft ein Neustart meist nicht.`,
          demo: `Ein Neustart eignet sich vor allem bei allgemeinen, unklaren Störungen.`,
        },
      };
    },
  },

  drucker_fehler_beispiel: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Ob der Drucker eingeschaltet, verbunden und mit Papier bestückt ist" },
          { id: "d1", label: "Ob der Computer neu gekauft werden muss" },
          { id: "d2", label: "Ob das Dokument gelöscht werden soll" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Der Drucker druckt nicht. Was prüfst du zuerst?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Die einfachsten Ursachen sind oft die wahrscheinlichsten.`,
          hint2: `Strom, Verbindung und Papier sind die klassischen ersten Prüfpunkte.`,
          demo: `Einschaltzustand, Verbindung und Papier zuerst prüfen – das löst die meisten Druckerprobleme.`,
        },
      };
    },
  },

  hilfe_suchen: {
    generate(phase, rng) {
      const scenarios = [
        { situation: "Du weißt nicht, wie eine Funktion in einem bestimmten Programm heißt.", correct: "Die eingebaute Hilfefunktion des Programms nutzen" },
        { situation: "Ein Klassenkamerad hatte genau dasselbe Problem schon einmal gelöst.", correct: "Die Person direkt fragen, die sich damit auskennt" },
      ];
      const s = pickOne(scenarios, rng);
      const options = shuffle(
        [
          { id: "correct", label: s.correct },
          { id: "d1", label: "Den Computer einfach ausschalten und das Problem ignorieren" },
          { id: "d2", label: "Irgendeine zufällige Einstellung ändern und hoffen" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `${s.situation} Was ist der sinnvollste nächste Schritt?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Je nach Situation passt eine andere Hilfequelle besser.`,
          hint2: `Zufälliges Ausprobieren führt selten zuverlässig zum Ziel.`,
          demo: `Passend zur Situation: ${s.correct.toLowerCase()}.`,
        },
      };
    },
  },

  fehler_melden: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Was du gemacht hast und was stattdessen passiert ist" },
          { id: "d1", label: "Nur, dass „irgendwas nicht geht“" },
          { id: "d2", label: "Möglichst wenig, um niemanden zu stören" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Du bittest jemanden um Hilfe bei einem Computerproblem. Was solltest du dazusagen?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Je genauer die Beschreibung, desto leichter lässt sich das Problem finden.`,
          hint2: `„Geht nicht“ allein hilft der helfenden Person kaum weiter.`,
          demo: `Eine genaue Beschreibung von Schritt und Ergebnis hilft am meisten.`,
        },
      };
    },
  },
};
