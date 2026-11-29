import { inf01CppTechnika } from './inf01_cpp_technika';
import { inf02SystemyKodowanie } from './inf02_systemy_kodowanie';
import { inf03LogikaBramki } from './inf03_logika_bramki';
import { inf04AlgorytmyLiczbowe } from './inf04_algorytmy_liczbowe';
import { inf05SzukanieSortowanie } from './inf05_szukanie_sortowanie';
import { inf06NapisySzyfry } from './inf06_napisy_szyfry';
import { inf07RekurencjaDp } from './inf07_rekurencja_dp';
import { inf08StrukturyGrafy } from './inf08_struktury_grafy';
import { inf09GeometriaSymulacje } from './inf09_geometria_symulacje';
import { inf10ExcelArkusz } from './inf10_excel_arkusz';
import { inf11SqlBazy } from './inf11_sql_bazy';
import { inf12SieciFinal } from './inf12_sieci_final';
import { CKE_TASKS_INF_1_4 } from './tasks/cke_tasks_1_4';
import { CKE_TASKS_INF_5_8 } from './tasks/cke_tasks_5_8';
import { CKE_TASKS_INF_9_12 } from './tasks/cke_tasks_9_12';
import { INFORMATYKA_EXAMS } from './exams/dept_exams';

const EXTRA_CKE_TASKS = {
  ...CKE_TASKS_INF_1_4,
  ...CKE_TASKS_INF_5_8,
  ...CKE_TASKS_INF_9_12,
};

const RAW_LEVELS = [
  inf01CppTechnika,
  inf02SystemyKodowanie,
  inf03LogikaBramki,
  inf04AlgorytmyLiczbowe,
  inf05SzukanieSortowanie,
  inf06NapisySzyfry,
  inf07RekurencjaDp,
  inf08StrukturyGrafy,
  inf09GeometriaSymulacje,
  inf10ExcelArkusz,
  inf11SqlBazy,
  inf12SieciFinal,
];

export const INFORMATYKA_LEVELS = RAW_LEVELS.map((dept) => ({
  ...dept,
  examTasks: [...(dept.examTasks || []), ...(EXTRA_CKE_TASKS[dept.id] || [])],
  exam: INFORMATYKA_EXAMS[dept.id] || null,
}));
