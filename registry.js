import { MODULE1_COMPETENCIES, MODULE1_CATEGORIES, findCompetency as findCompetency1 } from "./module1-competencies.js";
import { MODULE1_TASKS } from "./module1-tasks.js";
import { MODULE2_COMPETENCIES, MODULE2_CATEGORIES, findCompetency as findCompetency2 } from "./module2-competencies.js";
import { MODULE2_TASKS } from "./module2-tasks.js";
import { MODULE3_COMPETENCIES, MODULE3_CATEGORIES, findCompetency as findCompetency3 } from "./module3-competencies.js";
import { MODULE3_TASKS } from "./module3-tasks.js";
import { MODULE4_COMPETENCIES, MODULE4_CATEGORIES, findCompetency as findCompetency4 } from "./module4-competencies.js";
import { MODULE4_TASKS } from "./module4-tasks.js";
import { MODULE5_COMPETENCIES, MODULE5_CATEGORIES, findCompetency as findCompetency5 } from "./module5-competencies.js";
import { MODULE5_TASKS } from "./module5-tasks.js";
import { MODULE6_COMPETENCIES, MODULE6_CATEGORIES, findCompetency as findCompetency6 } from "./module6-competencies.js";
import { MODULE6_TASKS } from "./module6-tasks.js";
import { MODULE7_COMPETENCIES, MODULE7_CATEGORIES, findCompetency as findCompetency7 } from "./module7-competencies.js";
import { MODULE7_TASKS } from "./module7-tasks.js";
import { MODULE8_COMPETENCIES, MODULE8_CATEGORIES, findCompetency as findCompetency8 } from "./module8-competencies.js";
import { MODULE8_TASKS } from "./module8-tasks.js";
import { MODULE9_COMPETENCIES, MODULE9_CATEGORIES, findCompetency as findCompetency9 } from "./module9-competencies.js";
import { MODULE9_TASKS } from "./module9-tasks.js";
import { MODULE10_COMPETENCIES, MODULE10_CATEGORIES, findCompetency as findCompetency10 } from "./module10-competencies.js";
import { MODULE10_TASKS } from "./module10-tasks.js";
import { MODULE11_COMPETENCIES, MODULE11_CATEGORIES, findCompetency as findCompetency11 } from "./module11-competencies.js";
import { MODULE11_TASKS } from "./module11-tasks.js";
import { MODULE12_COMPETENCIES, MODULE12_CATEGORIES, findCompetency as findCompetency12 } from "./module12-competencies.js";
import { MODULE12_TASKS } from "./module12-tasks.js";

// Jedes Modul mit echten Übungen trägt hier seine Kompetenzliste, Kategorien
// (für Statusliste & Kompetenzbaum) und Aufgaben-Generatoren ein. Module ohne
// Eintrag hier gelten als "noch keine Übungen hinterlegt" (siehe app.js).
export const MODULE_CONTENT = {
  modul1: {
    competencies: MODULE1_COMPETENCIES,
    categories: MODULE1_CATEGORIES,
    tasks: MODULE1_TASKS,
    findCompetency: findCompetency1,
  },
  modul2: {
    competencies: MODULE2_COMPETENCIES,
    categories: MODULE2_CATEGORIES,
    tasks: MODULE2_TASKS,
    findCompetency: findCompetency2,
  },
  modul3: {
    competencies: MODULE3_COMPETENCIES,
    categories: MODULE3_CATEGORIES,
    tasks: MODULE3_TASKS,
    findCompetency: findCompetency3,
  },
  modul4: {
    competencies: MODULE4_COMPETENCIES,
    categories: MODULE4_CATEGORIES,
    tasks: MODULE4_TASKS,
    findCompetency: findCompetency4,
  },
  modul5: {
    competencies: MODULE5_COMPETENCIES,
    categories: MODULE5_CATEGORIES,
    tasks: MODULE5_TASKS,
    findCompetency: findCompetency5,
  },
  modul6: {
    competencies: MODULE6_COMPETENCIES,
    categories: MODULE6_CATEGORIES,
    tasks: MODULE6_TASKS,
    findCompetency: findCompetency6,
  },
  modul7: {
    competencies: MODULE7_COMPETENCIES,
    categories: MODULE7_CATEGORIES,
    tasks: MODULE7_TASKS,
    findCompetency: findCompetency7,
  },
  modul8: {
    competencies: MODULE8_COMPETENCIES,
    categories: MODULE8_CATEGORIES,
    tasks: MODULE8_TASKS,
    findCompetency: findCompetency8,
  },
  modul9: {
    competencies: MODULE9_COMPETENCIES,
    categories: MODULE9_CATEGORIES,
    tasks: MODULE9_TASKS,
    findCompetency: findCompetency9,
  },
  modul10: {
    competencies: MODULE10_COMPETENCIES,
    categories: MODULE10_CATEGORIES,
    tasks: MODULE10_TASKS,
    findCompetency: findCompetency10,
  },
  modul11: {
    competencies: MODULE11_COMPETENCIES,
    categories: MODULE11_CATEGORIES,
    tasks: MODULE11_TASKS,
    findCompetency: findCompetency11,
  },
  modul12: {
    competencies: MODULE12_COMPETENCIES,
    categories: MODULE12_CATEGORIES,
    tasks: MODULE12_TASKS,
    findCompetency: findCompetency12,
  },
};
