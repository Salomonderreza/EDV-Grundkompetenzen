import { shuffle, pick, randomInt } from "./taskEngine.js";

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

export const MODULE11_TASKS = {
  passwort_sicher_erkennen: {
    generate(phase, rng) {
      const pairs = [
        { good: "Gr3en!Baum-42x", bad: "123456" },
        { good: "Wolke_7-Regen!9", bad: "passwort" },
        { good: "Ks9#mondNacht!", bad: "hallo123" },
      ];
      const p = pickOne(pairs, rng);
      const options = shuffle(
        [
          { id: "correct", label: p.good },
          { id: "d1", label: p.bad },
          { id: "d2", label: "geburtstag" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Welches der folgenden Passwörter ist am sichersten?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig – lang, mit verschiedenen Zeichenarten.`,
          hint1: `Ein sicheres Passwort ist lang und mischt Buchstaben, Zahlen und Sonderzeichen.`,
          hint2: `Wörter wie „passwort“ oder einfache Zahlenfolgen sind leicht zu erraten.`,
          demo: `„${p.good}“ ist sicherer als „${p.bad}“, weil es länger ist und mehr Zeichenarten mischt.`,
        },
      };
    },
  },

  passwort_nicht_teilen: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Nicht antworten und die Nachricht ignorieren oder melden" },
          { id: "d1", label: "Das Passwort per E-Mail zurückschicken" },
          { id: "d2", label: "Das Passwort in der Antwort-Nachricht bestätigen" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Eine E-Mail bittet dich, dein Passwort zur „Bestätigung“ zu senden. Was tust du?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Seriöse Anbieter fragen niemals nach deinem Passwort.`,
          hint2: `Im Zweifel: nicht antworten, sondern die Nachricht ignorieren oder melden.`,
          demo: `Kein seriöser Anbieter fragt per Nachricht nach deinem Passwort – ignorieren oder melden.`,
        },
      };
    },
  },

  phishing_erkennen: {
    generate(phase, rng) {
      const scenarios = [
        {
          text: "„Ihr Konto wird in 24 Stunden gesperrt! Klicken Sie sofort hier und geben Sie Ihre Zugangsdaten ein.“",
          why: "Zeitdruck und die Aufforderung, Zugangsdaten einzugeben, sind typische Warnsignale.",
        },
        {
          text: "„Sie haben gewonnen! Geben Sie Ihre Bankdaten ein, um den Gewinn zu erhalten.“",
          why: "Unerwartete Gewinne, die Bankdaten verlangen, sind ein klassisches Betrugsmuster.",
        },
      ];
      const s = pickOne(scenarios, rng);
      const options = shuffle(
        [
          { id: "correct", label: "Verdächtig – nicht klicken, keine Daten eingeben" },
          { id: "d1", label: "Unbedenklich – sofort wie gefordert handeln" },
          { id: "d2", label: "Verdächtig, aber die Daten trotzdem eingeben, um sicherzugehen" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Du erhältst folgende Nachricht: ${s.text} Wie reagierst du?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig erkannt.`,
          hint1: `Achte auf Zeitdruck, Drohungen oder die Aufforderung, persönliche Daten einzugeben.`,
          hint2: `Im Zweifel: nichts anklicken, keine Daten eingeben.`,
          demo: s.why,
        },
      };
    },
  },

  daten_weitergabe: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Passwörter und Ausweisdaten" },
          { id: "d1", label: "Der eigene Lieblingsfilm" },
          { id: "d2", label: "Das Wetter von heute" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Welche dieser Angaben solltest du grundsätzlich nicht einfach weitergeben?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Überlege, mit welchen Angaben jemand Schaden anrichten könnte.`,
          hint2: `Passwörter und Ausweisdaten ermöglichen Zugriff auf deine Konten oder Identität.`,
          demo: `Passwörter und Ausweisdaten sind besonders sensibel und sollten geschützt bleiben.`,
        },
      };
    },
  },

  berechtigungen_verstehen: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Ansehen ist erlaubt, Verändern nicht" },
          { id: "d1", label: "Die Datei kann nicht mehr geöffnet werden" },
          { id: "d2", label: "Die Datei wird automatisch gelöscht" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Eine Datei hat nur die Berechtigung „Lesen“. Was bedeutet das?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `„Lesen“ und „Schreiben“ sind zwei unterschiedliche Rechte.`,
          hint2: `Nur „Schreiben“ erlaubt Veränderungen.`,
          demo: `„Lesen“ erlaubt nur das Ansehen, „Schreiben“ wäre für Veränderungen nötig.`,
        },
      };
    },
  },

  oeffentlich_vs_privat: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Ein öffentlicher Ordner kann von vielen eingesehen werden, ein privater nur von dir" },
          { id: "d1", label: "Es gibt keinen Unterschied" },
          { id: "d2", label: "Private Ordner sind für alle sichtbar, öffentliche nicht" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Was ist der Unterschied zwischen einem öffentlich freigegebenen und einem privaten Ordner?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `„Öffentlich“ bedeutet: für andere sichtbar/zugänglich.`,
          hint2: `„Privat“ bedeutet: nur für dich zugänglich.`,
          demo: `Öffentliche Ordner können andere einsehen, private bleiben dir vorbehalten.`,
        },
      };
    },
  },

  backup_verstehen: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Damit bei Verlust oder Defekt eine zusätzliche Kopie der Daten existiert" },
          { id: "d1", label: "Damit die Datei kleiner wird" },
          { id: "d2", label: "Damit die Datei automatisch gelöscht wird" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Warum sind regelmäßige Backups (Sicherungskopien) sinnvoll?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Denk an einen kaputten Computer oder einen versehentlich gelöschten Ordner.`,
          hint2: `Ein Backup ist eine zweite, separate Kopie deiner Dateien.`,
          demo: `Ein Backup schützt davor, bei Verlust oder Defekt alle Daten zu verlieren.`,
        },
      };
    },
  },

  sicheres_loeschen: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Nein, erst „Papierkorb leeren“ entfernt die Datei wirklich" },
          { id: "d1", label: "Ja, verschieben in den Papierkorb reicht immer aus" },
          { id: "d2", label: "Nein, Dateien lassen sich grundsätzlich nie löschen" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Reicht es, eine sensible Datei einfach in den Papierkorb zu verschieben?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Im Papierkorb liegt die Datei noch – sie ist nicht wirklich weg.`,
          hint2: `Erst ein zusätzlicher Schritt entfernt sie endgültig.`,
          demo: `Erst „Papierkorb leeren“ entfernt die Datei wirklich – vorher liegt sie noch dort.`,
        },
      };
    },
  },
};
